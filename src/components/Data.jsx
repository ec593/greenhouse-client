import { useState, useEffect } from "react";
import { fetchData } from "../gateway";
import { useAuth } from "../AuthContext";

export default function Data() {
  const { token } = useAuth();
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!token) return;
    const interval = setInterval(async () => {
      const result = await fetchData(token);
      setData(result);
    }, 2000);
    return () => clearInterval(interval);
  }, [token]);

  return (
    <div>
      <h2>Data</h2>
      <ul>
        {data.map((d, i) => (
          <li key={i}>
            Temp: {d.temperature}°C, Humidity: {d.humidity}%
          </li>
        ))}
      </ul>
    </div>
  );
}
