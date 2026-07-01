import { useState } from 'react';
import { MapPin, Sparkles, Send, Check } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', company: '', email: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Glows */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-secondary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Contact Form */}
          <div className="glass border border-card-border p-8 sm:p-10 rounded-3xl text-left flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-card-border glass mb-4">
                <Sparkles className="w-4 h-4 text-accent animate-pulse" />
                <span className="text-xs font-semibold text-text-muted">TALK TO US</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight mb-4">Connect With Our Team</h2>
              <p className="text-text-muted text-sm leading-relaxed mb-8">
                Have questions about pricing, API integrations, or onboarding details? Send us a message and we'll reply within 1 hour.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-accent/15 border border-accent text-center space-y-3 animate-in fade-in duration-300">
                  <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-text-main text-sm">Message Sent Successfully!</h3>
                  <p className="text-xs text-text-muted leading-relaxed">
                    Thank you, {form.name}. A solutions engineer will reach out to you via {form.email} shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-text-muted mb-1.5">Full Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-text-muted mb-1.5">Business Name</label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-sm"
                        placeholder="Acme Corp"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-text-muted mb-1.5">Work Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-sm"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-text-muted mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-sm"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-text-muted mb-1.5">Message</label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2.5 rounded-xl border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-sm"
                      placeholder="Tell us about your team size, CRM needs, or billing requirements..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-secondary text-white font-semibold text-sm hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Submit Enquiry</span>
                    <Send className="w-4.5 h-4.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Interactive Illustration */}
          <div className="glass border border-card-border rounded-3xl p-8 sm:p-10 text-left flex flex-col justify-between relative overflow-hidden bg-slate-900/10 dark:bg-slate-950/20">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-text-main">Office Locations</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                Connect with our local country operations teams directly or visit our headquarters.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3.5 text-sm">
                  <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-text-main">San Francisco HQ</div>
                    <p className="text-text-muted text-xs mt-0.5">42 Market St, Suite 100, San Francisco, CA</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3.5 text-sm">
                  <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-text-main">Bengaluru Hub</div>
                    <p className="text-text-muted text-xs mt-0.5">102 Outer Ring Rd, Indiranagar, Bengaluru, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Interactive Office Illustration using overlapping floating mockup cards */}
            <div className="mt-12 h-44 relative bg-slate-950/25 rounded-2xl border border-card-border overflow-hidden p-4 flex items-center justify-center">
              {/* Overlapping glass cards */}
              <div className="absolute w-44 p-3 glass border border-card-border rounded-xl shadow-lg left-4 top-4 rotate-[-4deg] animate-float">
                <span className="text-[9px] uppercase font-bold text-secondary">Billing</span>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-xs font-bold">$12,400</span>
                  <span className="text-[8px] px-1.5 py-0.5 rounded bg-accent/20 text-accent font-bold">PAID</span>
                </div>
              </div>

              <div className="absolute w-48 p-3 glass border border-card-border rounded-xl shadow-xl right-4 bottom-4 rotate-[6deg] animate-float-delayed">
                <span className="text-[9px] uppercase font-bold text-accent">Active Chat</span>
                <p className="text-[10px] text-text-main font-semibold mt-1">AI bot replying to John...</p>
              </div>

              <div className="p-3 bg-secondary/15 rounded-xl border border-secondary text-center text-xs font-bold text-secondary relative z-10">
                Aether Suite Connected
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
