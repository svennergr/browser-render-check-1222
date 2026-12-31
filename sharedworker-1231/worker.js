let value = null;

onconnect = ({ ports }) => {
  const port = ports[0];
  port.onmessage = ({ data }) => {
    if (data?.type === "SEED" && /^[0-9a-f]{32}$/.test(data.value)) {
      value = data.value;
      port.postMessage({ type: "SEEDED" });
    } else if (data?.type === "QUERY") {
      port.postMessage({ type: "VALUE", value });
    } else if (data?.type === "CLEAR") {
      value = null;
      port.postMessage({ type: "CLEARED" });
    } else if (data?.type === "PING") {
      port.postMessage({ type: "PONG", hasValue: value !== null });
    }
  };
  port.start();
};
