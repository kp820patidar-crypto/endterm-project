// src/pages/Login.jsx
import { useEffect }   from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth }     from '../contexts/AuthContext';
import LoginForm       from '../components/auth/LoginForm';

export default function Login() {
  const { user }  = useAuth();
  const navigate  = useNavigate();

  useEffect(() => { if (user) navigate('/dashboard', { replace: true }); }, [user, navigate]);

  return <AuthShell title="Welcome Back" subtitle="Sign in to continue your learning journey" form={<LoginForm />} />;
}

// src/pages/Signup.jsx (exported below for simplicity, normally separate file)
import SignupForm from '../components/auth/SignupForm';
export function Signup() {
  const { user }  = useAuth();
  const navigate  = useNavigate();
  useEffect(() => { if (user) navigate('/dashboard', { replace: true }); }, [user, navigate]);
  return <AuthShell title="Create Account" subtitle="Start your personalized career journey today" form={<SignupForm />} />;
}

function AuthShell({ title, subtitle, form }) {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12"
         style={{ background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)' }}>
      {/* Background blobs */}
      <div className="fixed top-1/3 left-1/4 w-72 h-72 rounded-full opacity-15 blur-3xl pointer-events-none"
           style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
      <div className="fixed bottom-1/3 right-1/4 w-60 h-60 rounded-full opacity-10 blur-3xl pointer-events-none"
           style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />

      <div className="relative w-full max-w-md animate-fade-in-up">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 rounded-2xl gradient-primary flex items-center justify-center text-xl shadow-lg glow-primary">
            🎯
          </div>
          <span className="text-white font-bold text-xl">CareerMentor</span>
        </div>

        {/* Card */}
        <div className="glass-strong rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-white text-2xl font-bold">{title}</h1>
            <p className="text-slate-400 text-sm mt-1">{subtitle}</p>
          </div>
          {form}
        </div>
      </div>
    </div>
  );
}
