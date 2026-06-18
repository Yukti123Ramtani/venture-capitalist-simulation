import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface VentureChartProps {
  projections: number[]; // Array of 5 numbers (e.g., [100, 250, 480, 850, 1600]) in thousands
}

export default function VentureChart({ projections }: VentureChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Destroy existing chart on update
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    // Create a beautiful subtle gradient for the line fill
    const gradient = ctx.createLinearGradient(0, 0, 0, 220);
    gradient.addColorStop(0, "rgba(20, 184, 166, 0.35)"); // Teal
    gradient.addColorStop(0.5, "rgba(20, 184, 166, 0.1)");
    gradient.addColorStop(1, "rgba(20, 184, 166, 0)");

    chartInstanceRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"],
        datasets: [
          {
            label: "Projected Annual Revenue",
            data: projections,
            borderColor: "#14b8a6", // Teal-500
            borderWidth: 3,
            backgroundColor: gradient,
            fill: true,
            tension: 0.4, // Cubic bezier curve smoothing
            pointBackgroundColor: "#0d9488", // Teal-600
            pointBorderColor: "#ffffff",
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 8,
            pointHoverBorderWidth: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false, // Cleaner dashboard accent
          },
          tooltip: {
            backgroundColor: "#171717",
            titleColor: "#9ca3af",
            bodyColor: "#f4f4f5",
            borderColor: "rgba(20, 184, 166, 0.3)",
            borderWidth: 1,
            padding: 12,
            displayColors: false,
            callbacks: {
              label: (context) => {
                const val = context.parsed.y;
                if (val >= 1000) {
                  return `Revenue: $${(val / 1000).toFixed(2)}M`;
                }
                return `Revenue: $${val.toLocaleString()}k`;
              },
            },
          },
        },
        scales: {
          x: {
            grid: {
              color: "rgba(63, 63, 70, 0.25)", // Faint borders
            },
            ticks: {
              color: "#a3a3a3",
              font: {
                family: "Inter, sans-serif",
                weight: "bold",
              },
            },
          },
          y: {
            grid: {
              color: "rgba(63, 63, 70, 0.25)",
            },
            ticks: {
              color: "#a3a3a3",
              font: {
                family: "JetBrains Mono, monospace",
                size: 11,
              },
              callback: (value) => {
                const valNum = Number(value);
                if (valNum >= 1000) {
                  return `$${(valNum / 1000).toFixed(1)}M`;
                }
                return `$${valNum}k`;
              },
            },
          },
        },
      },
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [projections]);

  return (
    <div className="w-full h-full relative min-h-[220px]" id="venture-chart-container">
      <canvas ref={canvasRef} id="venture-chart-canvas"></canvas>
    </div>
  );
}
