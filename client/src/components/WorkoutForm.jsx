import React, { useState, useEffect } from 'react';
import { PlusCircle, Save, X, Calendar, Clock, Flame, AlertCircle, Calculator } from 'lucide-react';

const MET_VALUES = {
  Cardio: 6.0,
  Strength: 3.5,
  Flexibility: 2.5,
  HIIT: 8.0,
  Yoga: 2.5,
  Walking: 3.5,
  Running: 9.8,
  Cycling: 7.5,
  Swimming: 6.0,
  Other: 4.5
};

const WorkoutForm = ({ workout, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    workoutName: '',
    workoutType: 'Cardio',
    duration: '',
    caloriesBurned: '',
    date: new Date().toISOString().substring(0, 10), // YYYY-MM-DD
  });

  // MET Calculator states
  const [autoCalculate, setAutoCalculate] = useState(true);
  const [userWeight, setUserWeight] = useState(() => {
    return localStorage.getItem('pulsefit_weight') || '70';
  });

  const [errors, setErrors] = useState({});

  // Sync state if editing a workout
  useEffect(() => {
    if (workout) {
      setFormData({
        workoutName: workout.workoutName || '',
        workoutType: workout.workoutType || 'Cardio',
        duration: workout.duration || '',
        caloriesBurned: workout.caloriesBurned || '',
        date: workout.date ? new Date(workout.date).toISOString().substring(0, 10) : new Date().toISOString().substring(0, 10),
      });
      // For editing workouts, turn off auto-calculation by default to preserve original logged value
      setAutoCalculate(false);
    }
  }, [workout]);

  // Real-time MET calculation trigger
  useEffect(() => {
    if (autoCalculate && formData.duration && !isNaN(formData.duration)) {
      const met = MET_VALUES[formData.workoutType] || 5.0;
      const weight = parseFloat(userWeight) || 70;
      const duration = parseFloat(formData.duration) || 0;
      
      // Formula: Calories = (MET * 3.5 * weight_kg / 200) * duration_min
      const calculatedCalories = Math.round((met * 3.5 * weight / 200) * duration);
      
      setFormData(prev => ({
        ...prev,
        caloriesBurned: calculatedCalories.toString()
      }));

      // Clear calories validation error if present
      if (errors.caloriesBurned) {
        setErrors(prev => ({ ...prev, caloriesBurned: null }));
      }
    }
  }, [formData.workoutType, formData.duration, autoCalculate, userWeight]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear validation error when editing field
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.workoutName.trim()) {
      newErrors.workoutName = 'Workout name is required';
    }

    if (!formData.workoutType) {
      newErrors.workoutType = 'Please select a workout type';
    }

    const durationNum = Number(formData.duration);
    if (!formData.duration) {
      newErrors.duration = 'Duration is required';
    } else if (isNaN(durationNum) || durationNum <= 0) {
      newErrors.duration = 'Duration must be a positive number';
    }

    const caloriesNum = Number(formData.caloriesBurned);
    if (formData.caloriesBurned === '') {
      newErrors.caloriesBurned = 'Calories burned is required';
    } else if (isNaN(caloriesNum) || caloriesNum < 0) {
      newErrors.caloriesBurned = 'Calories burned cannot be negative';
    }

    if (autoCalculate) {
      const weightNum = Number(userWeight);
      if (!userWeight) {
        newErrors.userWeight = 'Weight is required';
      } else if (isNaN(weightNum) || weightNum <= 0) {
        newErrors.userWeight = 'Weight must be a positive number';
      }
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Save user weight to localStorage for future use
    if (autoCalculate) {
      localStorage.setItem('pulsefit_weight', userWeight);
    }

    // Convert values
    const finalData = {
      ...formData,
      duration: Number(formData.duration),
      caloriesBurned: Number(formData.caloriesBurned),
      date: new Date(formData.date),
    };

    onSubmit(finalData);
  };

  const workoutTypes = ['Cardio', 'Strength', 'Flexibility', 'HIIT', 'Yoga', 'Walking', 'Running', 'Cycling', 'Swimming', 'Other'];

  return (
    <div className="glass-container-static" style={{
      padding: '24px',
      position: 'relative',
      width: '100%',
      maxWidth: '500px',
      margin: '0 auto',
      animation: 'fadeIn 0.3s ease-out'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-white)' }}>
          {workout ? 'Edit Workout Log' : 'Add New Workout'}
        </h3>
        {onClose && (
          <button 
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              padding: '4px',
              borderRadius: '50%'
            }}
            className="btn-secondary"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        {/* Workout Name */}
        <div className="form-group">
          <label className="form-label" htmlFor="workoutName">Workout Name</label>
          <input
            type="text"
            id="workoutName"
            name="workoutName"
            value={formData.workoutName}
            onChange={handleChange}
            placeholder="e.g., Evening Jog, Bench Press"
            className="form-input"
            style={{ borderColor: errors.workoutName ? 'var(--color-rose)' : 'var(--border-glass)' }}
          />
          {errors.workoutName && (
            <span style={{ color: 'var(--color-rose)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontWeight: '500' }}>
              <AlertCircle size={12} /> {errors.workoutName}
            </span>
          )}
        </div>

        {/* Workout Type */}
        <div className="form-group">
          <label className="form-label" htmlFor="workoutType">Workout Type</label>
          <select
            id="workoutType"
            name="workoutType"
            value={formData.workoutType}
            onChange={handleChange}
            className="form-input"
            style={{ 
              background: 'rgba(7, 10, 19, 0.8)',
              borderColor: errors.workoutType ? 'var(--color-rose)' : 'var(--border-glass)',
              cursor: 'pointer'
            }}
          >
            {workoutTypes.map((type) => (
              <option key={type} value={type} style={{ background: '#0b0f19' }}>
                {type}
              </option>
            ))}
          </select>
          {errors.workoutType && (
            <span style={{ color: 'var(--color-rose)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontWeight: '500' }}>
              <AlertCircle size={12} /> {errors.workoutType}
            </span>
          )}
        </div>

        {/* Auto-calculate toggle switch */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--border-glass)',
          padding: '10px 14px',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <input
            type="checkbox"
            id="autoCalculate"
            checked={autoCalculate}
            onChange={(e) => setAutoCalculate(e.target.checked)}
            style={{
              width: '16px',
              height: '16px',
              accentColor: 'var(--color-cyan)',
              cursor: 'pointer'
            }}
          />
          <label htmlFor="autoCalculate" style={{
            fontSize: '0.82rem',
            fontWeight: '600',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <Calculator size={14} color="var(--color-cyan)" />
            Auto-Calculate Calories (MET-based)
          </label>
        </div>

        {/* Dynamic Weight input for MET */}
        {autoCalculate && (
          <div className="form-group" style={{ animation: 'fadeIn 0.2s ease-out' }}>
            <label className="form-label" htmlFor="userWeight">Your Weight (kg)</label>
            <input
              type="number"
              id="userWeight"
              value={userWeight}
              onChange={(e) => setUserWeight(e.target.value)}
              placeholder="70"
              className="form-input"
              style={{ borderColor: errors.userWeight ? 'var(--color-rose)' : 'var(--border-glass)' }}
            />
            {errors.userWeight && (
              <span style={{ color: 'var(--color-rose)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontWeight: '500' }}>
                <AlertCircle size={12} /> {errors.userWeight}
              </span>
            )}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {/* Duration */}
          <div className="form-group">
            <label className="form-label" htmlFor="duration" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={12} color="var(--color-cyan)" /> Duration (min)
            </label>
            <input
              type="number"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="30"
              className="form-input"
              style={{ borderColor: errors.duration ? 'var(--color-rose)' : 'var(--border-glass)' }}
            />
            {errors.duration && (
              <span style={{ color: 'var(--color-rose)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontWeight: '500' }}>
                <AlertCircle size={12} /> {errors.duration}
              </span>
            )}
          </div>

          {/* Calories Burned */}
          <div className="form-group">
            <label className="form-label" htmlFor="caloriesBurned" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Flame size={12} color="var(--color-rose)" /> Calories Burned
            </label>
            <input
              type="number"
              id="caloriesBurned"
              name="caloriesBurned"
              value={formData.caloriesBurned}
              onChange={handleChange}
              placeholder="250"
              className="form-input"
              style={{ borderColor: errors.caloriesBurned ? 'var(--color-rose)' : 'var(--border-glass)' }}
              disabled={autoCalculate}
            />
            {errors.caloriesBurned && (
              <span style={{ color: 'var(--color-rose)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontWeight: '500' }}>
                <AlertCircle size={12} /> {errors.caloriesBurned}
              </span>
            )}
          </div>
        </div>

        {/* Logged Date */}
        <div className="form-group" style={{ marginBottom: '24px' }}>
          <label className="form-label" htmlFor="date" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={12} color="var(--color-primary)" /> Workout Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="form-input"
            style={{ borderColor: errors.date ? 'var(--color-rose)' : 'var(--border-glass)' }}
          />
          {errors.date && (
            <span style={{ color: 'var(--color-rose)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontWeight: '500' }}>
              <AlertCircle size={12} /> {errors.date}
            </span>
          )}
        </div>

        {/* Submit & Reset buttons */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            type="submit" 
            className="btn btn-primary"
            style={{ flex: '1' }}
          >
            {workout ? <Save size={18} /> : <PlusCircle size={18} />}
            {workout ? 'Update Log' : 'Add Workout'}
          </button>
          
          {onClose && (
            <button 
              type="button" 
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default WorkoutForm;
