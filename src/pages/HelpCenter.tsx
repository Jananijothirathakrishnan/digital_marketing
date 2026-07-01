import { HelpCircle, Search } from 'lucide-react';

export default function HelpCenter() {
  const faqs = [
    {
      q: 'How long does AI Chatbot training take?',
      a: 'Training takes less than 30 seconds. You can paste your documentation link or upload a PDF, and the chatbot will immediately absorb the context and start answering questions.',
    },
    {
      q: 'Does Aether support GST and international currencies?',
      a: 'Yes, our billing module automatically calculates local CGST/SGST in India and VAT/sales taxes internationally based on customer invoice details. We support payments in USD, INR, EUR, and more.',
    },
    {
      q: 'Can I integrate Aether with my existing CRM database?',
      a: 'Absolutely. Aether has robust API endpoints and custom webhook support that syncs directly with tools like HubSpot, Salesforce, and Slack.',
    },
    {
      q: 'Is there a limit to the number of leads I can track?',
      a: 'No, Aether offers unlimited contact and lead entries on all tiers, including our Starter plan. Limits only apply to seats/users and advanced automated analytics.',
    },
  ];

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-card-border glass mb-4">
            <HelpCircle className="w-4 h-4 text-indigo-500" />
            <span className="text-xs font-semibold text-text-muted">HELP & DOCUMENTATION</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-4">
            How Can We Help You Today?
          </h1>
          <p className="text-text-muted text-sm leading-relaxed">
            Search our knowledge base or browse common questions about CRM, automated invoicing, and chatbot training.
          </p>

          {/* Search bar */}
          <div className="mt-8 max-w-lg mx-auto relative">
            <input
              type="text"
              placeholder="Search help articles (e.g. 'Stripe integrations', 'GST setup')..."
              className="w-full px-5 py-3.5 pl-12 rounded-2xl border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-sm"
            />
            <Search className="w-5 h-5 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold mb-6 text-text-main">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 gap-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass border border-card-border p-6 rounded-2xl">
                <h3 className="font-bold text-sm text-text-main flex items-start">
                  <span className="text-secondary mr-2">Q:</span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-text-muted text-xs leading-relaxed mt-2.5 ml-5">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
