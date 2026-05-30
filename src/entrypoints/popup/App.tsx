import { useEffect, useState } from "react";

function App() {
  const [network, setNetwork] = useState<any>({});

  useEffect(() => {
    const connection = (navigator as any).connection;

    function getNetworkInfo() {
      const typeRaw = connection?.type;

      const type =
        typeRaw === "wifi"
          ? "WiFi"
          : typeRaw === "cellular"
          ? "Mobile"
          : typeRaw === "ethernet"
          ? "Ethernet"
          : "Unknown";

      return {
        type,
        effectiveType: connection?.effectiveType || "unknown",
        downlink: connection?.downlink || 0,
        rtt: connection?.rtt || 0,
        saveData: connection?.saveData || false,
      };
    }

    function update() {
      setNetwork(getNetworkInfo());
    }

    update();

    connection?.addEventListener("change", update);

    return () => connection?.removeEventListener("change", update);
  }, []);

  return (
    <div className="min-h-screen w-125 flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-black text-white p-6">
      <div className="w-full max-w-md rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl p-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-center mb-6">
          Network Dashboard
        </h1>

        {/* Connection Type */}
        <div className="text-center mb-6">
          <span className="text-sm text-gray-400">Connection Type</span>
          <div className="text-3xl font-semibold mt-1">{network.type}</div>
        </div>

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="px-3 py-1 rounded-full text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            {network.effectiveType?.toUpperCase()}
          </span>
        </div>

        {/* Stats */}
        <div className="space-y-3">
          <div className="flex justify-between p-4 rounded-xl bg-white/5 border border-white/10">
            <span className="text-gray-400">Download</span>
            <span className="font-semibold">{network.downlink} Mbps</span>
          </div>

          <div className="flex justify-between p-4 rounded-xl bg-white/5 border border-white/10">
            <span className="text-gray-400">Latency</span>
            <span className="font-semibold">{network.rtt} ms</span>
          </div>

          <div className="flex justify-between p-4 rounded-xl bg-white/5 border border-white/10">
            <span className="text-gray-400">Data Saver</span>
            <span
              className={`font-semibold ${
                network.saveData ? "text-yellow-400" : "text-green-400"
              }`}
            >
              {network.saveData ? "ON" : "OFF"}
            </span>
          </div>
        </div>

        {/* Explanation */}
        <p className="text-xs text-gray-500 text-center mt-6">
          WiFi may still show “4g” because effectiveType is a speed estimate,
          not hardware type.
        </p>
      </div>
    </div>
  );
}

export default App;
