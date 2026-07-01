import { Link } from 'react-router-dom';
import { Receipt, FileText, Check, ArrowRight, ShieldCheck, Percent, CreditCard } from 'lucide-react';

export default function BillingManagement() {
  const billingFeatures = [
    {
      title: 'Invoice Generation',
      desc: 'Create highly professional PDF invoices automatically or on-the-fly. Customize logo, layout, and billing notes.',
      icon: <FileText className="w-5 h-5 text-accent" />,
    },
    {
      title: 'GST & Local Tax Computations',
      desc: 'Automatic GST, CGST, SGST, VAT, or custom tax calculation based on billing address and tax rules.',
      icon: <Percent className="w-5 h-5 text-blue-500" />,
    },
    {
      title: 'Subscription Engine',
      desc: 'Offer monthly, annual, or custom cycle billing. Seamless handles grace periods, retries, and dunning logs.',
      icon: <CreditCard className="w-5 h-5 text-indigo-500" />,
    },
    {
      title: 'Multi-gateway Sync',
      desc: 'Direct integrations with Stripe, Razorpay, and PayPal. Mark invoices as paid instantly on webhook callback.',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
    },
  ];

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-card-border glass mb-4">
            <Receipt className="w-4 h-4 text-accent" />
            <span className="text-xs font-semibold text-text-muted">BILLING & INVOICING</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Get Paid 3x Faster with Smart Billing Workflows
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed">
            Automate invoices, collect GST, set up recurring subscriptions, and reconcile payments seamlessly. The billing system your finance team will love.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <Link to="/register" className="px-6 py-3 rounded-xl bg-secondary text-white font-semibold text-sm hover:shadow-lg transition-all">
              Create Invoice Now
            </Link>
            <Link to="/contact" className="px-6 py-3 rounded-xl border border-card-border glass font-semibold text-sm hover:bg-secondary/5 transition-colors">
              Talk to Sales
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {billingFeatures.map((feat, idx) => (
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
          <div className="glass border border-card-border p-4 rounded-3xl relative">
            {/* Mock Invoice UI */}
            <div className="rounded-2xl bg-slate-900/60 p-6 text-left space-y-4">
              <div className="flex justify-between items-start pb-4 border-b border-card-border/50">
                <div>
                  <h4 className="text-sm font-bold text-text-main">AETHER BILLING</h4>
                  <p className="text-[10px] text-text-muted">Invoice #1024</p>
                </div>
                <span className="px-2.5 py-0.5 rounded bg-accent/20 text-accent text-[10px] font-bold">PAID</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-text-muted block text-[10px] uppercase font-bold">Billed To</span>
                  <span className="font-semibold">Stripe Inc</span>
                </div>
                <div>
                  <span className="text-text-muted block text-[10px] uppercase font-bold">Date</span>
                  <span className="font-semibold">July 01, 2026</span>
                </div>
              </div>
              <div className="border-t border-card-border/50 pt-4 space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span>Professional Plan Subscription</span>
                  <span>$79.00</span>
                </div>
                <div className="flex justify-between text-xs text-text-muted">
                  <span>GST (18%)</span>
                  <span>$14.22</span>
                </div>
                <div className="flex justify-between text-sm font-bold border-t border-card-border/50 pt-2 text-text-main">
                  <span>Total Amount</span>
                  <span>$93.22</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-left">
            <h2 className="text-3xl font-bold tracking-tight">Flexible Subscriptions for Modern SaaS</h2>
            <p className="text-text-muted text-sm leading-relaxed">
              Define pricing models to suit your growth strategy: tiered licenses, seat-based subscriptions, usage-based consumption, or one-time custom setup fees.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                <span className="font-medium">Supports multiple currencies: USD, INR, EUR, GBP</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                <span className="font-medium">Automatic retry dunning system for failed cards</span>
              </div>
              <div className="flex items-center space-x-2.5 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center"><Check className="w-3.5 h-3.5" /></div>
                <span className="font-medium">GST invoices generated on-the-fly and emailed instantly</span>
              </div>
            </div>
            <Link to="/register" className="inline-flex items-center space-x-2 text-secondary font-bold hover:underline pt-2">
              <span>Set Up Subscriptions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
