import React, { useState, useEffect } from 'react';
import BMIGauge from '../components/BMIGauge';
import { Scale, Heart, Sparkles, RefreshCw } from 'lucide-react';

const BMICalculator = () => {
  const [unitSystem, setUnitSystem] = useState('metric'); // 'metric' or 'imperial'
  
  // Input Values
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  
  // Output Values
  const [bmiValue, setBmiValue] = useState(null);
  const [bmiCategory, setBmiCategory] = useState('');
  const [error, setError] = useState('');

  // Load existing BMI calculation if present
  useEffect(() => {
    const savedBmi = localStorage.getItem('fitplus_bmi');
    const savedCategory = localStorage.getItem('fitplus_bmi_category');
    const savedWeight = localStorage.getItem('fitplus_weight');
    const savedHeight = localStorage.getItem('fitplus_height');
    const savedUnit = localStorage.getItem('fitplus_unit');

    if (savedBmi && savedCategory) {
      setBmiValue(parseFloat(savedBmi));
      setBmiCategory(savedCategory);
    }
    if (savedWeight) setWeight(savedWeight);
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
      // Metric formula: Weight (kg) / [Height (m)]^2
      const heightInMeters = h / 100;
      bmi = w / (heightInMeters * heightInMeters);
    } else {
      // Imperial formula: 703 * Weight (lbs) / [Height (in)]^2
      bmi = (703 * w) / (h * h);
    }

    if (bmi < 10 || bmi > 80) {
      setError('Calculated BMI is outside realistic ranges. Please check your inputs.');
      return;
    }

    // Determine category
    let cat = '';
    if (bmi < 18.5) cat = 'Underweight';
    else if (bmi >= 18.5 && bmi <= 24.9) cat = 'Normal Weight';
    else if (bmi >= 25 && bmi <= 29.9) cat = 'Overweight';
    else cat = 'Obese';

    setBmiValue(bmi);
    setBmiCategory(cat);

    // Save to LocalStorage
    localStorage.setItem('fitplus_bmi', bmi.toFixed(2));
    localStorage.setItem('fitplus_bmi_category', cat);
    localStorage.setItem('fitplus_weight', weight);
    localStorage.setItem('fitplus_height', height);
    localStorage.setItem('fitplus_unit', unitSystem);
  };

  const handleUnitToggle = (unit) => {
    setUnitSystem(unit);
    // Clear outputs and inputs to avoid cross-unit confusion
    setWeight('');
    setHeight('');
    setBmiValue(null);
    setBmiCategory('');
  };

  const resetForm = () => {
    setWeight('');
    setHeight('');
    setBmiValue(null);
    setBmiCategory('');
    setError('');
    localStorage.removeItem('fitplus_bmi');
    localStorage.removeItem('fitplus_bmi_category');
    localStorage.removeItem('fitplus_weight');
    localStorage.removeItem('fitplus_height');
    localStorage.removeItem('fitplus_unit');
  };

  return (
    <div className="container fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* Title */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: '800', marginBottom: '6px' }}>
          BMI <span className="text-gradient">Calculator</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontWeight: '500' }}>
          Compute your Body Mass Index score to map tailored wellness targets.
        </p>
      </div>

      <div className="content-grid">
        
        {/* Left Side: Inputs */}
        <div className="glass-container-static" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-white)' }}>Parameters</h3>
            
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
                <button type="button" onClick={resetForm} className="btn btn-secondary" style={{ flex: '1' }}>
                  <RefreshCw size={16} />
                  Reset
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Side: Visual Gauge Output */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <BMIGauge bmi={bmiValue} />
        </div>

      </div>
    </div>
  );
};

export default BMICalculator;
