import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, User, Bot, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
  isCustomForm?: boolean;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', email: '', phone: '', company: '', dateTime: '', submitted: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialGreeting = "Hi! I'm Aether's AI agent. I can answer your questions, show you our pricing plans, or schedule a demo. How can I help you today?";

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: '1',
          sender: 'bot',
          text: initialGreeting,
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const suggestionChips = [
    { label: '💰 View Pricing Plans', action: 'pricing' },
    { label: '📅 Book a Live Demo', action: 'demo' },
    { label: '⚡ Key Features', action: 'features' },
    { label: '🔒 Security & Compliance', action: 'security' },
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // User Message
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let botResponse = '';
      let isForm = false;
      const lower = text.toLowerCase();

      if (lower.includes('pricing') || lower.includes('cost') || lower.includes('plans')) {
        botResponse = "We have 3 plans: Starter ($29/mo), Professional ($79/mo), and Enterprise (Custom). The Professional plan is our most popular and includes workflow automation and analytics. You can view full details on our /pricing page!";
      } else if (lower.includes('demo') || lower.includes('book') || lower.includes('schedule')) {
        botResponse = "I can definitely help book a demo for you! Please provide your name and business email below so our solutions engineer can reach out.";
        isForm = true;
      } else if (lower.includes('features') || lower.includes('crm') || lower.includes('billing')) {
        botResponse = "Aether combines robust Sales CRM (lead pipeline, calendar), Automated Invoicing/Billing with GST, and this advanced AI Chatbot in a single dashboard to speed up your operations by 50%!";
      } else if (lower.includes('security') || lower.includes('safe') || lower.includes('gdpr')) {
        botResponse = "Aether utilizes enterprise-grade AES-256 encryption, SOC 2 compliance, and is fully GDPR & HIPAA compliant to ensure your customer data is safe.";
      } else {
        botResponse = "Thanks for asking! We're here to help. You can also start a 14-day free trial on the homepage without entering any credit card details.";
      }

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'bot',
          text: botResponse,
          timestamp: new Date(),
          isCustomForm: isForm,
        },
      ]);
    }, 1200);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, phone, company, dateTime } = leadForm;

    // Client-side validations
    if (!name || !email || !phone || !company || !dateTime) {
      setBookingError('All fields are required.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setBookingError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setBookingError('');

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, company, dateTime }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Server rejected booking request.');
      }

      setLeadForm((prev) => ({ ...prev, submitted: true }));
      
      // Output Success Message in chat stream
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'bot',
          text: `Demo Confirmed! Thank you, ${name}. Your live slot for ${dateTime} has been booked. Confirmation emails have been dispatched to ${email}.`,
          timestamp: new Date(),
        },
      ]);
    } catch (err: any) {
      console.error('[Booking Error]', err);
      setBookingError(err.message || 'Connection error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="w-96 h-[500px] mb-4 glass rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-card-border"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-secondary to-accent px-6 py-4 flex items-center justify-between shadow-md">
              <div className="flex items-center space-x-3 text-white">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                  <Sparkles className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Aether Support</h4>
                  <p className="text-xs text-white/80">Online • AI Agent</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start space-x-2 ${
                    msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      msg.sender === 'user'
                        ? 'bg-secondary text-white'
                        : 'bg-accent/20 text-accent dark:bg-accent/10'
                    }`}
                  >
                    {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  <div className="max-w-[75%]">
                    <div
                      className={`p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-secondary text-white rounded-tr-none'
                          : 'glass border border-card-border text-text-main rounded-tl-none'
                      }`}
                    >
                      {msg.text}

                      {/* Display custom booking form if requested */}
                      {msg.isCustomForm && !leadForm.submitted && (
                        <form onSubmit={handleFormSubmit} className="mt-3 space-y-2 text-text-main">
                          <input
                            type="text"
                            placeholder="Your Name"
                            value={leadForm.name}
                            onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                            required
                            disabled={isSubmitting}
                            className="w-full px-3 py-1.5 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
                          />
                          <input
                            type="email"
                            placeholder="Work Email"
                            value={leadForm.email}
                            onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                            required
                            disabled={isSubmitting}
                            className="w-full px-3 py-1.5 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
                          />
                          <input
                            type="tel"
                            placeholder="Phone Number"
                            value={leadForm.phone}
                            onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                            required
                            disabled={isSubmitting}
                            className="w-full px-3 py-1.5 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Company Name"
                            value={leadForm.company}
                            onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })}
                            required
                            disabled={isSubmitting}
                            className="w-full px-3 py-1.5 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
                          />
                          <input
                            type="datetime-local"
                            value={leadForm.dateTime}
                            onChange={(e) => setLeadForm({ ...leadForm, dateTime: e.target.value })}
                            required
                            disabled={isSubmitting}
                            className="w-full px-3 py-1.5 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
                          />

                          {bookingError && (
                            <div className="text-[10px] text-red-500 font-bold bg-red-500/10 border border-red-500/20 px-2 py-1 rounded">
                              {bookingError}
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-2 rounded-lg bg-accent text-white font-semibold text-xs flex items-center justify-center space-x-1 hover:brightness-105 disabled:opacity-50 transition-all"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{isSubmitting ? 'Booking Demo...' : 'Schedule Live Demo'}</span>
                          </button>
                        </form>
                      )}
                    </div>
                    <span className="text-[10px] text-text-muted mt-1 block px-1">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start space-x-2">
                  <div className="w-7 h-7 rounded-full bg-accent/20 text-accent flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="glass border border-card-border p-3 rounded-2xl rounded-tl-none flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2.5 h-2.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2.5 h-2.5 bg-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Chip options */}
            {messages.length === 1 && !isTyping && (
              <div className="px-4 py-2 flex flex-wrap gap-1.5 border-t border-card-border/50">
                {suggestionChips.map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => handleSend(chip.label)}
                    className="text-xs px-2.5 py-1 rounded-full border border-card-border hover:bg-secondary/10 hover:border-secondary transition-colors text-text-main"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <div className="p-3 border-t border-card-border bg-background/50 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Ask about features, pricing..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
                className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-sm px-2 text-text-main"
              />
              <button
                onClick={() => handleSend(inputValue)}
                disabled={!inputValue.trim()}
                className="p-2 rounded-xl bg-secondary text-white hover:shadow-md hover:shadow-blue-500/20 disabled:opacity-50 disabled:hover:shadow-none transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-secondary to-accent flex items-center justify-center shadow-xl shadow-blue-500/25 relative group"
        aria-label="Open support chat"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-secondary to-accent blur-md opacity-50 group-hover:opacity-80 transition-opacity" />
        {isOpen ? (
          <X className="w-6 h-6 text-white relative z-10" />
        ) : (
          <MessageSquare className="w-6 h-6 text-white relative z-10" />
        )}
      </motion.button>
    </div>
  );
}
