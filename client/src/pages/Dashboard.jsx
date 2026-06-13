import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { getWorkouts, getGoals } from '../services/api';
import StatsCard from '../components/StatsCard';
import WorkoutCard from '../components/WorkoutCard';
import { Dumbbell, Flame, Clock, CalendarDays, Activity, ChevronRight, Scale, TrendingUp, Target, Award } from 'lucide-react';

const Dashboard = () => {
  const [workouts, setWorkouts] = useState([]);
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userBmi, setUserBmi] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [workoutsRes, goalsRes] = await Promise.all([
          getWorkouts(),
          getGoals()
        ]);
        setWorkouts(workoutsRes.data || []);
        setGoals(goalsRes.data || []);
      } catch (err) {
        setError('Unable to fetch dashboard metrics. Make sure the API server is active.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();

    // Retrieve saved BMI from localStorage
    const savedBmi = localStorage.getItem('pulsefit_bmi');
    const savedCategory = localStorage.getItem('pulsefit_bmi_category');
    if (savedBmi && savedCategory) {
      setUserBmi({
        value: parseFloat(savedBmi),
        category: savedCategory
      });
    }
  }, []);

  // Compute Stats Metrics
  const totalWorkouts = workouts.length;
  const totalCalories = workouts.reduce((sum, item) => sum + item.caloriesBurned, 0);
  const avgDuration = totalWorkouts > 0 
    ? Math.round(workouts.reduce((sum, item) => sum + item.duration, 0) / totalWorkouts) 
    : 0;

  const activeDays = new Set(
    workouts.map(item => new Date(item.date).toDateString())
  ).size;

  const recentWorkouts = workouts.slice(0, 3); // top 3 recent logs

  // BMI helper
  const getBmiCategoryColor = (cat) => {
    const lcat = cat ? cat.toLowerCase() : '';
    if (lcat.includes('normal')) return 'var(--color-emerald)';
    if (lcat.includes('underweight')) return 'var(--color-blue)';
    if (lcat.includes('overweight')) return 'var(--color-amber)';
    return 'var(--color-rose)';
  };

  // Helper: Get Workouts logged within a timeframe (Weekly = 7 days, Monthly = 30 days)
  const getWorkoutsForTimeframe = (frame) => {
    const limitDate = new Date();
    const offset = frame === 'Weekly' ? 7 : 30;
    limitDate.setDate(limitDate.getDate() - offset);

    return workouts.filter(workout => {
      const wDate = new Date(workout.date);
      return wDate >= limitDate;
    });
  };

  // Helper: Calculate Goal Progress
  const calculateGoalProgress = (goal) => {
    const workoutsInFrame = getWorkoutsForTimeframe(goal.timeframe);
    let actual = 0;

    if (goal.goalType === 'Workouts Count') {
      actual = workoutsInFrame.length;
    } else {
      actual = workoutsInFrame.reduce((sum, w) => sum + w.caloriesBurned, 0);
    }

    const percentage = goal.targetValue > 0 
      ? Math.min(100, Math.round((actual / goal.targetValue) * 100)) 
      : 0;

    return { actual, percentage };
  };

  const activeGoals = goals.filter(g => g.status === 'Active').slice(0, 2); // Show top 2 active goals

  return (
    <div className="container fade-in" style={{ paddingBottom: '60px' }}>
      {/* Header Welcomer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '32px'
      }}>
        <div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '6px' }}>
            Welcome back, <span className="text-gradient">Athlete</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
            Here is your physical performance summary and fitness snapshot.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <NavLink to="/goals" className="btn btn-secondary">
            <Target size={18} />
            Goals Manager
          </NavLink>
          <NavLink to="/workouts" className="btn btn-primary">
            <Dumbbell size={18} />
            Log Workout
          </NavLink>
        </div>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : error ? (
        <div className="glass-container-static" style={{
          padding: '24px',
          textAlign: 'center',
          borderColor: 'rgba(244, 63, 94, 0.2)',
          background: 'rgba(244, 63, 94, 0.02)'
        }}>
          <Activity size={32} color="var(--color-rose)" style={{ marginBottom: '12px' }} />
          <p style={{ color: 'var(--color-rose)', fontWeight: '600', fontSize: '0.95rem' }}>{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="btn btn-secondary btn-sm" 
            style={{ marginTop: '16px' }}
          >
            Retry Connection
          </button>
        </div>
      ) : (
        <>
          {/* Dashboard Metrics Grid */}
          <div className="dashboard-grid">
            <StatsCard 
              icon={Dumbbell} 
              title="Workouts Completed" 
              value={totalWorkouts} 
              unit={totalWorkouts === 1 ? "session" : "sessions"} 
              description="Keep up the consistency!" 
              glowColor="primary" 
            />
            <StatsCard 
              icon={Flame} 
              title="Calories Burned" 
              value={totalCalories.toLocaleString()} 
              unit="kcal" 
              description="Active energy output logged" 
              glowColor="rose" 
            />
            <StatsCard 
              icon={Clock} 
              title="Avg. Session Duration" 
              value={avgDuration} 
              unit="min" 
              description="Average focus interval" 
              glowColor="cyan" 
            />
            <StatsCard 
              icon={CalendarDays} 
              title="Active Workout Days" 
              value={activeDays} 
              unit={activeDays === 1 ? "day" : "days"} 
              description="Total unique active calendar slots" 
              glowColor="emerald" 
            />
          </div>

          {/* Main Splits layout */}
          <div className="content-grid">
            {/* Left Hand: Recent workout lists */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Recent Activities
                </h3>
                {totalWorkouts > 3 && (
                  <NavLink to="/workouts" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    color: 'var(--color-primary)',
                    textDecoration: 'none'
                  }}>
                    View All Workouts <ChevronRight size={14} />
                  </NavLink>
                )}
              </div>

              {totalWorkouts === 0 ? (
                <div className="glass-container-static" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <Dumbbell size={40} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
                  <h4 style={{ color: 'var(--text-white)', marginBottom: '8px' }}>No workouts logged yet</h4>
                  <p style={{ fontSize: '0.85rem', marginBottom: '20px' }}>Get started on your health targets by logging your first workout.</p>
                  <NavLink to="/workouts" className="btn btn-secondary btn-sm">
                    Create Entry
                  </NavLink>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {recentWorkouts.map((workout) => (
                    <div 
                      key={workout._id} 
                      style={{
                        transition: 'transform 0.2s ease',
                      }}
                      className="workout-item-hover"
                    >
                      <WorkoutCard 
                        workout={workout} 
                        onEdit={() => {}} 
                        onDelete={() => {}}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Hand: Health Snippets and Goals progress */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* GOAL PROGRESS SUMMARY PANEL */}
              <div className="glass-container-static" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Target size={18} color="var(--color-primary)" /> Goal Progress
                </h3>

                {activeGoals.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '16px 0' }}>
                    <Target size={28} style={{ opacity: 0.3, marginBottom: '8px' }} />
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                      No active workout or calorie goals set. Challenge yourself!
                    </p>
                    <NavLink to="/goals" className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                      Set Fitness Goals
                    </NavLink>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {activeGoals.map(goal => {
                      const { actual, percentage } = calculateGoalProgress(goal);
                      const isCompleted = percentage >= 100;
                      const accentColor = goal.goalType === 'Workouts Count' ? 'var(--color-cyan)' : 'var(--color-emerald)';

                      return (
                        <div key={goal._id} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                            <span style={{ fontWeight: '600', color: 'var(--text-white)' }}>
                              {goal.timeframe} {goal.goalType}
                            </span>
                            <span style={{ color: isCompleted ? 'var(--color-emerald)' : 'var(--text-secondary)', fontWeight: '700' }}>
                              {isCompleted ? 'Done!' : `${actual} / ${goal.targetValue}`}
                            </span>
                          </div>

                          {/* Progress slider */}
                          <div style={{
                            height: '6px',
                            background: 'rgba(255, 255, 255, 0.04)',
                            borderRadius: '99px',
                            width: '100%',
                            position: 'relative',
                            overflow: 'hidden'
                          }}>
                            <div style={{
                              width: `${percentage}%`,
                              height: '100%',
                              background: isCompleted ? 'var(--color-emerald)' : accentColor,
                              borderRadius: '99px',
                              transition: 'width 0.6s ease'
                            }} />
                          </div>
                        </div>
                      );
                    })}
                    
                    <NavLink to="/goals" className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: '4px' }}>
                      Manage Goals ({goals.length})
                    </NavLink>
                  </div>
                )}
              </div>

              {/* BMI Summary Mini Widget */}
              <div className="glass-container-static" style={{ padding: '24px', position: 'relative' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Scale size={18} color="var(--color-cyan)" /> Health Snapshot
                </h3>
                {userBmi ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>Your Latest BMI</span>
                      <span style={{
                        fontSize: '0.85rem',
                        fontWeight: '700',
                        color: getBmiCategoryColor(userBmi.category),
                        background: 'rgba(255, 255, 255, 0.02)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: '1px solid var(--border-glass)'
                      }}>
                        {userBmi.category}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                      <span style={{ fontSize: '2.25rem', fontWeight: '900', color: 'var(--text-white)' }}>
                        {userBmi.value.toFixed(1)}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>BMI Score</span>
                    </div>
                    <NavLink to="/bmi" className="btn btn-secondary btn-sm" style={{ textAlign: 'center', justifyContent: 'center' }}>
                      Open Fitness Tools
                    </NavLink>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '16px 0' }}>
                    <Scale size={28} style={{ opacity: 0.3, marginBottom: '8px' }} />
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                      BMI metrics are not calculated yet.
                    </p>
                    <NavLink to="/bmi" className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                      Calculate BMI Now
                    </NavLink>
                  </div>
                )}
              </div>

              {/* Consistency Goal Tracker Card */}
              <div className="glass-container-static" style={{
                padding: '24px',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%)',
                borderColor: 'rgba(99, 102, 241, 0.15)'
              }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <TrendingUp size={18} color="var(--color-primary)" /> Daily Motivation
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
                  "Consistency is the key. Set your daily targets, monitor your progress bar, and witness your fitness transformation day by day!"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.85rem'
                  }}>
                    🏆
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-white)' }}>PulseFit Motivation Engine</span>
                </div>
              </div>
            </div>

          </div>
        </>
      )}

      {/* Embedded CSS rules specifically to hide edit/delete buttons of cards shown on Dashboard */}
      <style>{`
        .workout-item-hover:hover {
          transform: translateY(-2px);
        }
        .workout-item-hover button {
          display: none !important;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
