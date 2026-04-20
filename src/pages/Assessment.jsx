// src/pages/Assessment.jsx
import AppLayout      from '../components/layout/AppLayout';
import AssessmentForm from '../components/assessment/AssessmentForm';

export default function Assessment() {
  return (
    <AppLayout title="Skill Assessment" subtitle="Rate your current skill level for each required competency">
      <AssessmentForm />
    </AppLayout>
  );
}
