import { useState, useEffect } from "react";
import { fetchAlerts } from "../gateway";
import { useAuth } from "../AuthContext";

export default function Alerts() {
  const { token } = useAuth();
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    if (!token) return;
    const interval = setInterval(async () => {
      const result = await fetchAlerts(token);
      setAlerts(result);
    }, 2000);
    return () => clearInterval(interval);
  }, [token]);

  return (
    <div>
      <h2>Alerts</h2>
      <ul>
        {alerts.map((a, i) => (
          <li key={i}>{a.message}</li>
        ))}
      </ul>
    </div>
  );
}
