import React from 'react';
import { Scale, Heart, Sparkles, AlertTriangle } from 'lucide-react';

const BMIGauge = ({ bmi }) => {
  const parsedBmi = Number(bmi);

  if (isNaN(parsedBmi) || parsedBmi <= 0) {
    return (
      <div className="glass-container-static" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <Scale size={32} style={{ marginBottom: '12px', opacity: 0.5 }} />
        <p style={{ fontSize: '0.9rem', fontWeight: '500' }}>Enter your parameters in the calculator to compute your BMI profile.</p>
      </div>
    );
  }

  // Determine BMI Category and Styling
  let category = '';
  let color = '';
  let border = '';
  let adviceTitle = '';
  let advice = [];
  let indicatorPercent = 0; // for needle placement on a 0-100 scale

  if (parsedBmi < 18.5) {
    category = 'Underweight';
    color = 'var(--color-blue)';
    border = 'rgba(59, 130, 246, 0.3)';
    adviceTitle = 'Healthy Weight Gain Recommendations';
    advice = [
      'Focus on nutrient-rich foods such as whole grains, lean meats, nuts, and healthy fats.',
      'Incorporate strength training (weights or bodyweight) 3 times a week to build lean muscle mass.',
      'Consider consuming frequent, calorie-dense small meals throughout the day.'
    ];
    // Map BMI 10-18.5 to 0-30%
    indicatorPercent = Math.max(5, Math.min(30, ((parsedBmi - 10) / 8.5) * 30));
  } else if (parsedBmi >= 18.5 && parsedBmi <= 24.9) {
    category = 'Normal Weight';
    color = 'var(--color-emerald)';
    border = 'rgba(16, 185, 129, 0.3)';
    adviceTitle = 'Maintenance & Fitness Suggestions';
    advice = [
      'Congratulations! You are in the optimal health range.',
      'Aim for at least 150 minutes of moderate aerobic exercise (like brisk walking or swimming) weekly.',
      'Mix in strength workouts twice a week to maintain bone density and muscle tone.',
      'Prioritize high-fiber complex carbs, raw vegetables, and clean lean proteins.'
    ];
    // Map BMI 18.5-25 to 30-60%
    indicatorPercent = 30 + ((parsedBmi - 18.5) / 6.5) * 30;
  } else if (parsedBmi >= 25 && parsedBmi <= 29.9) {
    category = 'Overweight';
    color = 'var(--color-amber)';
    border = 'rgba(245, 158, 11, 0.3)';
    adviceTitle = 'Healthy Weight Management Plan';
    advice = [
      'Create a moderate calorie deficit through a balanced diet and regular physical activity.',
      'Combine HIIT (High Intensity Interval Training) with lifting weights to boost metabolic rate.',
      'Limit intake of processed sugars, sweetened drinks, and saturated fats.',
      'Prioritize getting 7-8 hours of quality sleep to maintain stress and metabolic hormones.'
    ];
    // Map BMI 25-30 to 60-80%
    indicatorPercent = 60 + ((parsedBmi - 25) / 5) * 20;
  } else {
    category = 'Obese';
    color = 'var(--color-rose)';
    border = 'rgba(244, 63, 94, 0.3)';
    adviceTitle = 'Structured Fitness & Lifestyle Advice';
    advice = [
      'Begin with low-impact exercises (cycling, walking, water aerobics) to protect joints.',
      'Commit to a consistent workout program, aiming for 30-40 minutes most days.',
      'Consult with a certified nutritionist or doctor to design a structured portion-control plan.',
      'Track your liquid calorie intake closely and drink plenty of water.'
    ];
    // Map BMI 30-45 to 80-98%
    indicatorPercent = 80 + Math.min(18, ((parsedBmi - 30) / 15) * 18);
  }

  return (
    <div className="glass-container-static fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Category Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            BMI CATEGORY
          </span>
          <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: color, marginTop: '4px' }}>
            {category}
          </h3>
        </div>
        <div style={{
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--border-glass)',
          padding: '12px 18px',
          borderRadius: '12px',
          textAlign: 'right'
        }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)', display: 'block' }}>YOUR BMI</span>
          <span style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--text-white)' }}>{parsedBmi.toFixed(1)}</span>
        </div>
      </div>

      {/* Visual Needle Spectrum Slider */}
      <div style={{ position: 'relative', marginTop: '10px', marginBottom: '8px' }}>
        {/* Spectrum Bar */}
        <div style={{
          height: '10px',
          borderRadius: '99px',
          background: 'linear-gradient(to right, var(--color-blue) 0%, var(--color-blue) 30%, var(--color-emerald) 30%, var(--color-emerald) 60%, var(--color-amber) 60%, var(--color-amber) 80%, var(--color-rose) 80%, var(--color-rose) 100%)',
          width: '100%',
          position: 'relative'
        }} />
        
        {/* Needle Marker Indicator */}
        <div style={{
          position: 'absolute',
          left: `${indicatorPercent}%`,
          top: '-6px',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transition: 'left 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}>
          {/* Arrow */}
          <div style={{
            width: '0',
            height: '0',
            borderLeft: '7px solid transparent',
            borderRight: '7px solid transparent',
            borderBottom: `10px solid ${color}`,
            filter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.1))'
          }} />
          {/* Circular Pin */}
          <div style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: 'var(--text-white)',
            border: `2px solid ${color}`,
            marginTop: '2px',
            boxShadow: '0 0 8px rgba(255, 255, 255, 0.5)'
          }} />
        </div>

        {/* Labels below scale */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.75rem',
          fontWeight: '600',
          color: 'var(--text-muted)',
          marginTop: '16px',
          padding: '0 4px'
        }}>
          <span>Under (18.5)</span>
          <span>Normal (24.9)</span>
          <span>Over (29.9)</span>
          <span>Obese (30+)</span>
        </div>
      </div>

      {/* Wellness Suggestions Box */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.02)',
        border: `1px solid ${border}`,
        borderRadius: '12px',
        padding: '16px',
        marginTop: '8px'
      }}>
        <h4 style={{
          fontSize: '0.9rem',
          fontWeight: '700',
          color: 'var(--text-white)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '12px'
        }}>
          {parsedBmi >= 18.5 && parsedBmi <= 24.9 ? (
            <Sparkles size={16} color="var(--color-emerald)" />
          ) : (
            <Heart size={16} color={color} />
          )}
          {adviceTitle}
        </h4>
        <ul style={{
          paddingLeft: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
          lineHeight: '1.4',
          margin: 0
        }}>
          {advice.map((item, index) => (
            <li key={index} style={{ marginBottom: '2px' }}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BMIGauge;
