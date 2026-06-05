import React, { useState, useEffect } from 'react';
import { PlusCircle, Save, X, Calendar, Clock, Flame, AlertCircle } from 'lucide-react';

const WorkoutForm = ({ workout, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    workoutName: '',
    workoutType: 'Cardio',
    duration: '',
    caloriesBurned: '',
    date: new Date().toISOString().substring(0, 10), // YYYY-MM-DD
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
    }
  }, [workout]);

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

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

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
