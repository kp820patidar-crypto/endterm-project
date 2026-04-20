// src/pages/Landing.jsx
import { useNavigate } from 'react-router-dom';
import Button          from '../components/ui/Button';

const FEATURES = [
  { icon: '🎯', title: 'Choose Your Role',     desc: 'Pick from 6 career paths with curated skill requirements built by industry experts.' },
  { icon: '📝', title: 'Self-Assess Skills',   desc: 'Rate yourself on each required skill. Honest, quick, and surprisingly insightful.' },
  { icon: '📊', title: 'Visual Gap Analysis',  desc: 'See your skill gaps on radar and bar charts. Know exactly what to focus on.' },
  { icon: '📚', title: 'Personalized Plan',    desc: 'Get a prioritized learning plan with curated articles, courses, and projects.' },
  { icon: '🚀', title: 'Track Progress',       desc: 'Move skills from "Not Started" → "Learning" → "Completed" in a Kanban board.' },
  { icon: '👥', title: 'Community Groups',     desc: 'Join public groups and challenge friends for social accountability.' },
];

const ROLES = [
  { icon: '🖥️', title: 'Frontend Developer',  color: 'from-blue-500 to-indigo-600' },
  { icon: '⚙️', title: 'Backend Developer',   color: 'from-emerald-500 to-teal-600' },
  { icon: '📊', title: 'Data Analyst',         color: 'from-amber-500 to-orange-600' },
  { icon: '🚀', title: 'Product Manager',      color: 'from-rose-500 to-pink-600' },
  { icon: '🎨', title: 'UX Designer',          color: 'from-violet-500 to-purple-600' },
  { icon: '🔧', title: 'DevOps Engineer',      color: 'from-cyan-500 to-sky-600' },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen" style={{ background: '#0f0f1a' }}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 lg:px-12"
           style={{ background: 'rgba(15,15,26,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">🎯</div>
          <span className="text-white font-bold text-lg">CareerMentor</span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Sign In</Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/signup')}>Get Started Free</Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16 text-center overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl animate-float"
             style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl animate-float"
             style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', animationDelay: '2s' }} />

        <div className="relative max-w-4xl mx-auto animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-indigo-300 mb-6"
                style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}>
            🎓 Built for students & early-career professionals
          </span>
          <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight mb-6">
            Turn Career Goals<br />
            Into <span className="gradient-text">Actionable Steps</span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            CareerMentor analyzes your skill gaps for your dream job and gives you a
            personalized, trackable learning plan — so you always know what to learn next.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="xl" onClick={() => navigate('/signup')}
                    className="glow-primary animate-pulse-glow">
              Start Your Journey — Free →
            </Button>
            <Button variant="secondary" size="xl" onClick={() => navigate('/login')}>
              Sign In
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-14 text-center">
            {[['6', 'Career Paths'], ['40+', 'Required Skills'], ['100%', 'Free to Use']].map(([val, lbl]) => (
              <div key={lbl}>
                <div className="text-3xl font-black gradient-text">{val}</div>
                <div className="text-slate-500 text-sm">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles section */}
      <section className="px-6 py-20 lg:px-12 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-3">6 Career Paths. Infinite Potential.</h2>
          <p className="text-slate-400 text-lg">Each role comes with curated skill requirements and learning resources.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
          {ROLES.map((r) => (
            <div key={r.title}
                 className="glass rounded-2xl p-6 hover:-translate-y-1 hover:border-white/20 transition-all duration-200 cursor-pointer"
                 onClick={() => navigate('/signup')}>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                {r.icon}
              </div>
              <h3 className="text-white font-bold text-lg">{r.title}</h3>
              <p className="text-slate-400 text-sm mt-1">→ Start assessment</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 lg:px-12 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-3">Everything You Need to Level Up</h2>
          <p className="text-slate-400 text-lg">From gap analysis to community accountability — we've got you covered.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {FEATURES.map(({ icon, title, desc }) => (
            <div key={title} className="glass rounded-2xl p-6 hover:-translate-y-1 hover:border-indigo-500/20 transition-all duration-200"
                 style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4"
                   style={{ background: 'rgba(99,102,241,0.15)' }}>{icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center">
        <div className="max-w-2xl mx-auto glass-strong rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20"
               style={{ background: 'radial-gradient(ellipse at center, #6366f1, transparent 70%)' }} />
          <div className="relative">
            <h2 className="text-4xl font-black text-white mb-4">Ready to Close Your Skill Gaps?</h2>
            <p className="text-slate-400 mb-8">Join thousands of learners who turned ambition into a structured career plan.</p>
            <Button variant="primary" size="xl" onClick={() => navigate('/signup')} className="glow-primary">
              Get Started — It's Free 🚀
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8 text-center text-slate-600 text-sm">
        <p>© 2026 CareerMentor · Built with ❤️ for the next generation of tech professionals</p>
      </footer>
    </div>
  );
}
