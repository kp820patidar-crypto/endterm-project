// src/pages/Progress.jsx
import AppLayout       from '../components/layout/AppLayout';
import ProgressTracker from '../components/progress/ProgressTracker';

export default function Progress() {
  return (
    <AppLayout title="My Progress" subtitle="Track your skill development journey">
      <ProgressTracker />
    </AppLayout>
  );
}
