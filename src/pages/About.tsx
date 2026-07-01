import { Sparkles, Users, Award, Shield, Target } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Customer Excellence',
      desc: 'Everything we design is geared toward saving operational minutes for our customers.',
      icon: <Users className="w-5 h-5 text-blue-500" />,
    },
    {
      title: 'Security First',
      desc: 'We store business invoices and CRM databases with bank-grade encryption layers.',
      icon: <Shield className="w-5 h-5 text-accent" />,
    },
    {
      title: 'Reliability Always',
      desc: 'Our servers operate with a 99.9% uptime guarantee, powering critical transactions.',
      icon: <Award className="w-5 h-5 text-indigo-500" />,
    },
    {
      title: 'Constant Innovation',
      desc: 'We leverage AI models to automate manual overhead and simplify SaaS operations.',
      icon: <Target className="w-5 h-5 text-red-500" />,
    },
  ];

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-secondary/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-card-border glass mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs font-semibold text-text-muted">OUR STORY</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Simplifying Modern SaaS Operations
          </h1>
          <p className="text-text-muted text-base sm:text-lg leading-relaxed">
            At Aether, we build unified software that connects customer pipelines, billing modules, and support systems in a single cohesive workspace.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6 text-left">
            <h2 className="text-3xl font-bold tracking-tight">Our Mission</h2>
            <p className="text-text-muted text-sm leading-relaxed">
              Founded in 2024, Aether was created to solve the fragmented workflow problems faced by technology startups and businesses. Instead of stitching together separate systems for CRM, billing, and chatbots, we offer an all-in-one suite that is beautifully designed, extremely fast, and highly secure.
            </p>
            <p className="text-text-muted text-sm leading-relaxed">
              Today, Aether supports over 10,000 growing companies worldwide, processing millions in invoices, and resolving millions of customer queries automatically.
            </p>
          </div>
          <div className="glass border border-card-border p-8 rounded-3xl relative overflow-hidden bg-gradient-to-tr from-secondary/5 to-accent/5">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-secondary">10K+</h3>
                <p className="text-xs text-text-muted mt-1 uppercase font-bold">Businesses Served</p>
              </div>
              <div className="text-center p-4">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-accent">₹100M+</h3>
                <p className="text-xs text-text-muted mt-1 uppercase font-bold">Invoices Processed</p>
              </div>
              <div className="text-center p-4">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-indigo-500">95%</h3>
                <p className="text-xs text-text-muted mt-1 uppercase font-bold">Bot CSAT Rating</p>
              </div>
              <div className="text-center p-4">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-red-500">99.9%</h3>
                <p className="text-xs text-text-muted mt-1 uppercase font-bold">Uptime SLA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Values We Live By</h2>
          <p className="text-text-muted max-w-md mx-auto text-sm">
            Core principles that guide our product engineering, security protocols, and support lines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {values.map((val, idx) => (
            <div key={idx} className="glass border border-card-border p-6 rounded-3xl hover:border-secondary transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-background border border-card-border flex items-center justify-center mb-4">
                {val.icon}
              </div>
              <h3 className="font-bold text-sm text-text-main mb-2">{val.title}</h3>
              <p className="text-text-muted text-xs leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
