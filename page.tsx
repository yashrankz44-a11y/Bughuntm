'use client';

import React, { useState } from 'react';
import {
  Bug, Trophy, Star, Shield, Zap, Mail, CheckCircle, XCircle,
  Camera, Video, LogOut, Lock, Award, TrendingUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { User, BugReport, LeaderboardEntry } from '@/lib/types';

// --- Mock Data ---
const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: 'Sarah J.', points: 1240, bugs: 45 },
  { rank: 2, name: 'Mike T.', points: 980, bugs: 32 },
  { rank: 3, name: 'Alex R.', points: 850, bugs: 28 },
  { rank: 4, name: 'Emma W.', points: 720, bugs: 24 },
  { rank: 5, name: 'Chris P.', points: 690, bugs: 21 },
];

const BADGES = [
  { id: 'first_bug', name: 'First Bug', icon: <Bug className="w-4 h-4" />, color: 'bg-blue-100 text-blue-600' },
  { id: '10_bugs', name: '10 Approved Bugs', icon: <CheckCircle className="w-4 h-4" />, color: 'bg-green-100 text-green-600' },
  { id: '50_bugs', name: '50 Approved Bugs', icon: <Trophy className="w-4 h-4" />, color: 'bg-yellow-100 text-yellow-600' },
  { id: 'critical_hunter', name: 'Critical Hunter', icon: <Zap className="w-4 h-4" />, color: 'bg-red-100 text-red-600' },
  { id: 'beta_tester', name: 'Beta Tester', icon: <Shield className="w-4 h-4" />, color: 'bg-purple-100 text-purple-600' },
];

// --- Shared UI Components ---
const Button = ({
  className, variant = 'primary', ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
}) => {
  const variants = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm',
    secondary: 'bg-white text-gray-900 hover:bg-gray-50 border border-gray-200 shadow-sm',
    outline: 'border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50',
    ghost: 'hover:bg-gray-100 text-gray-600',
  };
  return (
    <button
      className={cn(
        'px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        className
      )}
      {...props}
    />
  );
};

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn('bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden', className)}>
    {children}
  </div>
);

const BadgePill = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', className)}>
    {children}
  </span>
);

// --- Sub-Views ---
function DashboardView({ user, reports }: { user: User; reports: BugReport[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 flex items-center gap-4">
          <div className="p-3 bg-indigo-100 rounded-xl">
            <Star className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Points</p>
            <p className="text-2xl font-bold">{user.points}</p>
          </div>
        </Card>
        <Card className="p-6 flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-xl">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Approved Bugs</p>
            <p className="text-2xl font-bold">{user.approvedBugs}</p>
          </div>
        </Card>
        <Card className="p-6 flex items-center gap-4">
          <div className="p-3 bg-purple-100 rounded-xl">
            <Award className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Badges Earned</p>
            <p className="text-2xl font-bold">{user.badges.length}</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
          {reports.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Bug className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No bug reports yet. Start hunting!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {reports.slice(0, 5).map((report) => (
                <div key={report.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={cn('w-2 h-2 rounded-full', report.status === 'approved' ? 'bg-green-500' : 'bg-yellow-500')} />
                    <span className="text-sm font-medium truncate max-w-[150px]">{report.title}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500">+{report.pointsEarned} pts</span>
                    <BadgePill className={cn(report.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700')}>
                      {report.status}
                    </BadgePill>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Achievements</h3>
          <div className="grid grid-cols-2 gap-3">
            {BADGES.map((badge) => {
              const hasBadge = user.badges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-lg border transition-all',
                    hasBadge ? 'bg-white border-gray-200 shadow-sm' : 'bg-gray-50 border-transparent opacity-40 grayscale'
                  )}
                >
                  <div className={cn('p-2 rounded-lg', badge.color)}>{badge.icon}</div>
                  <span className="text-xs font-medium">{badge.name}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}

function ReportBugView({ onSubmit }: { onSubmit: (r: BugReport) => void }) {
  const [severity, setSeverity] = useState<'valid' | 'high' | 'critical'>('valid');
  const [hasScreenshot, setHasScreenshot] = useState(false);
  const [hasVideo, setHasVideo] = useState(false);
  const [hasClearSteps, setHasClearSteps] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const calculatePoints = () => {
    let points = 0;
    if (severity === 'valid') points += 10;
    if (severity === 'high') points += 20;
    if (severity === 'critical') points += 50;
    if (hasScreenshot) points += 5;
    if (hasVideo) points += 10;
    if (hasClearSteps) points += 5;
    return points;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;
    const newReport: BugReport = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      severity,
      hasScreenshot,
      hasVideo,
      hasClearSteps,
      status: 'pending',
      pointsEarned: calculatePoints(),
      date: new Date().toISOString(),
    };
    onSubmit(newReport);
    setSubmitted(true);
    setTimeout(() => {
      setTitle(''); setDescription(''); setSeverity('valid');
      setHasScreenshot(false); setHasVideo(false); setHasClearSteps(false);
      setSubmitted(false);
    }, 2000);
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
      <Card className="p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Submit Bug Report</h2>
          <p className="text-gray-500">Found something broken? Report it and earn points.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bug Title</label>
            <input
              type="text" value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="e.g., Login button not responding" required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={description} onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all h-32 resize-none"
              placeholder="Describe the issue in detail..." required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Severity Level</label>
            <div className="grid grid-cols-3 gap-4">
              {[
                { id: 'valid', label: 'Valid Bug', points: '+10', color: 'bg-blue-50 border-blue-200 text-blue-700' },
                { id: 'high', label: 'High Severity', points: '+20', color: 'bg-orange-50 border-orange-200 text-orange-700' },
                { id: 'critical', label: 'Critical', points: '+50', color: 'bg-red-50 border-red-200 text-red-700' },
              ].map((level) => (
                <button
                  key={level.id} type="button" onClick={() => setSeverity(level.id as 'valid' | 'high' | 'critical')}
                  className={cn(
                    'p-4 rounded-xl border-2 text-center transition-all',
                    severity === level.id ? level.color + ' ring-2 ring-offset-2 ring-indigo-500' : 'border-gray-200 hover:border-gray-300'
                  )}
                >
                  <div className="font-bold text-sm">{level.label}</div>
                  <div className="text-sm opacity-80">{level.points}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Attachments & Details</label>
            <div className="space-y-3">
              {[
                { id: 'screenshot', label: 'Attach Screenshot', icon: <Camera className="w-5 h-5" />, state: hasScreenshot, setState: setHasScreenshot, points: '+5' },
                { id: 'video', label: 'Attach Video', icon: <Video className="w-5 h-5" />, state: hasVideo, setState: setHasVideo, points: '+10' },
                { id: 'steps', label: 'Clear Reproduction Steps', icon: <CheckCircle className="w-5 h-5" />, state: hasClearSteps, setState: setHasClearSteps, points: '+5' },
              ].map((item) => (
                <button
                  key={item.id} type="button" onClick={() => item.setState(!item.state)}
                  className={cn(
                    'w-full flex items-center justify-between p-4 rounded-xl border transition-all',
                    item.state ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'border-gray-200 hover:bg-gray-50'
                  )}
                >
                  <div className="flex items-center gap-3">{item.icon}<span className="font-medium">{item.label}</span></div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">{item.points}</span>
                    <div className={cn('w-6 h-6 rounded-full border-2 flex items-center justify-center', item.state ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300')}>
                      {item.state && <CheckCircle className="w-4 h-4 text-white" />}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Potential Reward: <span className="text-indigo-600 font-bold text-lg">{calculatePoints()} Points</span>
            </div>
            <Button type="submit" className="px-8">
              {submitted ? <><CheckCircle className="w-4 h-4" /> Submitted!</> : 'Submit Report'}
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
}

function LeaderboardView({ data, user }: { data: LeaderboardEntry[]; user: User }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
      <Card className="overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">Leaderboard</h2>
            <p className="text-sm text-gray-500">Top bug hunters this month</p>
          </div>
          <Trophy className="w-8 h-8 text-yellow-500" />
        </div>
        <div className="divide-y divide-gray-100">
          {data.map((entry) => (
            <div key={entry.rank} className={cn('flex items-center p-4 transition-colors', entry.isUser ? 'bg-indigo-50/50' : 'hover:bg-gray-50')}>
              <div className={cn(
                'w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm mr-4',
                entry.rank === 1 ? 'bg-yellow-100 text-yellow-700' :
                entry.rank === 2 ? 'bg-gray-200 text-gray-700' :
                entry.rank === 3 ? 'bg-orange-100 text-orange-700' : 'text-gray-400'
              )}>
                {entry.rank}
              </div>
              <div className="flex-1">
                <div className="font-medium flex items-center gap-2">
                  {entry.name}
                  {entry.isUser && <BadgePill className="bg-indigo-100 text-indigo-700">You</BadgePill>}
                </div>
                <div className="text-xs text-gray-500">{entry.bugs} bugs reported</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-indigo-600">{entry.points} pts</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}

function BetaApplicationView({ user, setUser }: { user: User; setUser: React.Dispatch<React.SetStateAction<User | null>> }) {
  const [applied, setApplied] = useState(false);

  const handleApply = () => {
    setApplied(true);
    setTimeout(() => {
      setUser((prev) => prev ? { ...prev, role: 'beta_tester', badges: [...prev.badges, 'beta_tester'] } : null);
    }, 2000);
  };

  const isEligible = user.approvedBugs >= 10;
  const isBeta = user.role === 'beta_tester';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl mx-auto">
      <Card className="p-8 text-center">
        <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Shield className="w-10 h-10 text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Beta Tester Program</h2>
        <p className="text-gray-500 mb-8">
          {isBeta ? 'You are an official Beta Tester! Enjoy your exclusive privileges.' : 'Unlock access to internal builds and early features.'}
        </p>

        {!isBeta && (
          <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-indigo-600" /> Eligibility Requirements
            </h3>
            <ul className="space-y-3">
              {[
                { label: '10 Approved Bug Reports', met: user.approvedBugs >= 10, current: `${user.approvedBugs}/10` },
                { label: 'Positive Contribution History', met: true, current: 'Met' },
                { label: 'No Spam Reports', met: true, current: 'Met' },
              ].map((req, i) => (
                <li key={i} className="flex items-center justify-between text-sm">
                  <span className={req.met ? 'text-gray-900' : 'text-gray-400'}>{req.label}</span>
                  <span className={cn('font-medium', req.met ? 'text-green-600' : 'text-gray-400')}>{req.current}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {isBeta ? (
          <div className="space-y-4">
            <div className="p-4 bg-purple-50 text-purple-700 rounded-lg flex items-center justify-center gap-2">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-bold">Beta Tester Status Active</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-left">
              {['Internal Build Access', 'Priority Support', 'Special Recognition', 'Early Feature Access'].map((perk, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  {perk}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Button onClick={handleApply} disabled={!isEligible || applied} className="w-full py-4 text-lg">
            {applied ? (
              <span className="flex items-center gap-2"><CheckCircle className="w-5 h-5" /> Application Submitted</span>
            ) : !isEligible ? (
              <span className="flex items-center gap-2"><Lock className="w-5 h-5" /> Locked — Need {10 - user.approvedBugs} More Bugs</span>
            ) : 'Apply for Beta Tester'}
          </Button>
        )}
      </Card>
    </motion.div>
  );
}

// --- Main App ---
export default function FindsBugApp() {
  const [user, setUser] = useState<User | null>(null);
  const [showWelcomeEmail, setShowWelcomeEmail] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'report' | 'leaderboard' | 'apply'>('dashboard');
  const [reports, setReports] = useState<BugReport[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);

  const handleLogin = () => {
    const newUser: User = {
      id: 'u1', name: 'Demo User', email: 'demo@findsbug.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      role: 'tester', points: 0, approvedBugs: 0, badges: ['new_tester'], isFirstLogin: true,
    };
    setUser(newUser);
    setShowWelcomeEmail(true);
    setTimeout(() => setShowWelcomeEmail(false), 8000);
  };

  const handleLogout = () => {
    setUser(null); setShowWelcomeEmail(false); setActiveTab('dashboard'); setReports([]);
    setLeaderboard(INITIAL_LEADERBOARD);
  };

  const handleReportSubmit = (report: BugReport) => {
    setReports((prev) => [report, ...prev]);
    setTimeout(() => {
      setReports((prev) => prev.map((r) => r.id === report.id ? { ...r, status: 'approved' as const } : r));
      setUser((prevUser) => {
        if (!prevUser) return null;
        const updatedPoints = prevUser.points + report.pointsEarned;
        const updatedBugs = prevUser.approvedBugs + 1;
        const newBadges = [...prevUser.badges];
        if (updatedBugs >= 1 && !newBadges.includes('first_bug')) newBadges.push('first_bug');
        if (updatedBugs >= 10 && !newBadges.includes('10_bugs')) newBadges.push('10_bugs');
        if (report.severity === 'critical' && !newBadges.includes('critical_hunter')) newBadges.push('critical_hunter');
        const updated = { ...prevUser, points: updatedPoints, approvedBugs: updatedBugs, badges: newBadges };
        setLeaderboard((prev) => {
          const newEntry = { rank: 6, name: updated.name, points: updatedPoints, bugs: updatedBugs, isUser: true };
          return [...prev.filter((p) => !p.isUser), newEntry].sort((a, b) => b.points - a.points).map((e, i) => ({ ...e, rank: i + 1 }));
        });
        return updated;
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Bug className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600" style={{ fontFamily: 'Syne, sans-serif' }}>
                FindsBug
              </span>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <div className="hidden md:flex items-center gap-1 bg-gray-100 rounded-full pl-1 pr-3 py-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={user.avatar} alt="User" className="w-8 h-8 rounded-full bg-white" />
                    <div className="flex flex-col ml-1">
                      <span className="text-xs font-bold leading-none">{user.name}</span>
                      <span className="text-[10px] text-gray-500 leading-none mt-0.5">{user.points} pts</span>
                    </div>
                  </div>
                  <Button variant="ghost" onClick={handleLogout} className="text-gray-500">
                    <LogOut className="w-5 h-5" />
                  </Button>
                </>
              ) : (
                <Button onClick={handleLogin}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" />
                  Continue with Google
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!user ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-8">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-4">
              <h1 className="text-5xl font-extrabold tracking-tight text-gray-900" style={{ fontFamily: 'Syne, sans-serif' }}>
                Hunt Bugs. <span className="text-indigo-600">Earn Rewards.</span>
              </h1>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                Join the community-driven testing platform. Help identify bugs, unlock achievements, and progress to become an official Beta Tester.
              </p>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <Button onClick={handleLogin} className="mt-4 px-8 py-3 text-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                  Get Started with Google
                </Button>
              </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-12">
              {[
                { icon: <Bug className="w-8 h-8 text-indigo-600" />, title: 'Report Bugs', desc: 'Submit detailed bug reports and earn points for quality findings.' },
                { icon: <Trophy className="w-8 h-8 text-yellow-500" />, title: 'Climb Leaderboard', desc: 'Compete with other testers and rise through the monthly rankings.' },
                { icon: <Shield className="w-8 h-8 text-purple-600" />, title: 'Become Beta', desc: 'Unlock exclusive early access and special tester privileges.' },
              ].map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i + 0.4 }}>
                  <Card className="p-6 hover:shadow-md transition-shadow">
                    <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-500">{feature.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-3 space-y-6">
              <Card className="p-4">
                <div className="flex items-center gap-4 mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={user.avatar} alt="User" className="w-16 h-16 rounded-full bg-gray-100" />
                  <div>
                    <h2 className="font-bold text-lg">{user.name}</h2>
                    <BadgePill className={user.role === 'beta_tester' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}>
                      {user.role === 'beta_tester' ? 'Beta Tester' : 'Tester'}
                    </BadgePill>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Total Points</span>
                      <span className="font-bold text-indigo-600">{user.points}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-indigo-600 h-2 rounded-full transition-all duration-500" style={{ width: `${Math.min((user.points / 500) * 100, 100)}%` }} />
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Approved Bugs</span>
                      <span className="font-bold text-green-600">{user.approvedBugs}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{ width: `${Math.min((user.approvedBugs / 10) * 100, 100)}%` }} />
                    </div>
                    {user.approvedBugs < 10 && (
                      <p className="text-xs text-gray-400 mt-2">{10 - user.approvedBugs} more to unlock Beta Application</p>
                    )}
                  </div>
                </div>
              </Card>

              <div className="space-y-1">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: <TrendingUp className="w-4 h-4" /> },
                  { id: 'report', label: 'Report Bug', icon: <Bug className="w-4 h-4" /> },
                  { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy className="w-4 h-4" /> },
                  { id: 'apply', label: 'Beta Program', icon: <Shield className="w-4 h-4" /> },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as typeof activeTab)}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                      activeTab === item.id ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
                    )}
                  >
                    {item.icon}
                    {item.label}
                    {item.id === 'apply' && user.approvedBugs >= 10 && user.role !== 'beta_tester' && (
                      <span className="ml-auto w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Panel */}
            <div className="lg:col-span-9">
              <AnimatePresence mode="wait">
                {activeTab === 'dashboard' && <DashboardView key="dashboard" user={user} reports={reports} />}
                {activeTab === 'report' && <ReportBugView key="report" onSubmit={handleReportSubmit} />}
                {activeTab === 'leaderboard' && <LeaderboardView key="leaderboard" data={leaderboard} user={user} />}
                {activeTab === 'apply' && <BetaApplicationView key="apply" user={user} setUser={setUser} />}
              </AnimatePresence>
            </div>
          </div>
        )}
      </main>

      {/* Welcome Toast */}
      <AnimatePresence>
        {showWelcomeEmail && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-8 left-1/2 w-full max-w-md z-50"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-gray-500" />
                  <span className="font-semibold text-gray-700">New Message</span>
                </div>
                <button onClick={() => setShowWelcomeEmail(false)} className="text-gray-400 hover:text-gray-600">
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                    <Bug className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">FindsBug Team</h4>
                    <p className="text-xs text-gray-500">hello@findsbug.com</p>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Welcome to FindsBug! 🎉</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Your journey as a bug hunter officially starts today. Start exploring test builds, submit quality bug reports, and climb the leaderboard.
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
                  <Button variant="ghost" className="text-xs" onClick={() => setShowWelcomeEmail(false)}>Dismiss</Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
