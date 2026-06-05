import React from 'react';
import { Flame, Clock, Calendar, Edit3, Trash2, Dumbbell, Compass, RefreshCw } from 'lucide-react';

const WorkoutCard = ({ workout, onEdit, onDelete }) => {
  const { _id, workoutName, workoutType, duration, caloriesBurned, date } = workout;

  // Format Date
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Determine Type Badge Styles
  const getTypeBadgeStyle = (type) => {
    const lowercaseType = type ? type.toLowerCase() : '';
    if (lowercaseType.includes('cardio') || lowercaseType.includes('run') || lowercaseType.includes('walk')) {
      return {
        bg: 'rgba(6, 182, 212, 0.1)',
        border: 'rgba(6, 182, 212, 0.25)',
        color: 'var(--color-cyan)'
      };
    } else if (lowercaseType.includes('strength') || lowercaseType.includes('lift') || lowercaseType.includes('gym')) {
      return {
        bg: 'rgba(99, 102, 241, 0.1)',
        border: 'rgba(99, 102, 241, 0.25)',
        color: 'var(--color-primary)'
      };
    } else if (lowercaseType.includes('flexibility') || lowercaseType.includes('stretch') || lowercaseType.includes('yoga')) {
      return {
        bg: 'rgba(16, 185, 129, 0.1)',
        border: 'rgba(16, 185, 129, 0.25)',
        color: 'var(--color-emerald)'
      };
    } else {
      return {
        bg: 'rgba(245, 158, 11, 0.1)',
        border: 'rgba(245, 158, 11, 0.25)',
        color: 'var(--color-amber)'
      };
    }
  };

  const badgeStyle = getTypeBadgeStyle(workoutType);

  return (
    <div 
      className="glass-container glow-primary" 
      style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        position: 'relative'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
        <div>
          <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-white)', marginBottom: '6px' }}>
            {workoutName}
          </h4>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '0.75rem',
            fontWeight: '600',
            padding: '4px 10px',
            borderRadius: '99px',
            background: badgeStyle.bg,
            border: `1px solid ${badgeStyle.border}`,
            color: badgeStyle.color
          }}>
            {workoutType}
          </span>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '6px' }}>
          <button 
            onClick={() => onEdit(workout)}
            className="btn btn-secondary btn-sm"
            style={{ padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
            title="Edit Workout"
          >
            <Edit3 size={14} />
          </button>
          <button 
            onClick={() => onDelete(_id)}
            className="btn btn-danger btn-sm"
            style={{ padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
            title="Delete Workout"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Metrics breakdown */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
        borderTop: '1px solid var(--border-glass)',
        paddingTop: '14px'
      }}>
        {/* Duration */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} color="var(--color-cyan)" /> DURATION
          </span>
          <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-white)' }}>
            {duration} <span style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-secondary)' }}>min</span>
          </span>
        </div>

        {/* Calories */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Flame size={12} color="var(--color-rose)" /> BURNED
          </span>
          <span style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-white)' }}>
            {caloriesBurned} <span style={{ fontSize: '0.75rem', fontWeight: '500', color: 'var(--text-secondary)' }}>kcal</span>
          </span>
        </div>

        {/* Date */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={12} color="var(--color-primary)" /> LOGGED DATE
          </span>
          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
            {formatDate(date)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WorkoutCard;
