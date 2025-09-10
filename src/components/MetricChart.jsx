import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Brush } from "recharts";
import { downsampleLTTB } from "../utils/downsample";

const MetricChart = ({
  title,
  data,
  yDomain,
  color = "#4f46e5",
  maxPoints = 1000,
  timeTickFormatter,
  unit,
}) => {
  if (!data || data.length === 0) return null;

  const prepared = maxPoints
    ? downsampleLTTB(
        data,
        maxPoints,
        (_, i) => i,
        (p) => p.value
      )
    : data;

  return (
    <section className="card">
      <h2 className="card__title">{title}</h2>
      <div className="chart">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={prepared}
            margin={{ top: 12, right: 16, left: 0, bottom: 12 }}
          >
            <CartesianGrid strokeDasharray="2 2" stroke="#1f2937" />
            <XAxis
              dataKey="time"
              angle={-35}
              textAnchor="end"
              interval={Math.floor((prepared?.length || 1) / 10)}
              tick={{ fill: "#6b7280" }}
              tickFormatter={timeTickFormatter}
            />
            <YAxis
              domain={yDomain || ["auto", "auto"]}
              tick={{ fill: "#6b7280" }}
            />
            <Tooltip
              labelFormatter={timeTickFormatter}
              formatter={(val) => [val, unit || ""]}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={false}
            />
            <Brush
              dataKey="time"
              height={20}
              stroke={color}
              travellerWidth={8}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default MetricChart;
