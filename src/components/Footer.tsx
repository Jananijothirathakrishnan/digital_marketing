import { Link } from 'react-router-dom';
import { Sparkles, MessageSquare, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass border-t border-card-border pt-16 pb-8 relative overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-secondary/10 glow-blob" />
      <div className="absolute -bottom-40 -right-40 w-80 h-80 rounded-full bg-accent/10 glow-blob" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Company Bio */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-secondary to-accent flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-text-main via-secondary to-accent bg-clip-text text-transparent">
                Aether
              </span>
            </Link>
            <p className="text-text-muted text-sm max-w-sm mb-6 leading-relaxed">
              Automate customer interactions, optimize payment cycles, and scale sales pipelines using a single, cohesive business operations suite. Built for high-growth teams.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-text-muted hover:text-secondary transition-colors" aria-label="X (formerly Twitter)">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="text-text-muted hover:text-secondary transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/></svg>
              </a>
              <a href="#" className="text-text-muted hover:text-secondary transition-colors" aria-label="GitHub">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              </a>
              <a href="#" className="text-text-muted hover:text-secondary transition-colors"><MessageSquare className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links: Products */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-text-main">Products</h3>
            <ul className="space-y-2">
              <li><Link to="/crm" className="text-text-muted hover:text-secondary text-sm transition-colors">CRM Suite</Link></li>
              <li><Link to="/billing" className="text-text-muted hover:text-secondary text-sm transition-colors">Smart Billing</Link></li>
              <li><Link to="/chatbot" className="text-text-muted hover:text-secondary text-sm transition-colors">AI Assistant</Link></li>
              <li><Link to="/pricing" className="text-text-muted hover:text-secondary text-sm transition-colors">Pricing Plans</Link></li>
            </ul>
          </div>

          {/* Links: Resources */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-text-main">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/help" className="text-text-muted hover:text-secondary text-sm transition-colors">Help Center</Link></li>
              <li><Link to="/blog" className="text-text-muted hover:text-secondary text-sm transition-colors">Blog & Guides</Link></li>
              <li><a href="#" className="text-text-muted hover:text-secondary text-sm transition-colors">API Docs</a></li>
              <li><a href="#" className="text-text-muted hover:text-secondary text-sm transition-colors">Status Page</a></li>
            </ul>
          </div>

          {/* Links: Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-text-main">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-text-muted">
                <Mail className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>support@aether.io</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-text-muted">
                <Phone className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>+1 (555) 019-2834</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-text-muted">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>One Infinite Loop, Cupertino, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-card-border pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-text-muted">
          <p>© {new Date().getFullYear()} Aether Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-secondary transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
