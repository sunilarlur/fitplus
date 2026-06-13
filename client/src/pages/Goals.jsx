import React, { useState, useEffect } from 'react';
import { getGoals, createGoal, deleteGoal, getWorkouts } from '../services/api';
import { Target, PlusCircle, Trash2, Calendar, Flame, Dumbbell, AlertCircle, Award, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [goalType, setGoalType] = useState('Workouts Count');
  const [targetValue, setTargetValue] = useState('');
  const [timeframe, setTimeframe] = useState('Weekly');

  useEffect(() => {
    fetchGoalsAndWorkouts();
  }, []);

  const fetchGoalsAndWorkouts = async () => {
    try {
      setLoading(true);
      const [goalsRes, workoutsRes] = await Promise.all([getGoals(), getWorkouts()]);
      setGoals(goalsRes.data || []);
      setWorkouts(workoutsRes.data || []);
      setError(null);
    } catch (err) {
      setError('Unable to fetch goals and workouts. Please verify server connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddGoal = async (e) => {
    e.preventDefault();
    const target = parseFloat(targetValue);
    if (isNaN(target) || target <= 0) {
      alert('Please enter a valid positive target number');
      return;
    }

    try {
      const res = await createGoal({
        goalType,
        targetValue: target,
        timeframe
      });
      setGoals([res.data, ...goals]);
      setShowAddForm(false);
      setTargetValue('');
      
      // Confetti burst for setting a new target!
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#6366f1', '#06b6d4']
      });
    } catch (err) {
      alert(`Error setting goal: ${err.message || 'Something went wrong'}`);
    }
  };

  const handleDeleteGoal = async (id) => {
    if (!window.confirm('Are you sure you want to remove this goal?')) return;
    try {
      await deleteGoal(id);
      setGoals(goals.filter(goal => goal._id !== id));
    } catch (err) {
      alert(`Error deleting goal: ${err.message || 'Unable to delete'}`);
    }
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

  return (
    <div className="container fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* Header */}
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
            Goal <span className="text-gradient">Tracking</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
            Set, monitor, and achieve your weekly and monthly fitness targets.
          </p>
        </div>
        
        <button onClick={() => setShowAddForm(!showAddForm)} className="btn btn-primary">
          <PlusCircle size={18} />
          {showAddForm ? 'Close Editor' : 'Create New Goal'}
        </button>
      </div>

      {/* Goal Creator Form */}
      {showAddForm && (
        <div className="glass-container-static fade-in" style={{ padding: '24px', marginBottom: '30px', maxWidth: '600px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Target size={18} color="var(--color-primary)" /> Set Fitness Target
          </h3>
          
          <form onSubmit={handleAddGoal} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', alignItems: 'end' }}>
            {/* Goal Type */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="goalType">Goal Type</label>
              <select
                id="goalType"
                value={goalType}
                onChange={(e) => setGoalType(e.target.value)}
                className="form-input"
                style={{ background: 'rgba(7, 10, 19, 0.8)', cursor: 'pointer' }}
              >
                <option value="Workouts Count">Workouts Count</option>
                <option value="Calories Burned">Calories Burned (kcal)</option>
              </select>
            </div>

            {/* Timeframe */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="timeframe">Timeframe</label>
              <select
                id="timeframe"
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="form-input"
                style={{ background: 'rgba(7, 10, 19, 0.8)', cursor: 'pointer' }}
              >
                <option value="Weekly">Weekly (7 Days)</option>
                <option value="Monthly">Monthly (30 Days)</option>
              </select>
            </div>

            {/* Target Value */}
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="targetValue">
                Target Value ({goalType === 'Workouts Count' ? 'sessions' : 'kcal'})
              </label>
              <input
                type="number"
                id="targetValue"
                placeholder={goalType === 'Workouts Count' ? 'e.g., 5' : 'e.g., 2000'}
                value={targetValue}
                onChange={(e) => setTargetValue(e.target.value)}
                className="form-input"
                required
              />
            </div>

            {/* Submit */}
            <button type="submit" className="btn btn-primary" style={{ height: '44px' }}>
              Add Goal
            </button>
          </form>
        </div>
      )}

      {/* Main Content Area */}
      {loading ? (
        <div className="spinner" />
      ) : error ? (
        <div className="glass-container-static" style={{ padding: '24px', textAlign: 'center', borderColor: 'rgba(244, 63, 94, 0.2)' }}>
          <AlertCircle size={32} color="var(--color-rose)" style={{ marginBottom: '12px' }} />
          <p style={{ color: 'var(--color-rose)', fontWeight: '600' }}>{error}</p>
        </div>
      ) : goals.length === 0 ? (
        <div className="glass-container-static" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <Target size={48} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
          <h4 style={{ color: 'var(--text-white)', marginBottom: '8px' }}>No active goals</h4>
          <p style={{ fontSize: '0.85rem', marginBottom: '20px' }}>Establish weekly or monthly workout session and calorie output targets to challenge yourself.</p>
          <button onClick={() => setShowAddForm(true)} className="btn btn-secondary btn-sm">
            Set Your First Goal
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '20px'
        }}>
          {goals.map((goal) => {
            const { actual, percentage } = calculateGoalProgress(goal);
            const isCompleted = percentage >= 100;
            const accentColor = goal.goalType === 'Workouts Count' ? 'var(--color-cyan)' : 'var(--color-emerald)';

            return (
              <div 
                key={goal._id} 
                className="glass-container glow-primary" 
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Visual completion accent background */}
                {isCompleted && (
                  <div style={{
                    position: 'absolute',
                    top: '-40px',
                    right: '-40px',
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.08)',
                    filter: 'blur(30px)',
                    pointerEvents: 'none'
                  }} />
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      padding: '3px 8px',
                      borderRadius: '4px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-glass)',
                      color: 'var(--text-secondary)'
                    }}>
                      {goal.timeframe} Goal
                    </span>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-white)', marginTop: '10px' }}>
                      {goal.goalType}
                    </h3>
                  </div>

                  <button 
                    onClick={() => handleDeleteGoal(goal._id)}
                    className="btn btn-danger btn-sm"
                    style={{ padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                    title="Remove Goal"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Progress Numbers */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '4px' }}>
                  <div>
                    <span style={{ fontSize: '1.5rem', fontWeight: '800', color: accentColor }}>
                      {actual.toLocaleString()}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '600', marginLeft: '4px' }}>
                      / {goal.targetValue.toLocaleString()} {goal.goalType === 'Workouts Count' ? 'sessions' : 'kcal'}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-white)' }}>
                    {percentage}%
                  </span>
                </div>

                {/* Progress Bar Container */}
                <div style={{
                  height: '8px',
                  borderRadius: '99px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  width: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.01)'
                }}>
                  <div style={{
                    width: `${percentage}%`,
                    height: '100%',
                    background: isCompleted 
                      ? 'linear-gradient(90deg, var(--color-emerald) 0%, #34d399 100%)' 
                      : `linear-gradient(90deg, var(--color-primary) 0%, ${accentColor} 100%)`,
                    borderRadius: '99px',
                    transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                  }} />
                </div>

                {/* Success Indicator Footer */}
                {isCompleted ? (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--color-emerald)',
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    marginTop: '4px',
                    animation: 'fadeIn 0.4s ease-out'
                  }}>
                    <Award size={14} />
                    <span>Goal Completed! Excellent work!</span>
                  </div>
                ) : (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--text-muted)',
                    fontSize: '0.78rem',
                    fontWeight: '500',
                    marginTop: '4px'
                  }}>
                    <Sparkles size={12} color="var(--color-primary)" />
                    <span>Based on logs within the last {goal.timeframe === 'Weekly' ? '7' : '30'} days</span>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default Goals;
