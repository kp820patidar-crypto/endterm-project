// src/components/learning/LearningPlan.jsx
import { useState }       from 'react';
import { useNavigate }    from 'react-router-dom';
import { useUserProfile } from '../../contexts/UserProfileContext';
import LearningPlanCard   from './LearningPlanCard';
import Button             from '../ui/Button';
import toast              from 'react-hot-toast';

const FILTERS = ['All', 'critical', 'high', 'medium', 'low'];

export default function LearningPlan() {
  const { learningPlan, deletePlan } = useUserProfile();
  const [filter,   setFilter]    = useState('All');
  const [deleting, setDeleting]  = useState(false);
  const navigate                 = useNavigate();

  const filtered = filter === 'All'
    ? learningPlan
    : learningPlan.filter((item) => item.priority === filter);

  const handleDelete = async () => {
    if (!confirm('Delete your learning plan? You can regenerate it from the assessment.')) return;
    setDeleting(true);
    try {
      await deletePlan();
      toast.success('Learning plan deleted.');
      navigate('/assessment');
    } catch {
      toast.error('Failed to delete plan.');
    } finally {
      setDeleting(false);
    }
  };

  if (!learningPlan.length) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="text-6xl mb-4">📚</div>
        <h3 className="text-white text-xl font-bold mb-2">No Learning Plan Yet</h3>
        <p className="text-slate-400 mb-6">Complete your skill assessment to generate a personalized plan.</p>
        <Button variant="primary" onClick={() => navigate('/assessment')}>Take Assessment</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-slate-400 text-sm">{learningPlan.length} skills to develop · Sorted by priority</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {FILTERS.map((f) => (
            <button key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all capitalize ${
                filter === f
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                  : 'text-slate-400 border border-white/5 hover:border-white/15 hover:text-white'
              }`}>
              {f}
            </button>
          ))}
          <Button variant="danger" size="sm" loading={deleting} onClick={handleDelete}>
            🗑 Delete Plan
          </Button>
        </div>
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {filtered.length ? (
          filtered.map((item) => <LearningPlanCard key={item.skillName} item={item} />)
        ) : (
          <div className="text-center py-12 text-slate-400">No skills match this filter.</div>
        )}
      </div>
    </div>
  );
}
