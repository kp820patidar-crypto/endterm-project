// src/components/social/ChallengeModal.jsx
import { useState } from 'react';
import Modal        from '../ui/Modal';
import Button       from '../ui/Button';
import toast        from 'react-hot-toast';

export default function ChallengeModal({ isOpen, onClose, skills = [] }) {
  const [form, setForm]     = useState({ friendEmail: '', skillName: skills[0]?.name || '', deadline: '' });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSend = async (e) => {
    e.preventDefault();
    if (!form.friendEmail || !form.skillName || !form.deadline) {
      toast.error('Please fill all fields.'); return;
    }
    setSending(true);
    // Simulate sending – in production you'd write to a Firestore 'challenges' collection
    await new Promise((r) => setTimeout(r, 1200));
    toast.success(`Challenge sent to ${form.friendEmail}! 🎯`);
    setSending(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="⚔️ Challenge a Friend" size="md">
      <form onSubmit={handleSend} className="space-y-5">
        <p className="text-slate-400 text-sm">
          Dare a friend to reach the same skill level as you in a chosen area!
        </p>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Friend's Email</label>
          <input id="challenge-email" name="friendEmail" type="email" value={form.friendEmail} onChange={handleChange}
            placeholder="friend@example.com"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Skill to Challenge</label>
          <select id="challenge-skill" name="skillName" value={form.skillName} onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
            {skills.map((s) => <option key={s.name} value={s.name} style={{ background: '#1a1a2e' }}>{s.name}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Deadline</label>
          <input id="challenge-deadline" name="deadline" type="date" value={form.deadline} onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="secondary" type="button" onClick={onClose} className="flex-1">Cancel</Button>
          <Button variant="primary"   type="submit" loading={sending} className="flex-1">Send Challenge ⚔️</Button>
        </div>
      </form>
    </Modal>
  );
}
