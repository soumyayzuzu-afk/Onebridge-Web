import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface MiniChartProps {
  type: "line" | "bar";
  data: number[];
  labels?: string[];
}

export default function MiniChart({ type, data, labels }: MiniChartProps) {
  const chartData = {
    labels: labels || data.map((_, i) => `Day ${i + 1}`),
    datasets: [
      {
        data,
        borderColor: "hsl(var(--primary))",
        backgroundColor: type === "line" 
          ? "hsla(var(--primary), 0.1)"
          : "hsl(var(--primary))",
        tension: 0.4,
        fill: type === "line",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <div className="h-20 w-full">
      {type === "line" ? (
        <Line data={chartData} options={options} />
      ) : (
        <Bar data={chartData} options={options} />
      )}
    </div>
  );
}
