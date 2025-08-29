import React from 'react';
import { Bar } from 'react-chartjs-2';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { motion } from 'framer-motion';
import 'react-circular-progressbar/dist/styles.css';
import './UserDashboard.css';
import Nav from './nav';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const moodData = [
  { day: 'MON', value: 15, color: '#ff6b6b' },
  { day: 'TUE', value: 35, color: '#4d8aff' },
  { day: 'WED', value: 45, color: '#a259ff' },
  { day: 'THU', value: 55, color: '#43e97b' },
  { day: 'FRI', value: 65, color: '#43e97b' },
  { day: 'SAT', value: 85, color: '#43e97b' },
  { day: 'SUN', value: 90, color: '#43e97b' },
];

const barData = {
  labels: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30
  ],
  datasets: [
    {
      label: 'STRESS',
      backgroundColor: '#ff6b6b',
      data: [5, 7, 0, 6, 7, 3, 2, 5, 3, 3, 5, 5, 3, 3, 6, 9, 0, 7, 3, 8, 2, 1, 8, 9, 6, 9, 9, 6, 0, 6],
      borderRadius: 8,
      barPercentage: 0.6,
    },
    {
      label: 'OVERTHINKING',
      backgroundColor: '#b0b0b0',
      data: [8, 8, 6, 3, 6, 7, 6, 5, 8, 3, 8, 5, 2, 6, 1, 8, 8, 6, 1, 2, 5, 6, 2, 3, 1, 4, 8, 3, 3, 8],
      borderRadius: 8,
      barPercentage: 0.6,
    },
  ],
};

const barOptions = {
  responsive: true,
  plugins: {
    legend: { display: true, position: 'bottom', labels: { color: '#222', font: { size: 14, weight: 'bold' } } },
    tooltip: { enabled: true },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: '#222', font: { size: 12, weight: 'bold' } },
    },
    y: {
      grid: { color: '#f0f0f0' },
      ticks: { color: '#222', font: { size: 12, weight: 'bold' }, beginAtZero: true, stepSize: 1 },
    },
  },
};

const UserDashboard = () => {
  // Calculate average mood for the main progress bar
  const avgMood = Math.round(
    moodData.reduce((sum, m) => sum + m.value, 0) / moodData.length
  );

  return (
    <div className='main'>
      <Nav/>
    <div className="dashboard-root-vertical" style={{ width: '100vw', minHeight: '100vh' }}>
      <main className="dashboard-main-vertical">
        <motion.div
          className="dashboard-profile-vertical"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="User"
            className="dashboard-avatar-vertical"
          />
          <div>
            <h2>NAME: SAGAR MISHRA</h2>
            <h4>AGE: 19</h4>
          </div>
        </motion.div>

        <motion.div
          className="dashboard-mood-main-horizontal"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="dashboard-mood-emoji">😊YOUR MOOD</div>
          <div className="dashboard-mood-label"></div>
          <div className="dashboard-mood-horizontal-bar">

            <motion.div
              className="dashboard-mood-bar-fill"
              initial={{ width: 0 }}
              animate={{ width: `${avgMood}%` }}
              transition={{ duration: 1 }}
              style={{ background: 'linear-gradient(90deg, #ffe066, #43e97b)' }}
            />
            <span className="dashboard-mood-bar-text">{avgMood}%</span>
          </div>
        </motion.div>

        <div className="dashboard-mood-circles-row">
          {moodData.map((m, i) => (
            <motion.div
              key={m.day}
              className="dashboard-mood-circle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
            >
              <CircularProgressbar
                value={m.value}
                text={`${m.value}%`}
                styles={buildStyles({
                  pathColor: m.color,
                  textColor: "#222",
                  trailColor: "#f0f0f0",
                  textSize: "1.1rem",
                })}
              />
              <div className="dashboard-mood-day">{m.day}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="dashboard-bar-vertical"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Bar data={barData} options={barOptions} />
        </motion.div>
      </main>
    </div>
    </div>
  );
};

export default UserDashboard;