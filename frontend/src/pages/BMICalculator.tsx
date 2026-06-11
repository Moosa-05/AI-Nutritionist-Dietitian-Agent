import { FormEvent, useState } from 'react';
import { calculateBMI } from '../api/client';
import { BMICalculation } from '../types';
import { downloadPDF } from '../utils/exportUtils';
import Logo from '../components/Logo';

export default function BMICalculator() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [result, setResult] = useState<BMICalculation | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      const data = await calculateBMI(height, weight);
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const getMarkerPosition = (bmi: number) => {
    // Visual BMI scale between 10 and 45
    const min = 10;
    const max = 45;
    const percentage = ((Math.max(min, Math.min(bmi, max)) - min) / (max - min)) * 100;
    return `${percentage}%`;
  };

  const getCategoryColor = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('underweight')) return '#6FA8DC';
    if (lower.includes('normal')) return '#93C47D';
    if (lower.includes('overweight')) return '#F6B26B';
    return '#E06666'; // Obese
  };

  return (
    <section className="page-card animate-fade-in">
      <div style={{ paddingBottom: '16px' }}>
        <h2 className="section-title">BMI Calculator</h2>
        <p className="paragraph-muted">Calculate your Body Mass Index and understand your health status.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-2 section-offset">
        <label className="label">
          Height (cm)
          <input 
            type="number" 
            className="input" 
            value={height} 
            onChange={(e) => setHeight(Number(e.target.value))} 
            required
            min="50"
            max="300"
          />
        </label>
        <label className="label">
          Weight (kg)
          <input 
            type="number" 
            className="input" 
            value={weight} 
            onChange={(e) => setWeight(Number(e.target.value))} 
            required
            min="20"
            max="500"
          />
        </label>
        <div className="wrap-row" style={{ gridColumn: '1 / -1' }}>
          <button className="button" type="submit" disabled={loading}>
            {loading ? 'Calculating...' : 'Calculate BMI'}
          </button>
        </div>
      </form>

      {result && (
        <div className="bmi-result-wrapper animate-slide-up section-offset" id="bmi-report-node">
          <div className="bmi-report-card page-card" style={{ position: 'relative', border: '2px solid #f0ede8' }}>
            <div className="report-header" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <Logo className="brand__logo" />
              <div>
                <h3 className="brand__title">Clinical Organic</h3>
                <p className="brand__subtitle">BMI Assessment Report</p>
                <p className="paragraph-muted" style={{ fontSize: '0.8rem', marginTop: '4px' }}>
                  Date: {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="grid grid-2" style={{ gap: '16px', marginBottom: '32px' }}>
              <div className="small-card">
                <strong>Height</strong>
                <p style={{ margin: '4px 0 0', fontSize: '1.2rem' }}>{height} cm</p>
              </div>
              <div className="small-card">
                <strong>Weight</strong>
                <p style={{ margin: '4px 0 0', fontSize: '1.2rem' }}>{weight} kg</p>
              </div>
              <div className="small-card" style={{ background: getCategoryColor(result.category), color: 'white' }}>
                <strong style={{ color: 'rgba(255,255,255,0.9)' }}>Calculated BMI</strong>
                <p style={{ margin: '4px 0 0', fontSize: '1.6rem', fontWeight: 700 }}>{result.bmi.toFixed(1)}</p>
              </div>
              <div className="small-card">
                <strong>Health Status</strong>
                <p style={{ margin: '4px 0 0', fontSize: '1.4rem', fontWeight: 600, color: getCategoryColor(result.category) }}>
                  {result.category}
                </p>
              </div>
            </div>

            <div className="bmi-visualization section-block">
              <h4 style={{ marginBottom: '16px', margin: 0 }}>BMI Scale</h4>
              <div className="bmi-scale-container">
                <div className="bmi-scale-segments">
                  <div className="bmi-segment" style={{ flex: 8.5, background: '#6FA8DC' }} title="Underweight (< 18.5)"></div>
                  <div className="bmi-segment" style={{ flex: 6.5, background: '#93C47D' }} title="Normal (18.5 - 24.9)"></div>
                  <div className="bmi-segment" style={{ flex: 5.0, background: '#F6B26B' }} title="Overweight (25.0 - 29.9)"></div>
                  <div className="bmi-segment" style={{ flex: 15.0, background: '#E06666' }} title="Obese (≥ 30)"></div>
                </div>
                <div 
                  className="bmi-marker" 
                  style={{ left: getMarkerPosition(result.bmi), backgroundColor: getCategoryColor(result.category) }}
                >
                  <div className="bmi-marker-label">{result.bmi.toFixed(1)}</div>
                </div>
              </div>
              <div className="bmi-scale-labels" style={{ display: 'flex', position: 'relative', marginTop: '12px', fontSize: '0.8rem', color: '#606758', height: '20px' }}>
                <span style={{ position: 'absolute', left: '0%' }}>10</span>
                <span style={{ position: 'absolute', left: '24.2%', transform: 'translateX(-50%)' }}>18.5</span>
                <span style={{ position: 'absolute', left: '42.8%', transform: 'translateX(-50%)' }}>25</span>
                <span style={{ position: 'absolute', left: '57.1%', transform: 'translateX(-50%)' }}>30</span>
                <span style={{ position: 'absolute', right: '0%' }}>45</span>
              </div>
            </div>

            <div className="bmi-insights section-block" style={{ marginTop: '24px', padding: '16px', background: '#fcfbf7', borderRadius: '16px', border: '1px solid #dde2d8' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#2D4B41' }}>Health Insights</h4>
              <p style={{ margin: 0, lineHeight: 1.5 }}>{result.recommendation}</p>
            </div>
          </div>
          
          <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              className="button button-pdf-export" 
              onClick={() => downloadPDF('bmi-report-node')}
              data-html2canvas-ignore="true"
            >
              📄 Download BMI Report
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
