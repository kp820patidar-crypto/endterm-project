// src/pages/Dashboard.jsx
import AppLayout        from '../components/layout/AppLayout';
import DashboardOverview from '../components/dashboard/DashboardOverview';

export default function Dashboard() {
  return (
    <AppLayout title="Dashboard" subtitle="Your career progress at a glance">
      <DashboardOverview />
    </AppLayout>
  );
}
