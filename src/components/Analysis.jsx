import React from "react";
import { Pie, Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import Card from "../reusableComponents/Card";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AnalysisPage = () => {
  const breedDistributionData = {
    labels: ["Gir Cow", "Sahiwal", "Red Sindhi", "Murrah Buffalo", "Other"],
    datasets: [
      {
        data: [35, 25, 15, 20, 5],
        backgroundColor: [
          "#4A7C4B",
          "#9C7F60",
          "#3A6A3B",
          "#CDB8A5",
          "#8a8a8a",
        ],
      },
    ],
  };

  const monthlyUploadsData = {
    labels: ["January", "February", "March", "April", "May", "June"],
    datasets: [
      {
        label: "Uploads per Month",
        data: [65, 59, 80, 81, 56, 55],
        backgroundColor: "rgba(74, 124, 75, 0.6)",
        borderColor: "#3A6A3B",
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-1">
      <Card title="Breed Distribution">
        <div className="h-64 flex items-center justify-center">
          <Pie
            data={breedDistributionData}
            options={{ maintainAspectRatio: false }}
          />
        </div>
      </Card>
      <Card title="Monthly Uploads">
        <div className="h-64 flex items-center justify-center">
          <Bar
            data={monthlyUploadsData}
            options={{ maintainAspectRatio: false }}
          />
        </div>
      </Card>
      <Card
        title="Recognition Accuracy Over Time"
        className="col-span-2 md:col-span-1"
      >
        <div className="h-64 flex items-center justify-center">
          <Line
            data={monthlyUploadsData}
            options={{ maintainAspectRatio: false }}
          />
        </div>
      </Card>
    </div>
  );
};

export default AnalysisPage;
