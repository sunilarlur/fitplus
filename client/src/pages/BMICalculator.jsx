import React, { useState, useEffect } from 'react';
import BMIGauge from '../components/BMIGauge';
import { Scale, Heart, Sparkles, RefreshCw, Flame, Clock, Dumbbell, Info } from 'lucide-react';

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

const BMICalculator = () => {
  const [activeTab, setActiveTab] = useState('bmi'); // 'bmi' or 'met'
  const [unitSystem, setUnitSystem] = useState('metric'); // 'metric' or 'imperial'
  
  // BMI Input States
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  
  // BMI Output States
  const [bmiValue, setBmiValue] = useState(null);
  const [bmiCategory, setBmiCategory] = useState('');
  const [error, setError] = useState('');

  // MET Calculator States
  const [metWeight, setMetWeight] = useState(() => {
    return localStorage.getItem('pulsefit_weight') || '70';
  });
  const [metType, setMetType] = useState('Cardio');
  const [metDuration, setMetDuration] = useState('30');
  const [calculatedMetCalories, setCalculatedMetCalories] = useState(null);

  // Load existing BMI calculation if present
  useEffect(() => {
    const savedBmi = localStorage.getItem('pulsefit_bmi');
    const savedCategory = localStorage.getItem('pulsefit_bmi_category');
    const savedWeight = localStorage.getItem('pulsefit_weight');
    const savedHeight = localStorage.getItem('pulsefit_height');
    const savedUnit = localStorage.getItem('pulsefit_unit');

    if (savedBmi && savedCategory) {
      setBmiValue(parseFloat(savedBmi));
      setBmiCategory(savedCategory);
    }
    if (savedWeight) {
      setWeight(savedWeight);
      setMetWeight(savedWeight);
    }
    if (savedHeight) setHeight(savedHeight);
    if (savedUnit) setUnitSystem(savedUnit);
  }, []);

  const calculateBMI = (e) => {
    e.preventDefault();
    setError('');

    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || w <= 0 || isNaN(h) || h <= 0) {
      setError('Please provide valid positive numbers for height and weight.');
      return;
    }

    let bmi = 0;
    if (unitSystem === 'metric') {
      const heightInMeters = h / 100;
      bmi = w / (heightInMeters * heightInMeters);
    } else {
      bmi = (703 * w) / (h * h);
    }

    if (bmi < 10 || bmi > 80) {
      setError('Calculated BMI is outside realistic ranges. Please check your inputs.');
      return;
    }

    let cat = '';
    if (bmi < 18.5) cat = 'Underweight';
    else if (bmi >= 18.5 && bmi <= 24.9) cat = 'Normal Weight';
    else if (bmi >= 25 && bmi <= 29.9) cat = 'Overweight';
    else cat = 'Obese';

    setBmiValue(bmi);
    setBmiCategory(cat);

    // Save to LocalStorage
    localStorage.setItem('pulsefit_bmi', bmi.toFixed(2));
    localStorage.setItem('pulsefit_bmi_category', cat);
    localStorage.setItem('pulsefit_weight', weight);
    localStorage.setItem('pulsefit_height', height);
    localStorage.setItem('pulsefit_unit', unitSystem);
  };

  const handleUnitToggle = (unit) => {
    setUnitSystem(unit);
    setWeight('');
    setHeight('');
    setBmiValue(null);
    setBmiCategory('');
  };

  const resetBMIForm = () => {
    setWeight('');
    setHeight('');
    setBmiValue(null);
    setBmiCategory('');
    setError('');
    localStorage.removeItem('pulsefit_bmi');
    localStorage.removeItem('pulsefit_bmi_category');
    localStorage.removeItem('pulsefit_weight');
    localStorage.removeItem('pulsefit_height');
    localStorage.removeItem('pulsefit_unit');
  };

  // Standalone MET Calculation
  const handleMetCalculate = (e) => {
    e.preventDefault();
    const w = parseFloat(metWeight);
    const d = parseFloat(metDuration);
    const met = MET_VALUES[metType] || 5.0;

    if (isNaN(w) || w <= 0 || isNaN(d) || d <= 0) {
      alert('Please enter positive values for weight and duration');
      return;
    }

    // Save weight to localstorage
    localStorage.setItem('pulsefit_weight', metWeight);

    // Formula: (MET * 3.5 * weight_kg / 200) * duration
    const calories = Math.round((met * 3.5 * w / 200) * d);
    setCalculatedMetCalories(calories);
  };

  return (
    <div className="container fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* Title & Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '24px'
      }}>
        <div>
          <h1 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '6px' }}>
            Fitness <span className="text-gradient-cyan">Tools</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
            Evaluate your physical indices and compute exercise calorie yields.
          </p>
        </div>

        {/* Tab Selection */}
        <div style={{
          display: 'flex',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-glass)',
          borderRadius: '10px',
          padding: '4px'
        }}>
          <button
            onClick={() => setActiveTab('bmi')}
            className={`btn btn-sm ${activeTab === 'bmi' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ 
              border: 'none', 
              boxShadow: activeTab === 'bmi' ? '0 2px 10px rgba(99,102,241,0.2)' : 'none'
            }}
          >
            <Scale size={14} />
            BMI Calculator
          </button>
          <button
            onClick={() => setActiveTab('met')}
            className={`btn btn-sm ${activeTab === 'met' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ 
              border: 'none',
              boxShadow: activeTab === 'met' ? '0 2px 10px rgba(99,102,241,0.2)' : 'none',
              marginLeft: '4px'
            }}
          >
            <Flame size={14} />
            MET Calorie Burn
          </button>
        </div>
      </div>

      {activeTab === 'bmi' ? (
        /* BMI Tab Layout */
        <div className="content-grid">
          {/* Parameters Input */}
          <div className="glass-container-static" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-white)' }}>BMI Parameters</h3>
              
              {/* Unit Toggles */}
              <div style={{
                display: 'flex',
                background: 'rgba(7, 10, 19, 0.6)',
                border: '1px solid var(--border-glass)',
                borderRadius: '8px',
                padding: '2px'
              }}>
                <button
                  onClick={() => handleUnitToggle('metric')}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    background: unitSystem === 'metric' ? 'var(--color-primary)' : 'transparent',
                    color: unitSystem === 'metric' ? 'var(--text-white)' : 'var(--text-secondary)'
                  }}
                >
                  Metric (cm/kg)
                </button>
                <button
                  onClick={() => handleUnitToggle('imperial')}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    background: unitSystem === 'imperial' ? 'var(--color-primary)' : 'transparent',
                    color: unitSystem === 'imperial' ? 'var(--text-white)' : 'var(--text-secondary)'
                  }}
                >
                  Imperial (in/lb)
                </button>
              </div>
            </div>

            <form onSubmit={calculateBMI}>
              {/* Height Input */}
              <div className="form-group">
                <label className="form-label" htmlFor="height">
                  Height ({unitSystem === 'metric' ? 'cm' : 'inches'})
                </label>
                <input
                  type="number"
                  step="any"
                  id="height"
                  placeholder={unitSystem === 'metric' ? 'e.g., 175' : 'e.g., 68'}
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              {/* Weight Input */}
              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label className="form-label" htmlFor="weight">
                  Weight ({unitSystem === 'metric' ? 'kg' : 'lbs'})
                </label>
                <input
                  type="number"
                  step="any"
                  id="weight"
                  placeholder={unitSystem === 'metric' ? 'e.g., 70' : 'e.g., 154'}
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              {error && (
                <div style={{
                  color: 'var(--color-rose)',
                  fontSize: '0.82rem',
                  fontWeight: '600',
                  background: 'rgba(244, 63, 94, 0.05)',
                  border: '1px solid rgba(244, 63, 94, 0.15)',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  marginBottom: '20px'
                }}>
                  {error}
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: '2' }}>
                  <Scale size={18} />
                  Calculate BMI
                </button>
                {(weight || height || bmiValue) && (
                  <button type="button" onClick={resetBMIForm} className="btn btn-secondary" style={{ flex: '1' }}>
                    <RefreshCw size={16} />
                    Reset
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Visual Gauge Output */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <BMIGauge bmi={bmiValue} />
          </div>
        </div>
      ) : (
        /* MET Calorie Calculator Tab Layout */
        <div className="content-grid">
          {/* MET Inputs */}
          <div className="glass-container-static" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-white)', marginBottom: '24px' }}>
              MET Calorie Calculator
            </h3>
            
            <form onSubmit={handleMetCalculate}>
              {/* Workout Type */}
              <div className="form-group">
                <label className="form-label" htmlFor="metType">Workout Type</label>
                <select
                  id="metType"
                  value={metType}
                  onChange={(e) => setMetType(e.target.value)}
                  className="form-input"
                  style={{ background: 'rgba(7, 10, 19, 0.8)', cursor: 'pointer' }}
                >
                  {Object.keys(MET_VALUES).map((type) => (
                    <option key={type} value={type} style={{ background: '#0b0f19' }}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Weight (kg) */}
              <div className="form-group">
                <label className="form-label" htmlFor="metWeight">User Weight (kg)</label>
                <input
                  type="number"
                  id="metWeight"
                  value={metWeight}
                  onChange={(e) => setMetWeight(e.target.value)}
                  className="form-input"
                  placeholder="70"
                  required
                />
              </div>

              {/* Duration */}
              <div className="form-group" style={{ marginBottom: '28px' }}>
                <label className="form-label" htmlFor="metDuration" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={12} color="var(--color-cyan)" /> Duration (minutes)
                </label>
                <input
                  type="number"
                  id="metDuration"
                  value={metDuration}
                  onChange={(e) => setMetDuration(e.target.value)}
                  className="form-input"
                  placeholder="30"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Flame size={18} />
                Calculate Calories Burned
              </button>
            </form>
          </div>

          {/* MET Outputs & Info Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Calculation Result */}
            <div className="glass-container-static" style={{ 
              padding: '24px', 
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(6,182,212,0.03) 0%, rgba(99,102,241,0.03) 100%)',
              border: '1px solid rgba(6, 182, 212, 0.15)'
            }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                ESTIMATED ENERGY EXPENDITURE
              </span>
              
              {calculatedMetCalories !== null ? (
                <div style={{ marginTop: '16px', animation: 'fadeIn 0.3s ease-out' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--color-cyan)', textShadow: '0 0 20px rgba(6,182,212,0.2)' }}>
                      {calculatedMetCalories}
                    </span>
                    <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-secondary)' }}>kcal</span>
                  </div>
                  
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-glass)',
                    padding: '12px',
                    borderRadius: '8px',
                    marginTop: '16px',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.4'
                  }}>
                    An active session of <strong>{metType}</strong> at <strong>{metDuration} minutes</strong> for a <strong>{metWeight} kg</strong> user works at a Metabolic Equivalent (MET) rating of <strong>{MET_VALUES[metType]}</strong>.
                  </div>
                </div>
              ) : (
                <div style={{ padding: '30px 0', color: 'var(--text-muted)' }}>
                  <Flame size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  <p style={{ fontSize: '0.85rem' }}>Input values and click calculate to estimate active calorie burn rate.</p>
                </div>
              )}
            </div>

            {/* MET Info Index Spectrum */}
            <div className="glass-container-static" style={{ padding: '24px' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-white)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Info size={16} color="var(--color-primary)" />
                Understanding MET Ratings
              </h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '16px' }}>
                Metabolic Equivalent of Task (MET) is the ratio of active metabolic rate relative to resting energy expenditure (~1.0 MET). A task with a MET of 8.0 burns 8 times more energy than sitting at rest.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {Object.entries(MET_VALUES).slice(0, 5).map(([type, val]) => (
                  <div key={type} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 12px',
                    background: 'rgba(255,255,255,0.01)',
                    border: '1px solid var(--border-glass)',
                    borderRadius: '6px',
                    fontSize: '0.78rem'
                  }}>
                    <span style={{ fontWeight: '600' }}>{type}</span>
                    <span style={{ color: 'var(--color-cyan)', fontWeight: '700' }}>{val} METs</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default BMICalculator;
