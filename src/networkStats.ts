let networkType = navigator.connection?.effectiveType || "unknown";

function updateNetworkType() {
  networkType = navigator.connection?.effectiveType || "unknown";
}

navigator.connection?.addEventListener("change", updateNetworkType);
