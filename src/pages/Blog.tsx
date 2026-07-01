import { BookOpen, Calendar, User } from 'lucide-react';

export default function Blog() {
  const blogs = [
    {
      title: 'How AI Chatbots Reduce Support Overhead by 70%',
      desc: 'Discover the latest natural language workflows that help startups resolve customer queries without hiring additional reps.',
      date: 'June 28, 2026',
      author: 'Sarah Jenkins',
      category: 'AI Chatbot',
    },
    {
      title: 'Simplifying GST Filing with Automated Billing Engines',
      desc: 'A comprehensive checklist for SaaS founders to manage tax rules, generate compliant invoices, and sync with payment systems.',
      date: 'June 15, 2026',
      author: 'Rajiv Sharma',
      category: 'Billing',
    },
    {
      title: '5 CRM Pipeline Stages Every Growth Team Needs',
      desc: 'Optimize your sales velocity by structuring clear contact points, Proposal templates, and automated follow-up triggers.',
      date: 'May 30, 2026',
      author: 'David Mercer',
      category: 'CRM Suite',
    },
  ];

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-card-border glass mb-4">
            <BookOpen className="w-4 h-4 text-secondary" />
            <span className="text-xs font-semibold text-text-muted">AETHER JOURNAL</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Insights on Customer Operations & Growth
          </h1>
          <p className="text-text-muted text-base leading-relaxed">
            Read our guides on automating payments, structuring pipelines, and training AI support agents.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((post, idx) => (
            <div key={idx} className="glass border border-card-border rounded-3xl overflow-hidden flex flex-col justify-between hover:border-secondary transition-colors duration-300">
              <div className="p-6">
                <span className="px-2.5 py-0.5 rounded bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider">
                  {post.category}
                </span>
                <h3 className="text-lg font-bold text-text-main mt-4 mb-2 leading-snug">
                  {post.title}
                </h3>
                <p className="text-text-muted text-xs leading-relaxed mb-6">
                  {post.desc}
                </p>
              </div>

              <div className="p-6 border-t border-card-border/50 bg-secondary/[0.02] flex items-center justify-between text-[11px] text-text-muted">
                <div className="flex items-center space-x-2">
                  <User className="w-3.5 h-3.5" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
