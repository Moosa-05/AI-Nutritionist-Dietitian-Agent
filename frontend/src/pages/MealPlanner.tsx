import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { UserProfile } from '../types';
import { generateMealPlan } from '../api/client';
import { downloadPDF } from '../utils/exportUtils';
import Logo from '../components/Logo';

interface Props {
  profile: UserProfile;
}

export default function MealPlanner({ profile }: Props) {
  const [goal, setGoal] = useState('Weight loss');
  const [plan, setPlan] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateMealPlan(profile, goal);
      setPlan(result.plan || JSON.stringify(result, null, 2));
    } catch {
      setPlan('Unable to generate meal plan at this time.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-card animate-fade-in">
      <div style={{ paddingBottom: '16px' }}>
        <h2 className="section-title">Meal Plan Generator</h2>
        <p className="paragraph-muted">Generate a personalized weekly meal plan based on your dietary preferences and health goals.</p>
      </div>

      <div className="grid grid-2 section-offset">
        <label className="label">
          Primary Goal
          <select className="select" value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option>Weight loss</option>
            <option>Weight gain</option>
            <option>Maintenance</option>
            <option>Heart health</option>
            <option>Manage diabetes</option>
            <option>Manage hypertension</option>
          </select>
        </label>
        <div className="label">
          Your Dietary Profile
          <div className="wrap-row compact-gap">
            {profile.preferences.map((item) => (<span key={item} className="chip">{item}</span>))}
            {profile.allergies.map((item) => (<span key={item} className="chip chip--alert">No {item}</span>))}
            {profile.preferences.length === 0 && profile.allergies.length === 0 && <span className="paragraph-muted">No restrictions</span>}
          </div>
        </div>
      </div>

      <div className="wrap-row section-offset" style={{ gridColumn: '1 / -1' }}>
        <button className="button" type="button" onClick={handleGenerate} disabled={loading}>
          {loading ? 'Generating Plan...' : 'Generate Meal Plan'}
        </button>
      </div>

      {plan && (
        <div className="animate-slide-up section-offset">
          <div id="meal-plan-report-node" className="page-card" style={{ border: '2px solid #f0ede8' }}>
             <div className="report-header" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <Logo className="brand__logo" />
              <div>
                <h3 className="brand__title">Clinical Organic</h3>
                <p className="brand__subtitle">Personalized Meal Plan</p>
                <p className="paragraph-muted" style={{ fontSize: '0.8rem', marginTop: '4px' }}>
                  Target: {goal} | Patient: {profile.name}
                </p>
              </div>
            </div>
            
            <div className="markdown-body">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {plan}
              </ReactMarkdown>
            </div>
          </div>
          
          <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              className="button button-pdf-export" 
              onClick={() => downloadPDF('meal-plan-report-node')}
              data-html2canvas-ignore="true"
            >
              📄 Download Meal Plan PDF
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
