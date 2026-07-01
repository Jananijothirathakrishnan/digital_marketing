import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annually'>('monthly');

  const plans = [
    {
      name: 'Starter',
      price: billingPeriod === 'monthly' ? 29 : 23,
      desc: 'Essential customer tracking and automated billing for growing teams.',
      features: [
        'Single User Access',
        'Customer Directory (CRM)',
        'Basic Pipeline Board',
        'Invoice Creator (Billing)',
        'GST & Tax Calculations',
        'Standard AI Chatbot (Web Widget)',
        'Email Support',
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Professional',
      price: billingPeriod === 'monthly' ? 79 : 63,
      desc: 'Powerful automation, API access, and metrics for expanding companies.',
      features: [
        'Up to 10 Users',
        'Everything in Starter',
        'Custom Pipeline Stages',
        'Subscription Engine (Billing)',
        'Expense Tracking & Profit/Loss',
        'Advanced Chatbot (WhatsApp)',
        'Automated AI Training',
        'Priority API Access & Webhooks',
        'Priority Support (Slack)',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      desc: 'Bespoke operational workflows, custom compliance, and full service.',
      features: [
        'Unlimited Users',
        'Everything in Professional',
        'Dedicated Solutions Engineer',
        'White-Label Portal Options',
        'Custom CRM Integrations',
        'SLA Guaranteed Uptime',
        'Dedicated 24/7 Phone Support',
        'Audit Logs & SSO Compliance',
      ],
      cta: 'Talk to Sales',
      popular: false,
    },
  ];

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Transparent Pricing Built for Every Scale
          </h1>
          <p className="text-text-muted text-base">
            Get a 14-day free trial on Starter and Professional plans. No credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="flex justify-center items-center space-x-3 mt-8">
            <span className={`text-sm font-semibold ${billingPeriod === 'monthly' ? 'text-secondary' : 'text-text-muted'}`}>Monthly</span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annually' : 'monthly')}
              className="w-14 h-8 rounded-full bg-secondary/20 p-1 transition-colors duration-300 relative focus:outline-none"
            >
              <div
                className={`w-6 h-6 rounded-full bg-secondary transition-transform duration-300 ${
                  billingPeriod === 'annually' ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-sm font-semibold flex items-center space-x-1.5 ${billingPeriod === 'annually' ? 'text-secondary' : 'text-text-muted'}`}>
              <span>Annually</span>
              <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-[10px] font-bold">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-left items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`glass border rounded-[32px] p-8 flex flex-col justify-between transition-all duration-300 hover:scale-103 ${
                plan.popular
                  ? 'border-secondary shadow-xl shadow-blue-500/10 relative scale-102 bg-secondary/5'
                  : 'border-card-border shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-secondary to-accent text-white text-[10px] font-bold tracking-wider uppercase flex items-center space-x-1 shadow">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-text-main mb-2">{plan.name}</h3>
                <p className="text-text-muted text-xs leading-relaxed mb-6">{plan.desc}</p>
                <div className="flex items-baseline space-x-1 mb-8">
                  <span className="text-4xl font-extrabold">
                    {typeof plan.price === 'number' ? `$${plan.price}` : plan.price}
                  </span>
                  {typeof plan.price === 'number' && (
                    <span className="text-text-muted text-xs font-medium">/ month</span>
                  )}
                </div>

                <div className="border-t border-card-border/50 pt-6">
                  <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider block mb-4">What's Included</span>
                  <ul className="space-y-3.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start space-x-2 text-xs font-semibold text-text-main">
                        <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                {plan.name === 'Enterprise' ? (
                  <Link
                    to="/contact"
                    className="w-full block text-center py-3.5 rounded-xl border border-card-border font-semibold text-xs hover:bg-secondary/10 transition-colors"
                  >
                    {plan.cta}
                  </Link>
                ) : (
                  <Link
                    to="/register"
                    className={`w-full block text-center py-3.5 rounded-xl font-semibold text-xs transition-all ${
                      plan.popular
                        ? 'bg-secondary text-white hover:shadow-lg hover:shadow-blue-500/20'
                        : 'border border-card-border hover:bg-secondary/5'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
