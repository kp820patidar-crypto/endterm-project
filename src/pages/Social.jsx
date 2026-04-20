// src/pages/Social.jsx
import { useState, useEffect } from 'react';
import { useAuth }             from '../contexts/AuthContext';
import { useUserProfile }      from '../contexts/UserProfileContext';
import AppLayout               from '../components/layout/AppLayout';
import GroupCard               from '../components/social/GroupCard';
import ChallengeModal          from '../components/social/ChallengeModal';
import Button                  from '../components/ui/Button';
import Modal                   from '../components/ui/Modal';
import Spinner                 from '../components/ui/Spinner';
import { fetchGroups, createGroup, joinGroup } from '../services/socialService';
import toast                   from 'react-hot-toast';

export default function Social() {
  const { user }         = useAuth();
  const { gaps }         = useUserProfile();

  const [groups,  setGroups]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(null); // groupId being joined
  const [creating, setCreating] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showChallenge, setShowChallenge] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: '', description: '' });

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    setLoading(true);
    try { setGroups(await fetchGroups()); }
    catch { toast.error('Failed to load groups.'); }
    finally { setLoading(false); }
  };

  const handleJoin = async (groupId) => {
    setJoining(groupId);
    try {
      await joinGroup(groupId, user.uid, user.displayName || 'Anonymous');
      toast.success('Joined group! 🎉');
      await loadGroups();
    } catch { toast.error('Failed to join group.'); }
    finally { setJoining(null); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newGroup.name.trim()) { toast.error('Group name is required.'); return; }
    setCreating(true);
    try {
      await createGroup(user.uid, user.displayName || 'Anonymous', newGroup.name.trim(), newGroup.description.trim());
      toast.success('Group created! 🚀');
      setShowCreate(false);
      setNewGroup({ name: '', description: '' });
      await loadGroups();
    } catch { toast.error('Failed to create group.'); }
    finally { setCreating(false); }
  };

  const myGroupIds = groups.filter((g) => g.members?.includes(user?.uid)).map((g) => g.groupId);

  return (
    <AppLayout title="Community" subtitle="Join groups and challenge friends for accountability">
      <div className="space-y-8">
        {/* Action bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-slate-400 text-sm">{groups.length} public groups · Connect, compete, and grow together</p>
          <div className="flex gap-3">
            {gaps.length > 0 && (
              <Button variant="secondary" size="sm" onClick={() => setShowChallenge(true)}>
                ⚔️ Challenge Friend
              </Button>
            )}
            <Button variant="primary" size="sm" onClick={() => setShowCreate(true)}>
              + Create Group
            </Button>
          </div>
        </div>

        {/* Groups grid */}
        {loading ? (
          <div className="flex justify-center py-16"><Spinner size="lg" /></div>
        ) : groups.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-white text-xl font-bold mb-2">No Groups Yet</h3>
            <p className="text-slate-400 mb-6">Be the first to create a community group!</p>
            <Button variant="primary" onClick={() => setShowCreate(true)}>Create First Group</Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 stagger-children">
            {groups.map((group) => (
              <GroupCard
                key={group.groupId}
                group={group}
                isMember={myGroupIds.includes(group.groupId)}
                onJoin={handleJoin}
                joining={joining === group.groupId}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create Group Modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="👥 Create a Group">
        <form onSubmit={handleCreate} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Group Name</label>
            <input id="group-name" value={newGroup.name}
              onChange={(e) => setNewGroup((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Frontend Learners 2026"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
            <textarea id="group-desc" rows={3} value={newGroup.description}
              onChange={(e) => setNewGroup((p) => ({ ...p, description: e.target.value }))}
              placeholder="What's this group about?"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setShowCreate(false)} className="flex-1">Cancel</Button>
            <Button variant="primary" type="submit" loading={creating} className="flex-1">Create Group</Button>
          </div>
        </form>
      </Modal>

      {/* Challenge Modal */}
      <ChallengeModal
        isOpen={showChallenge}
        onClose={() => setShowChallenge(false)}
        skills={gaps.map((g) => ({ name: g.name }))}
      />
    </AppLayout>
  );
}
