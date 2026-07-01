import { Link } from 'react-router-dom';
import { Database, Zap, Check, ArrowRight, UserPlus, FileText, Calendar } from 'lucide-react';

export default function CRMSolution() {
  const crmFeatures = [
    {
      title: 'Customer Directory',
      desc: 'Centralized database with detailed profiles, contact logs, custom fields, and transaction histories.',
      icon: <UserPlus className="w-5 h-5 text-blue-500" />,
    },
    {
      title: 'Lead Kanban Board',
      desc: 'Easily drag and drop deals through customizable pipeline stages from cold lead to won client.',
      icon: <Zap className="w-5 h-5 text-accent" />,
    },
    {
      title: 'Task & Follow-up Planner',
      desc: 'Set reminders, assign follow-ups, and calendar meetings without leaving the contact record.',
      icon: <Calendar className="w-5 h-5 text-indigo-500" />,
    },
    {
      title: 'Activity Timelines',
      desc: 'Automatically track emails, calls, notes, and invoice payments in a consolidated stream.',
      icon: <FileText className="w-5 h-5 text-red-500" />,
    },
  ];

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-card-border glass mb-4">
            <Database className="w-4 h-4 text-secondary" />
            <span className="text-xs font-semibold text-text-muted">AETHER CRM</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Build Deeper Relationships With Unified Customer Data
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed">
            Stop losing track of deals in spreadsheets. Manage contacts, pipelines, follow-ups, and customer touchpoints from one sleek interface.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <Link to="/register" className="px-6 py-3 rounded-xl bg-secondary text-white font-semibold text-sm hover:shadow-lg transition-all">
              Try CRM Free
            </Link>
            <Link to="/contact" className="px-6 py-3 rounded-xl border border-card-border glass font-semibold text-sm hover:bg-secondary/5 transition-colors">
              Talk to Sales
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {crmFeatures.map((feat, idx) => (
            <div key={idx} className="glass border border-card-border p-8 rounded-3xl relative overflow-hidden group hover:border-secondary/35 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-background border border-card-border flex items-center justify-center mb-6">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-text-main mb-2">{feat.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Visual Showcase Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <h2 className="text-3xl font-bold tracking-tight">The Kanban Pipeline Built For Closers</h2>
            <p className="text-text-muted text-sm leading-relaxed">
              Our intuitive pipeline visualizes your entire sales funnel. Keep track of deal values, closing probabilities, and outstanding tasks. Never miss a follow-up.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                <span className="font-medium">Filter by deal size, rep, or closing date</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                <span className="font-medium">Automatic billing trigger when marked "Won"</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                <span className="font-medium">Task reminder notifications synced with Outlook & Slack</span>
              </div>
            </div>
            <Link to="/register" className="inline-flex items-center space-x-2 text-secondary font-bold hover:underline pt-2">
              <span>Explore Custom Pipelines</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="glass border border-card-border p-4 rounded-3xl relative">
            <div className="aspect-video rounded-2xl bg-slate-900/60 p-5 text-left flex flex-col justify-between">
              <div className="flex justify-between items-center pb-3 border-b border-card-border/50">
                <span className="text-xs font-bold text-text-main">Deal Pipeline</span>
                <span className="text-xs font-bold text-accent">$128,000 Pipeline Value</span>
              </div>
              <div className="flex-1 py-4 space-y-3 overflow-y-auto no-scrollbar">
                <div className="p-3.5 rounded-xl bg-background border border-card-border flex justify-between items-center">
                  <div>
                    <div className="text-xs font-bold">Acme Corp Enterprise</div>
                    <div className="text-[10px] text-text-muted">Assigned to: Sarah Lee</div>
                  </div>
                  <span className="text-xs font-bold text-secondary">$45,000</span>
                </div>
                <div className="p-3.5 rounded-xl bg-background border border-card-border flex justify-between items-center">
                  <div>
                    <div className="text-xs font-bold">Stripe Custom integration</div>
                    <div className="text-[10px] text-text-muted">Assigned to: Alex Mercer</div>
                  </div>
                  <span className="text-xs font-bold text-secondary">$32,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
