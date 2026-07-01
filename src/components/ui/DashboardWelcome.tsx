import { Sparkles } from 'lucide-react';
import { useAuth, getRoleLabel } from '../../context/AuthContext';

interface DashboardWelcomeProps {
  subtitle?: string;
}

export default function DashboardWelcome({ subtitle }: DashboardWelcomeProps) {
  const { user } = useAuth();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="welcome-banner mb-6 sm:mb-8 animate-fade-in-up">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.15)_0,_transparent_55%)]" />
      <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -left-4 bottom-0 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl" />
      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 ring-1 ring-white/25 text-[10px] font-bold uppercase tracking-widest text-red-100 mb-3">
            <Sparkles className="w-3 h-3 text-amber-300" />
            {user ? getRoleLabel(user.role) : 'Dashboard'}
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
            {greeting}, {user?.name?.split(' ')[0] ?? 'there'}!
          </h2>
          <p className="text-sm text-red-100/80 mt-1.5 max-w-xl">
            {subtitle ?? 'Here\'s what\'s happening across your enrollment workspace today.'}
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-widest text-red-200/70">Today</p>
            <p className="text-sm font-bold text-white">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur ring-2 ring-white/25 flex items-center justify-center text-lg font-black text-white shadow-lg">
            {user?.name?.charAt(0) ?? '?'}
          </div>
        </div>
      </div>
    </div>
  );
}
