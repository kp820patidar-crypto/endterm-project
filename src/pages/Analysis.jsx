// src/pages/Analysis.jsx
import AppLayout     from '../components/layout/AppLayout';
import SkillGapChart from '../components/analysis/SkillGapChart';
import GapSummary    from '../components/analysis/GapSummary';

export default function Analysis() {
  return (
    <AppLayout title="Skill Gap Analysis" subtitle="Visualize where you stand vs. what the role requires">
      <div className="space-y-8">
        <SkillGapChart />
        <GapSummary />
      </div>
    </AppLayout>
  );
}
