// import React, { useEffect, useState } from 'react';
// import { invoke } from '@forge/bridge';

// function App() {
//     const [data, setData] = useState(null);

//     useEffect(() => {
//         invoke('getText', { example: 'my-invoke-variable' }).then(setData);
//     }, []);

//     return (
//         <div>
//             {data ? data : 'Loading...'}
//         </div>
//     );
// }

// export default App;
import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { invoke } from "@forge/bridge";

const COLORS = {
  Done: "#28a745",
  "To do": "#007bff",
  "In progress": "#ffc107",
  Blocked: "#dc3545",
};

// Vertical Bar Chart
const VerticalBarChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={data}>
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Legend />
      {Object.keys(COLORS).map((key) => (
        <Bar key={key} dataKey={key} stackId="a" fill={COLORS[key]} />
      ))}
    </BarChart>
  </ResponsiveContainer>
);

// Horizontal Bar Chart
const HorizontalBarChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={data} layout="vertical" margin={{ left: 50, right: 50 }}>
      <XAxis type="number" />
      <YAxis dataKey="month" type="category" />
      <Tooltip />
      <Legend />
      {Object.keys(COLORS).map((key) => (
        <Bar key={key} dataKey={key} stackId="a" fill={COLORS[key]} />
      ))}
    </BarChart>
  </ResponsiveContainer>
);

const App = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    invoke("getChartData").then(setData);
  }, []);

  if (data.length === 0) return <p>Loading chart...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>📊 Vertical Stacked Bar Chart</h2>
      <VerticalBarChart data={data} />
      <h2 style={{ marginTop: "40px" }}>📊 Horizontal Stacked Bar Chart</h2>
      <HorizontalBarChart data={data} />
    </div>
  );
};

export default App;


