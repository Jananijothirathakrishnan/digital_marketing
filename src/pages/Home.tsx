import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Database,
  Receipt,
  MessageSquare,
  Check,
  TrendingUp,
  Play
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const mockRevenueData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 5500 },
  { name: 'Mar', revenue: 7800 },
  { name: 'Apr', revenue: 9100 },
  { name: 'May', revenue: 12500 },
  { name: 'Jun', revenue: 15000 },
];

export default function Home() {
  const [activeDashboardTab, setActiveDashboardTab] = useState<'crm' | 'billing' | 'chatbot'>('crm');

  const stats = [
    { value: '50%', label: 'Faster management' },
    { value: '70%', label: 'Less manual work' },
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '10K+', label: 'Businesses served' },
  ];

  const integrationLogos = [
    { name: 'Gmail', icon: '✉️' },
    { name: 'WhatsApp', icon: '💬' },
    { name: 'Stripe', icon: '💳' },
    { name: 'Slack', icon: '🤝' },
    { name: 'Teams', icon: '👥' },
    { name: 'Razorpay', icon: '🪙' },
    { name: 'Zoom', icon: '📹' },
    { name: 'Drive', icon: '📂' },
  ];

  return (
    <div className="pt-24 pb-16 overflow-hidden relative">
      {/* Background Cinematic Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-secondary/15 blur-[120px] pointer-events-none" />
      <div className="absolute top-80 right-10 w-96 h-96 rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-card-border glass mb-6 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-accent animate-pulse" />
          <span className="text-xs font-semibold tracking-wider uppercase text-text-muted">
            The Complete Business Operations Suite
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1] mb-6"
        >
          Transform Your Business with{' '}
          <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            Smart CRM, Automated Billing & AI Chatbot
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Manage customers, invoices, payments, leads, and automated conversations from one intelligent platform designed to help your business grow faster.
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16"
        >
          <Link
            to="/register"
            className="w-full sm:w-auto relative group overflow-hidden px-8 py-4 rounded-2xl bg-secondary text-white font-semibold text-base shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-card-border glass font-semibold text-base hover:bg-secondary/5 transition-colors flex items-center justify-center space-x-2"
          >
            <Play className="w-4.5 h-4.5 text-secondary shrink-0 fill-current" />
            <span>Book a Live Demo</span>
          </Link>
        </motion.div>

        {/* Dashboard Mockup Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden glass-premium border border-card-border p-4 shadow-2xl"
        >
          <div className="aspect-[16/9] rounded-2xl bg-slate-900/50 dark:bg-slate-950/40 relative overflow-hidden flex flex-col">
            {/* Mock Header */}
            <div className="border-b border-card-border px-6 py-3.5 flex items-center justify-between bg-black/10">
              <div className="flex items-center space-x-2">
                <div className="w-3.5 h-3.5 rounded-full bg-red-500" />
                <div className="w-3.5 h-3.5 rounded-full bg-yellow-500" />
                <div className="w-3.5 h-3.5 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-text-muted font-medium bg-background/50 px-4 py-1.5 rounded-lg border border-card-border">
                dashboard.aether.io/crm
              </span>
              <div className="w-10" />
            </div>

            {/* Mock Content */}
            <div className="flex-1 p-6 grid grid-cols-3 gap-6 text-left">
              {/* Main Panel */}
              <div className="col-span-2 space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="glass border border-card-border p-4 rounded-2xl">
                    <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Weekly Sales</span>
                    <h3 className="text-xl font-bold">$12,480</h3>
                    <span className="text-xs text-accent font-semibold flex items-center mt-1">
                      <TrendingUp className="w-3 h-3 mr-1" /> +14.2%
                    </span>
                  </div>
                  <div className="glass border border-card-border p-4 rounded-2xl">
                    <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">New Leads</span>
                    <h3 className="text-xl font-bold">142</h3>
                    <span className="text-xs text-accent font-semibold flex items-center mt-1">
                      <TrendingUp className="w-3 h-3 mr-1" /> +8.7%
                    </span>
                  </div>
                  <div className="glass border border-card-border p-4 rounded-2xl">
                    <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Invoices Paid</span>
                    <h3 className="text-xl font-bold">98.4%</h3>
                    <span className="text-xs text-accent font-semibold flex items-center mt-1">
                      <TrendingUp className="w-3 h-3 mr-1" /> Perfect
                    </span>
                  </div>
                </div>

                {/* Mini Chart */}
                <div className="glass border border-card-border p-5 rounded-2xl h-56 flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-sm font-bold">Revenue Growth</h4>
                    <span className="text-xs text-text-muted font-medium">Last 6 Months</span>
                  </div>
                  <div className="flex-1 min-h-0 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={mockRevenueData}>
                        <defs>
                          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} tickLine={false} />
                        <YAxis hide />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Sidebar Info Panels */}
              <div className="space-y-4">
                {/* Customer Feed */}
                <div className="glass border border-card-border p-4 rounded-2xl space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted">Live Feed</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                      <p className="text-text-main font-medium">Acme Corp signed quote</p>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-secondary" />
                      <p className="text-text-main font-medium">Invoice #1024 paid by John</p>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-2 h-2 rounded-full bg-yellow-400" />
                      <p className="text-text-main font-medium">AI Chatbot handled FAQ</p>
                    </div>
                  </div>
                </div>

                {/* Floating Analytics Card */}
                <div className="glass border border-card-border p-4 rounded-2xl relative overflow-hidden bg-gradient-to-tr from-secondary/20 to-accent/20">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 rounded-lg bg-blue-500/20 text-secondary">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-text-main">AI Insights</span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">
                    Lead conversion is up by 18% this week. We recommend turning on WhatsApp FAQ integrations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Floating Cards outside mockup */}
          <div className="hidden lg:block absolute -right-16 top-1/4 glass border border-card-border p-4 rounded-2xl shadow-xl w-48 animate-float">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2.5 h-2.5 rounded-full bg-accent" />
              <span className="text-xs font-bold">Billing Live</span>
            </div>
            <p className="text-[10px] text-text-muted">Invoice paid automatically via Stripe integrations.</p>
          </div>

          <div className="hidden lg:block absolute -left-16 bottom-1/4 glass border border-card-border p-4 rounded-2xl shadow-xl w-52 animate-float-delayed">
            <div className="flex items-center space-x-2 mb-2">
              <MessageSquare className="w-4.5 h-4.5 text-secondary" />
              <span className="text-xs font-bold">AI Chatbot Assist</span>
            </div>
            <p className="text-[10px] text-text-muted">Resolving ticket: "How to edit subscription details..."</p>
          </div>
        </motion.div>
      </section>

      {/* 2. BENTO FEATURES GRID */}
      <section className="py-20 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            A Fully Integrated Business Operations Suite
          </h2>
          <p className="text-text-muted text-base max-w-xl mx-auto">
            Everything your high-growth company needs, built to look beautiful and execute flawlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* CRM Card */}
          <div className="glass border border-card-border rounded-3xl p-8 hover:-translate-y-2 hover:border-secondary/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full blur-2xl group-hover:bg-secondary/15 transition-all" />
            <div className="w-12 h-12 rounded-2xl bg-secondary/15 flex items-center justify-center mb-6 text-secondary">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">Business CRM</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Track your client pipeline, maintain customer databases, and collaborate with your sales team in real-time.
            </p>
            <ul className="space-y-3 text-xs text-text-main font-medium">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-accent" /> <span>Lead Tracking</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-accent" /> <span>Sales Kanban Pipeline</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-accent" /> <span>Task Calendar</span></li>
            </ul>
          </div>

          {/* Billing Card */}
          <div className="glass border border-card-border rounded-3xl p-8 hover:-translate-y-2 hover:border-secondary/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/15 transition-all" />
            <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center mb-6 text-accent">
              <Receipt className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">Billing & Payments</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Generate invoices automatically, track recurring subscriptions, file GST reports, and track expenses.
            </p>
            <ul className="space-y-3 text-xs text-text-main font-medium">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-accent" /> <span>Invoice Creator</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-accent" /> <span>GST/Tax Calculations</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-accent" /> <span>Subscription Management</span></li>
            </ul>
          </div>

          {/* Chatbot Card */}
          <div className="glass border border-card-border rounded-3xl p-8 hover:-translate-y-2 hover:border-secondary/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/15 transition-all" />
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 text-indigo-500">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">AI Chatbot</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              Automated 24/7 web & WhatsApp customer support to handle FAQs instantly, or hand off to human agents.
            </p>
            <ul className="space-y-3 text-xs text-text-main font-medium">
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-accent" /> <span>24/7 Auto Responses</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-accent" /> <span>WhatsApp Integrations</span></li>
              <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-accent" /> <span>Smart Agent Hand-off</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE DASHBOARD SHOWCASE */}
      <section className="py-20 bg-slate-900/10 dark:bg-slate-950/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Take a Closer Look Inside</h2>
            <p className="text-text-muted max-w-xl mx-auto">
              Toggle between module layouts to experience how clean and optimized our dashboard interface feels.
            </p>

            {/* Dashboard Tabs */}
            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={() => setActiveDashboardTab('crm')}
                className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                  activeDashboardTab === 'crm'
                    ? 'bg-secondary text-white shadow-lg shadow-blue-500/25'
                    : 'glass hover:bg-secondary/10 text-text-main border-card-border'
                }`}
              >
                CRM Module
              </button>
              <button
                onClick={() => setActiveDashboardTab('billing')}
                className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                  activeDashboardTab === 'billing'
                    ? 'bg-secondary text-white shadow-lg shadow-blue-500/25'
                    : 'glass hover:bg-secondary/10 text-text-main border-card-border'
                }`}
              >
                Billing Module
              </button>
              <button
                onClick={() => setActiveDashboardTab('chatbot')}
                className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                  activeDashboardTab === 'chatbot'
                    ? 'bg-secondary text-white shadow-lg shadow-blue-500/25'
                    : 'glass hover:bg-secondary/10 text-text-main border-card-border'
                }`}
              >
                AI Chatbot Module
              </button>
            </div>
          </div>

          {/* Interactive Tab Visuals */}
          <div className="glass border border-card-border rounded-3xl p-6 shadow-2xl bg-slate-900/25">
            {activeDashboardTab === 'crm' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300 text-left">
                {/* Pipeline Overview */}
                <div className="lg:col-span-2 glass border border-card-border p-6 rounded-2xl space-y-4">
                  <h3 className="font-bold text-base">Sales Kanban Pipeline</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-slate-950/20 border border-card-border">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] uppercase font-bold text-blue-500">Leads</span>
                        <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 text-[10px] font-bold">5</span>
                      </div>
                      <div className="space-y-2">
                        <div className="p-3 rounded-lg bg-background border border-card-border text-xs font-semibold">Acme Corp Sales</div>
                        <div className="p-3 rounded-lg bg-background border border-card-border text-xs font-semibold">Stripe Support Contract</div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950/20 border border-card-border">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] uppercase font-bold text-yellow-500">Proposal</span>
                        <span className="px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-500 text-[10px] font-bold">3</span>
                      </div>
                      <div className="space-y-2">
                        <div className="p-3 rounded-lg bg-background border border-card-border text-xs font-semibold">Razorpay Custom SDK</div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950/20 border border-card-border">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] uppercase font-bold text-green-500">Won</span>
                        <span className="px-1.5 py-0.5 rounded bg-green-500/10 text-green-500 text-[10px] font-bold">12</span>
                      </div>
                      <div className="space-y-2">
                        <div className="p-3 rounded-lg bg-background border border-card-border text-xs font-semibold">Slack Integrations API</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Team Tasks */}
                <div className="glass border border-card-border p-6 rounded-2xl space-y-4">
                  <h3 className="font-bold text-base">Tasks & Activities</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-card-border">
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold">Call Acme CEO</div>
                        <div className="text-[10px] text-text-muted">Today at 2:00 PM</div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-500 text-[9px] font-bold">High</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-card-border">
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold">Draft Proposal V2</div>
                        <div className="text-[10px] text-text-muted">Tomorrow</div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-500 text-[9px] font-bold">Medium</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeDashboardTab === 'billing' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300 text-left">
                {/* Revenue & Expenses */}
                <div className="lg:col-span-2 glass border border-card-border p-6 rounded-2xl space-y-4">
                  <h3 className="font-bold text-base">Profit & Loss Summary</h3>
                  <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={mockRevenueData}>
                        <defs>
                          <linearGradient id="colorRev2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} tickLine={false} />
                        <YAxis hide />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorRev2)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Billing Stats */}
                <div className="glass border border-card-border p-6 rounded-2xl space-y-4">
                  <h3 className="font-bold text-base">Invoice Statuses</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 rounded-xl bg-background/50 border border-card-border">
                      <span className="text-xs font-semibold">Total Revenue</span>
                      <span className="text-sm font-bold text-accent">$45,200</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-xl bg-background/50 border border-card-border">
                      <span className="text-xs font-semibold">Pending Invoices</span>
                      <span className="text-sm font-bold text-yellow-500">$3,400</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-xl bg-background/50 border border-card-border">
                      <span className="text-xs font-semibold">GST Collected</span>
                      <span className="text-sm font-bold text-secondary">$8,136</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeDashboardTab === 'chatbot' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300 text-left">
                {/* Chat Inbox */}
                <div className="lg:col-span-2 glass border border-card-border p-6 rounded-2xl space-y-4">
                  <h3 className="font-bold text-base">Conversation Live Feed</h3>
                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-background/50 border border-card-border flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center shrink-0 text-accent font-bold text-xs">AI</div>
                      <div>
                        <div className="text-xs font-bold text-text-main">AI replied to client "Is custom invoice pricing available?"</div>
                        <div className="text-[10px] text-text-muted mt-0.5">Yes, custom invoicing is supported in Enterprise plan...</div>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-background/50 border border-card-border flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center shrink-0 text-red-500 font-bold text-xs">TR</div>
                      <div>
                        <div className="text-xs font-bold text-text-main">Transferred to agent: "Unable to upgrade plan via payment link"</div>
                        <div className="text-[10px] text-text-muted mt-0.5">Transfer requested 2 mins ago by customer.</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CSAT Score */}
                <div className="glass border border-card-border p-6 rounded-2xl space-y-4 flex flex-col justify-between">
                  <h3 className="font-bold text-base">AI Chatbot Metrics</h3>
                  <div className="text-center py-4">
                    <h2 className="text-5xl font-extrabold text-indigo-500">95%</h2>
                    <p className="text-xs text-text-muted mt-1 font-semibold">Customer Satisfaction (CSAT)</p>
                  </div>
                  <div className="border-t border-card-border pt-4 flex justify-between text-xs text-text-muted">
                    <span>Avg Response: &lt;1s</span>
                    <span>Total Chats: 1,489</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. STATISTICS & BENEFITS SECTION */}
      <section className="py-20 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass border border-card-border p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-300">
              <h2 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent mb-2">
                {stat.value}
              </h2>
              <p className="text-xs sm:text-sm text-text-muted uppercase tracking-wider font-bold">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY CHOOSE US (COMPARISON TABLE) */}
      <section className="py-20 relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose Aether?</h2>
        <p className="text-text-muted text-sm max-w-lg mx-auto mb-12">
          Compare Aether against traditional business management systems.
        </p>

        <div className="glass border border-card-border rounded-3xl overflow-hidden shadow-xl text-left">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-secondary/5 border-b border-card-border">
                <th className="px-6 py-4 font-bold text-text-main">Features</th>
                <th className="px-6 py-4 font-bold text-secondary">Aether Suite</th>
                <th className="px-6 py-4 font-bold text-text-muted">Traditional Tools</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-card-border/50">
                <td className="px-6 py-4 font-medium text-text-main">AI Automations</td>
                <td className="px-6 py-4 text-accent font-semibold flex items-center"><Check className="w-4 h-4 mr-1.5 shrink-0" /> Full Automation</td>
                <td className="px-6 py-4 text-text-muted">Manual / No AI</td>
              </tr>
              <tr className="border-b border-card-border/50">
                <td className="px-6 py-4 font-medium text-text-main">Onboarding Time</td>
                <td className="px-6 py-4 text-accent font-semibold flex items-center"><Check className="w-4 h-4 mr-1.5 shrink-0" /> Minutes</td>
                <td className="px-6 py-4 text-text-muted">Days to Weeks</td>
              </tr>
              <tr className="border-b border-card-border/50">
                <td className="px-6 py-4 font-medium text-text-main">All-in-One Operations</td>
                <td className="px-6 py-4 text-accent font-semibold flex items-center"><Check className="w-4 h-4 mr-1.5 shrink-0" /> CRM + Billing + Bot</td>
                <td className="px-6 py-4 text-text-muted">Siloed Apps</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium text-text-main">Cost Structure</td>
                <td className="px-6 py-4 text-accent font-semibold flex items-center"><Check className="w-4 h-4 mr-1.5 shrink-0" /> Affordable Bundles</td>
                <td className="px-6 py-4 text-text-muted">Expensive Multi-licenses</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. INTEGRATIONS & LOGO MARQUEE */}
      <section className="py-20 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Connect All Your Favorite Tools</h2>
        <p className="text-text-muted text-sm max-w-md mx-auto mb-12">
          Sync with your email provider, payment platforms, and team chats with simple clicks.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          {integrationLogos.map((logo, idx) => (
            <div
              key={idx}
              className="glass border border-card-border px-6 py-4 rounded-2xl flex items-center space-x-3 hover:border-secondary hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
              <span className="text-2xl">{logo.icon}</span>
              <span className="text-sm font-semibold text-text-main">{logo.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-20 relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="glass border border-card-border rounded-[40px] p-12 relative overflow-hidden bg-gradient-to-tr from-secondary/10 via-background to-accent/10">
          <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-5 blur-[80px]" />
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-6 leading-tight">Ready to Elevate Your Business?</h2>
          <p className="text-text-muted text-base max-w-lg mx-auto mb-8">
            Create an account in minutes and get a 14-day free trial. Complete access to CRM, automated billing, and AI chatbot.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-4 rounded-xl bg-secondary text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all text-sm"
            >
              Create Free Account
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 rounded-xl border border-card-border glass font-semibold hover:bg-secondary/10 transition-colors text-sm"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
