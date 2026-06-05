import React, { useState, useEffect } from 'react';
import { getWorkouts, createWorkout, updateWorkout, deleteWorkout } from '../services/api';
import WorkoutCard from '../components/WorkoutCard';
import WorkoutForm from '../components/WorkoutForm';
import { PlusCircle, Search, Filter, Dumbbell, AlertCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const Workouts = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');

  // Form Modal States
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState(null);

  useEffect(() => {
    fetchWorkoutsData();
  }, []);

  const fetchWorkoutsData = async () => {
    try {
      setLoading(true);
      const res = await getWorkouts();
      setWorkouts(res.data || []);
      setError(null);
    } catch (err) {
      setError('Unable to load workout records. Please check your backend connection.');
    } finally {
      setLoading(false);
    }
  };

  // Form Submit Handler (Covers both Create and Update)
  const handleFormSubmit = async (formData) => {
    try {
      if (editingWorkout) {
        // Update Action
        const res = await updateWorkout(editingWorkout._id, formData);
        setWorkouts(workouts.map(item => item._id === editingWorkout._id ? res.data : item));
      } else {
        // Create Action
        const res = await createWorkout(formData);
        setWorkouts([res.data, ...workouts]);
        
        // Celebrate with Confetti!
        triggerConfetti();
      }
      
      // Close Modal
      setShowFormModal(false);
      setEditingWorkout(null);
    } catch (err) {
      alert(`API Error: ${err.message || 'Something went wrong while saving.'}`);
    }
  };

  // Delete Action
  const handleDeleteWorkout = async (id) => {
    if (!window.confirm('Are you sure you want to delete this workout log?')) return;
    
    try {
      await deleteWorkout(id);
      setWorkouts(workouts.filter(item => item._id !== id));
    } catch (err) {
      alert(`API Error: ${err.message || 'Unable to delete workout.'}`);
    }
  };

  // Trigger Confetti Burst
  const triggerConfetti = () => {
    // Standard school pride burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#06b6d4', '#10b981']
    });
  };

  const openAddModal = () => {
    setEditingWorkout(null);
    setShowFormModal(true);
  };

  const openEditModal = (workout) => {
    setEditingWorkout(workout);
    setShowFormModal(true);
  };

  const closeFormModal = () => {
    setShowFormModal(false);
    setEditingWorkout(null);
  };

  // Filter and Search workouts
  const filteredWorkouts = workouts.filter((workout) => {
    const matchesSearch = workout.workoutName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || workout.workoutType === selectedType;
    return matchesSearch && matchesType;
  });

  const workoutFilterOptions = ['All', 'Cardio', 'Strength', 'Flexibility', 'HIIT', 'Yoga', 'Walking', 'Running', 'Cycling', 'Swimming', 'Other'];

  return (
    <div className="container fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* Title Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '30px'
      }}>
        <div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '6px' }}>
            Workout <span className="text-gradient">Manager</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
            Log, modify, and explore your training session history.
          </p>
        </div>
        
        <button onClick={openAddModal} className="btn btn-primary">
          <PlusCircle size={18} />
          Add Workout Log
        </button>
      </div>

      {/* Search & Filter bar */}
      <div className="glass-container-static" style={{
        padding: '16px 20px',
        marginBottom: '30px',
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        {/* Search Input */}
        <div style={{ flex: '2', minWidth: '240px', position: 'relative' }}>
          <Search size={18} color="var(--text-muted)" style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none'
          }} />
          <input
            type="text"
            placeholder="Search workouts by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '44px' }}
          />
        </div>

        {/* Filter Selection */}
        <div style={{ flex: '1', minWidth: '180px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Filter size={16} color="var(--text-muted)" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="form-input"
            style={{ background: 'rgba(7, 10, 19, 0.8)', cursor: 'pointer' }}
          >
            {workoutFilterOptions.map((opt) => (
              <option key={opt} value={opt} style={{ background: '#0b0f19' }}>
                {opt === 'All' ? 'All Types' : opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main List Area */}
      {loading ? (
        <div className="spinner" />
      ) : error ? (
        <div className="glass-container-static" style={{
          padding: '24px',
          textAlign: 'center',
          borderColor: 'rgba(244, 63, 94, 0.2)',
          background: 'rgba(244, 63, 94, 0.02)'
        }}>
          <AlertCircle size={32} color="var(--color-rose)" style={{ marginBottom: '12px' }} />
          <p style={{ color: 'var(--color-rose)', fontWeight: '600' }}>{error}</p>
        </div>
      ) : filteredWorkouts.length === 0 ? (
        <div className="glass-container-static" style={{ padding: '60px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <Dumbbell size={40} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
          <h4 style={{ color: 'var(--text-white)', marginBottom: '8px' }}>No matches found</h4>
          <p style={{ fontSize: '0.85rem', marginBottom: '20px' }}>
            {workouts.length === 0 
              ? "You haven't recorded any sessions yet. Click 'Add Workout Log' to register your first session!"
              : "No logs match your search terms or filter selection. Try adjusting your fields!"}
          </p>
          {workouts.length > 0 && (
            <button 
              onClick={() => { setSearchQuery(''); setSelectedType('All'); }} 
              className="btn btn-secondary btn-sm"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '20px'
        }}>
          {filteredWorkouts.map((workout) => (
            <WorkoutCard
              key={workout._id}
              workout={workout}
              onEdit={openEditModal}
              onDelete={handleDeleteWorkout}
            />
          ))}
        </div>
      )}

      {/* Add / Edit Form Modal Overlay */}
      {showFormModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(5, 7, 13, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '20px'
        }}>
          <WorkoutForm
            workout={editingWorkout}
            onSubmit={handleFormSubmit}
            onClose={closeFormModal}
          />
        </div>
      )}
    </div>
  );
};

export default Workouts;
