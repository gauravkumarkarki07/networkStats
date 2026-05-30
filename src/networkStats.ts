const typeEl = document.getElementById("network-type")!;

function updateNetworkType() {
  const networkType = navigator.connection?.effectiveType || "unknown";
  typeEl.textContent = networkType;
}

updateNetworkType();

if (navigator.connection) {
  navigator.connection.addEventListener("change", updateNetworkType);
}
