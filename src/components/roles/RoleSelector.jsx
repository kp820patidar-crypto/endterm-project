// src/components/roles/RoleSelector.jsx
import { useState }       from 'react';
import { useNavigate }    from 'react-router-dom';
import { useRoles }       from '../../hooks/useRoles';
import { useUserProfile } from '../../contexts/UserProfileContext';
import RoleCard           from './RoleCard';
import Button             from '../ui/Button';
import Spinner            from '../ui/Spinner';
import toast              from 'react-hot-toast';

export default function RoleSelector() {
  const { roles, loading, error } = useRoles();
  const { activeRole, selectRole, profileLoading } = useUserProfile();
  const [selected, setSelected]   = useState(activeRole?.roleId || null);
  const [saving,   setSaving]     = useState(false);
  const navigate                  = useNavigate();

  const handleSelect = (role) => setSelected(role.roleId);

  const handleConfirm = async () => {
    const role = roles.find((r) => r.roleId === selected);
    if (!role) return;
    setSaving(true);
    try {
      await selectRole(role.roleId, role);
      toast.success(`Role set to "${role.title}" 🎯`);
      navigate('/assessment');
    } catch {
      toast.error('Failed to save role. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || profileLoading) return (
    <div className="flex items-center justify-center py-20"><Spinner size="lg" /></div>
  );

  if (error) return (
    <div className="text-center py-20 text-rose-400">Failed to load roles. Using local data.</div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white text-2xl font-bold mb-1">Choose Your Target Role</h2>
        <p className="text-slate-400">Select the career path you want to pursue. You can change this anytime.</p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 stagger-children">
        {roles.map((role) => (
          <RoleCard
            key={role.roleId}
            role={role}
            isSelected={selected === role.roleId}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {selected && (
        <div className="flex justify-end pt-4 animate-fade-in">
          <Button variant="primary" size="lg" onClick={handleConfirm} loading={saving}>
            Continue to Assessment →
          </Button>
        </div>
      )}
    </div>
  );
}
