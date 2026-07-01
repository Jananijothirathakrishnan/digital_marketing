import { useState } from 'react';
import { Plus, ArrowRight } from 'lucide-react';

interface Deal {
  id: string;
  company: string;
  contact: string;
  value: number;
  stage: 'lead' | 'contacted' | 'proposal' | 'won';
}

interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  deals: number;
}

export default function CRMModule() {
  // Kanban deals state
  const [deals, setDeals] = useState<Deal[]>([
    { id: '1', company: 'Acme Corp', contact: 'John Carter', value: 45000, stage: 'lead' },
    { id: '2', company: 'Stripe API Partner', contact: 'Elon Musk', value: 32000, stage: 'contacted' },
    { id: '3', company: 'Razorpay Custom integration', contact: 'Harshil Mathur', value: 15000, stage: 'proposal' },
    { id: '4', company: 'Slack Corporate License', contact: 'Stewart Butterfield', value: 68000, stage: 'won' },
    { id: '5', company: 'HackerNews Sponsor', contact: 'Paul Graham', value: 12000, stage: 'lead' },
  ]);

  // Customer database state
  const [customers, setCustomers] = useState<Customer[]>([
    { id: '1', name: 'John Carter', email: 'john@acme.com', company: 'Acme Corp', deals: 1 },
    { id: '2', name: 'Elon Musk', email: 'elon@stripe.com', company: 'Stripe Inc', deals: 1 },
    { id: '3', name: 'Harshil Mathur', email: 'harshil@razorpay.com', company: 'Razorpay Ltd', deals: 1 },
    { id: '4', name: 'Stewart Butterfield', email: 'stewart@slack.com', company: 'Slack Technologies', deals: 1 },
  ]);

  // Add Customer modal / form state
  const [newCustName, setNewCustName] = useState('');
  const [newCustEmail, setNewCustEmail] = useState('');
  const [newCustCompany, setNewCustCompany] = useState('');

  // Add Deal state
  const [newDealCompany, setNewDealCompany] = useState('');
  const [newDealValue, setNewDealValue] = useState('');

  // Move deal stage
  const moveDeal = (dealId: string, nextStage: 'lead' | 'contacted' | 'proposal' | 'won') => {
    setDeals((prev) =>
      prev.map((deal) => (deal.id === dealId ? { ...deal, stage: nextStage } : deal))
    );
  };

  // Add customer submission
  const addCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName || !newCustEmail || !newCustCompany) return;

    const newCust: Customer = {
      id: Math.random().toString(),
      name: newCustName,
      email: newCustEmail,
      company: newCustCompany,
      deals: 0,
    };

    setCustomers((prev) => [newCust, ...prev]);
    setNewCustName('');
    setNewCustEmail('');
    setNewCustCompany('');
  };

  // Add deal submission
  const addDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDealCompany || !newDealValue) return;

    const newDeal: Deal = {
      id: Math.random().toString(),
      company: newDealCompany,
      contact: 'Assigned Representative',
      value: parseFloat(newDealValue),
      stage: 'lead',
    };

    setDeals((prev) => [...prev, newDeal]);
    setNewDealCompany('');
    setNewDealValue('');
  };

  return (
    <div className="space-y-8 text-left font-sans">
      {/* Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass border border-card-border p-6 rounded-2xl">
          <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Total Pipeline</span>
          <h2 className="text-3xl font-bold">
            ${deals.reduce((sum, d) => sum + d.value, 0).toLocaleString()}
          </h2>
          <span className="text-xs text-text-muted mt-1 block">Across {deals.length} active deals</span>
        </div>
        <div className="glass border border-card-border p-6 rounded-2xl">
          <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Deals Won</span>
          <h2 className="text-3xl font-bold text-accent">
            ${deals.filter((d) => d.stage === 'won').reduce((sum, d) => sum + d.value, 0).toLocaleString()}
          </h2>
          <span className="text-xs text-accent font-semibold block mt-1">Ready for Automated Invoicing</span>
        </div>
        <div className="glass border border-card-border p-6 rounded-2xl">
          <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block mb-1">Total Contacts</span>
          <h2 className="text-3xl font-bold text-secondary">{customers.length}</h2>
          <span className="text-xs text-text-muted mt-1 block">In your unified database</span>
        </div>
      </div>

      {/* Kanban Pipeline Panel */}
      <div className="glass border border-card-border p-6 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-text-main">Sales Kanban Board</h3>
            <p className="text-text-muted text-xs">Click arrows to advance pipeline stages.</p>
          </div>
          {/* Quick Deal Addition */}
          <form onSubmit={addDeal} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              required
              placeholder="Deal Company"
              value={newDealCompany}
              onChange={(e) => setNewDealCompany(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
            />
            <input
              type="number"
              required
              placeholder="Value ($)"
              value={newDealValue}
              onChange={(e) => setNewDealValue(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs w-28"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-secondary text-white font-semibold text-xs flex items-center space-x-1 hover:brightness-105"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Deal</span>
            </button>
          </form>
        </div>

        {/* Board Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
          {/* Column: Lead */}
          <div className="p-4 rounded-xl bg-slate-900/10 dark:bg-slate-950/20 border border-card-border space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-card-border/50">
              <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Leads</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 font-bold">
                {deals.filter((d) => d.stage === 'lead').length}
              </span>
            </div>
            {deals
              .filter((d) => d.stage === 'lead')
              .map((d) => (
                <div key={d.id} className="p-4 rounded-xl bg-background border border-card-border space-y-2.5 shadow-sm">
                  <div className="text-xs font-bold">{d.company}</div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-text-muted font-medium">${d.value.toLocaleString()}</span>
                    <button
                      onClick={() => moveDeal(d.id, 'contacted')}
                      className="p-1 rounded bg-secondary/10 hover:bg-secondary text-secondary hover:text-white transition-colors"
                      title="Move to Contacted"
                    >
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {/* Column: Contacted */}
          <div className="p-4 rounded-xl bg-slate-900/10 dark:bg-slate-950/20 border border-card-border space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-card-border/50">
              <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Contacted</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500 font-bold">
                {deals.filter((d) => d.stage === 'contacted').length}
              </span>
            </div>
            {deals
              .filter((d) => d.stage === 'contacted')
              .map((d) => (
                <div key={d.id} className="p-4 rounded-xl bg-background border border-card-border space-y-2.5 shadow-sm">
                  <div className="text-xs font-bold">{d.company}</div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-text-muted font-medium">${d.value.toLocaleString()}</span>
                    <button
                      onClick={() => moveDeal(d.id, 'proposal')}
                      className="p-1 rounded bg-secondary/10 hover:bg-secondary text-secondary hover:text-white transition-colors"
                      title="Move to Proposal"
                    >
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {/* Column: Proposal */}
          <div className="p-4 rounded-xl bg-slate-900/10 dark:bg-slate-950/20 border border-card-border space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-card-border/50">
              <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Proposal</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 font-bold">
                {deals.filter((d) => d.stage === 'proposal').length}
              </span>
            </div>
            {deals
              .filter((d) => d.stage === 'proposal')
              .map((d) => (
                <div key={d.id} className="p-4 rounded-xl bg-background border border-card-border space-y-2.5 shadow-sm">
                  <div className="text-xs font-bold">{d.company}</div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-text-muted font-medium">${d.value.toLocaleString()}</span>
                    <button
                      onClick={() => moveDeal(d.id, 'won')}
                      className="p-1 rounded bg-secondary/10 hover:bg-secondary text-secondary hover:text-white transition-colors"
                      title="Mark Won"
                    >
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {/* Column: Won */}
          <div className="p-4 rounded-xl bg-slate-900/10 dark:bg-slate-950/20 border border-card-border space-y-3">
            <div className="flex justify-between items-center pb-2 border-b border-card-border/50">
              <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Won</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 font-bold">
                {deals.filter((d) => d.stage === 'won').length}
              </span>
            </div>
            {deals
              .filter((d) => d.stage === 'won')
              .map((d) => (
                <div key={d.id} className="p-4 rounded-xl bg-background border border-accent/20 space-y-2.5 shadow-sm relative overflow-hidden bg-gradient-to-tr from-accent/5 to-transparent">
                  <div className="text-xs font-bold text-text-main">{d.company}</div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-accent font-bold">${d.value.toLocaleString()}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-accent/20 text-accent font-bold">Won</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Customer Directory Table */}
      <div className="glass border border-card-border p-6 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-text-main">Unified Customer Directory</h3>
            <p className="text-text-muted text-xs">Search, review contacts, or add a customer to database.</p>
          </div>
        </div>

        {/* Add Customer Form */}
        <form onSubmit={addCustomer} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-900/10 dark:bg-slate-950/15 p-4 rounded-xl border border-card-border">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={newCustName}
            onChange={(e) => setNewCustName(e.target.value)}
            className="px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
          />
          <input
            type="email"
            required
            placeholder="Email Address"
            value={newCustEmail}
            onChange={(e) => setNewCustEmail(e.target.value)}
            className="px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
          />
          <input
            type="text"
            required
            placeholder="Company Name"
            value={newCustCompany}
            onChange={(e) => setNewCustCompany(e.target.value)}
            className="px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
          />
          <button
            type="submit"
            className="py-2 rounded-lg bg-secondary text-white font-semibold text-xs flex items-center justify-center space-x-1 hover:brightness-105"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Customer</span>
          </button>
        </form>

        {/* Customer Directory List */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-card-border text-text-muted uppercase tracking-wider">
                <th className="pb-3 font-bold">Contact Name</th>
                <th className="pb-3 font-bold">Email</th>
                <th className="pb-3 font-bold">Company</th>
                <th className="pb-3 font-bold">Active Deals</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((cust) => (
                <tr key={cust.id} className="border-b border-card-border/50">
                  <td className="py-3.5 font-bold flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-[10px]">
                      {cust.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <span>{cust.name}</span>
                  </td>
                  <td className="py-3.5 text-text-muted">{cust.email}</td>
                  <td className="py-3.5 font-semibold">{cust.company}</td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded bg-secondary/15 text-secondary font-bold">
                      {cust.deals}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
