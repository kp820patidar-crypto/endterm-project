// src/pages/RoleSelection.jsx
import AppLayout   from '../components/layout/AppLayout';
import RoleSelector from '../components/roles/RoleSelector';

export default function RoleSelection() {
  return (
    <AppLayout title="Choose Your Role" subtitle="Select the career path you want to pursue">
      <RoleSelector />
    </AppLayout>
  );
}
