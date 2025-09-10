import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const Chart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://chartsback.onrender.com/api/telemetry", {
        params: {
          imei: "866795038154462",
          start: "2025-09-10T00:00:00Z",
          end: "2025-09-11T00:00:00Z",
        },
      })

      .then((res) => {
        console.log("API response:", res.data);

        const points = (res.data || []).map((row: any) => ({
          time: new Date(row._time).toLocaleTimeString(), // XAxis
          value: row.main_power_voltage, // YAxis
        }));

        console.log("Parsed points:", points);
        setData(points);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
