// src/pages/LearningPlanPage.jsx
import AppLayout    from '../components/layout/AppLayout';
import LearningPlan from '../components/learning/LearningPlan';

export default function LearningPlanPage() {
  return (
    <AppLayout title="Learning Plan" subtitle="Your personalized roadmap to close skill gaps">
      <LearningPlan />
    </AppLayout>
  );
}
