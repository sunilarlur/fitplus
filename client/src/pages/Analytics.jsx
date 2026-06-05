import React, { useState, useEffect } from 'react';
import { getWorkouts } from '../services/api';
import { Bar, Line } from 'react-chartjs-2';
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
  Filler
} from 'chart.js';
import { BarChart3, TrendingUp, Sparkles, Calendar, Flame } from 'lucide-react';

// Register Chart.js components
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

const Analytics = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const res = await getWorkouts();
        setWorkouts(res.data || []);
      } catch (err) {
        setError('Could not load analytics logs. Confirm API server configuration.');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  // 1. PROCESS WEEKLY CALORIES (Rolling last 7 days)
  const getWeeklyCaloriesData = () => {
    const last7Days = [];
    const dateLabels = [];
    
    // Generate dates for the last 7 days (including today)
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      last7Days.push(d);
      dateLabels.push(d.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' }));
    }

    // Map workouts to respective days
    const dailyCalories = new Array(7).fill(0);
    workouts.forEach((workout) => {
      const workoutDate = new Date(workout.date);
      last7Days.forEach((day, index) => {
        if (workoutDate.toDateString() === day.toDateString()) {
          dailyCalories[index] += workout.caloriesBurned;
        }
      });
    });

    return {
      labels: dateLabels,
      datasets: [
        {
          fill: true,
          label: 'Calories Burned (kcal)',
          data: dailyCalories,
          borderColor: '#06b6d4', // Cyan
          backgroundColor: (context) => {
            const ctx = context.chart.ctx;
            const gradient = ctx.createLinearGradient(0, 0, 0, 300);
            gradient.addColorStop(0, 'rgba(6, 182, 212, 0.45)');
            gradient.addColorStop(1, 'rgba(6, 182, 212, 0.01)');
            return gradient;
          },
          borderWidth: 2.5,
          tension: 0.35,
          pointBackgroundColor: '#06b6d4',
          pointHoverRadius: 8,
          pointRadius: 4
        }
      ]
    };
  };

  // 2. PROCESS MONTHLY WORKOUTS (12 Months of current year)
  const getMonthlyWorkoutsData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentYear = new Date().getFullYear();
    const monthlyCounts = new Array(12).fill(0);

    workouts.forEach((workout) => {
      const workoutDate = new Date(workout.date);
      if (workoutDate.getFullYear() === currentYear) {
        const monthIndex = workoutDate.getMonth();
        monthlyCounts[monthIndex]++;
      }
    });

    return {
      labels: months,
      datasets: [
        {
          label: 'Sessions Completed',
          data: monthlyCounts,
          backgroundColor: 'rgba(99, 102, 241, 0.75)', // Translucent Indigo
          hoverBackgroundColor: 'var(--color-primary)',
          borderColor: 'var(--color-primary)',
          borderWidth: 1,
          borderRadius: 6
        }
      ]
    };
  };

  // Chart configuration options
  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        padding: 12,
        backgroundColor: '#0f172a',
        titleFont: { size: 13, weight: 'bold' },
        bodyFont: { size: 12 },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: 'var(--text-secondary)', font: { family: 'Plus Jakarta Sans', size: 11 } }
      },
      x: {
        grid: { display: false },
        ticks: { color: 'var(--text-secondary)', font: { family: 'Plus Jakarta Sans', size: 11 } }
      }
    }
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        padding: 12,
        backgroundColor: '#0f172a',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { 
          color: 'var(--text-secondary)', 
          font: { family: 'Plus Jakarta Sans', size: 11 },
          stepSize: 1
        }
      },
      x: {
        grid: { display: false },
        ticks: { color: 'var(--text-secondary)', font: { family: 'Plus Jakarta Sans', size: 11 } }
      }
    }
  };

  // Compute summary stats
  const totalWeeklyCal = getWeeklyCaloriesData().datasets[0].data.reduce((a, b) => a + b, 0);
  const maxWeeklyCal = Math.max(...getWeeklyCaloriesData().datasets[0].data);
  const activeMonthIndex = getMonthlyWorkoutsData().datasets[0].data.indexOf(Math.max(...getMonthlyWorkoutsData().datasets[0].data));
  const activeMonth = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][activeMonthIndex];
  const activeMonthCount = getMonthlyWorkoutsData().datasets[0].data[activeMonthIndex];

  return (
    <div className="container fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* Title */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '6px' }}>
          Progress <span className="text-gradient">Analytics</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
          Evaluate your calories output and consistent training trends.
        </p>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : error ? (
        <div className="glass-container-static" style={{ padding: '24px', textAlign: 'center', color: 'var(--color-rose)' }}>
          <p>{error}</p>
        </div>
      ) : workouts.length === 0 ? (
        <div className="glass-container-static" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <BarChart3 size={40} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
          <h4 style={{ color: 'var(--text-white)', marginBottom: '8px' }}>Not enough data for charts</h4>
          <p style={{ fontSize: '0.85rem' }}>Log some workouts in the manager to compile analytical charts.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Summary insights grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px'
          }}>
            {/* Weekly Sum */}
            <div className="glass-container-static" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ padding: '10px', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '10px', color: 'var(--color-cyan)' }}>
                <Flame size={20} />
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>WEEKLY OUTPUT</span>
                <h4 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-white)', marginTop: '2px' }}>
                  {totalWeeklyCal.toLocaleString()} <span style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--text-secondary)' }}>kcal</span>
                </h4>
              </div>
            </div>

            {/* Daily Peak */}
            <div className="glass-container-static" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ padding: '10px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '10px', color: 'var(--color-emerald)' }}>
                <TrendingUp size={20} />
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>DAILY PEAK BURN</span>
                <h4 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-white)', marginTop: '2px' }}>
                  {maxWeeklyCal.toLocaleString()} <span style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--text-secondary)' }}>kcal</span>
                </h4>
              </div>
            </div>

            {/* Peak Month */}
            <div className="glass-container-static" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ padding: '10px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '10px', color: 'var(--color-primary)' }}>
                <Calendar size={20} />
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>MOST ACTIVE MONTH</span>
                <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-white)', marginTop: '2px' }}>
                  {activeMonthCount > 0 ? `${activeMonth} (${activeMonthCount} logs)` : 'No logs this year'}
                </h4>
              </div>
            </div>
          </div>

          {/* Charts container */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '30px'
          }} className="charts-split-grid">
            
            {/* Area Line Chart */}
            <div className="glass-container-static" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-white)' }}>Weekly Calories Burned</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>Rolling daily active energy output (kcal)</p>
              </div>
              <div style={{ height: '300px', position: 'relative' }}>
                <Line data={getWeeklyCaloriesData()} options={lineOptions} />
              </div>
            </div>

            {/* Bar Chart */}
            <div className="glass-container-static" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-white)' }}>Monthly Workout Counts</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>Sessions completed in calendar months ({new Date().getFullYear()})</p>
              </div>
              <div style={{ height: '300px', position: 'relative' }}>
                <Bar data={getMonthlyWorkoutsData()} options={barOptions} />
              </div>
            </div>

          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .charts-split-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Analytics;
