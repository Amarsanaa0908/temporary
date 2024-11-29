import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Legend, Tooltip);

const StackedBarChart = ({ data }) => {
  // const data = {
  //   labels: ['January', 'February', 'March', 'April'],
  //   datasets: [
  //     {
  //       label: 'Product A',
  //       data: [100, 200, 150, 300],
  //       backgroundColor: '#6c30ed',
  //       borderRadius: 18,
  //       barThickness: 10,
  //     },
  //     {
  //       label: 'Product B',
  //       data: [200, 300, 250, 100],
  //       backgroundColor: '#f3473b',
  //       borderRadius: 18,
  //       barThickness: 10,
  //     },
  //   ],
  // };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        align: 'end',
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: { display: false },
      },
      y: {
        stacked: true,
        grid: { display: false },
      },
    },
  };

  return (
    <div style={{ height: 260 }}>
      <Bar
        data={data}
        options={options}
      />
    </div>
  );
};

export default StackedBarChart;
