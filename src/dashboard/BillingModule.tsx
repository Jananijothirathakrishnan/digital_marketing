import { useState } from 'react';
import { Plus, Download, DollarSign, Wallet, AlertCircle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface Invoice {
  id: string;
  client: string;
  amount: number;
  tax: number;
  total: number;
  status: 'paid' | 'pending';
  date: string;
}

interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
}

export default function BillingModule() {
  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: '1', client: 'Acme Corp', amount: 45000, tax: 8100, total: 53100, status: 'paid', date: '2026-06-25' },
    { id: '2', client: 'Stripe API Partner', amount: 32000, tax: 5760, total: 37760, status: 'pending', date: '2026-06-28' },
    { id: '3', client: 'Razorpay Custom integration', amount: 15000, tax: 2700, total: 17700, status: 'paid', date: '2026-06-29' },
  ]);

  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', category: 'AWS Cloud Hosting', amount: 2400, date: '2026-06-01' },
    { id: '2', category: 'Google Workspace Licenses', amount: 480, date: '2026-06-05' },
    { id: '3', category: 'OpenAI API Token Usage', amount: 1250, date: '2026-06-12' },
  ]);

  // Invoice creator form state
  const [invClient, setInvClient] = useState('');
  const [invAmount, setInvAmount] = useState('');
  const [invTaxPercent, setInvTaxPercent] = useState('18'); // GST standard 18% default

  // Expense tracker state
  const [expCategory, setExpCategory] = useState('');
  const [expAmount, setExpAmount] = useState('');

  // Live calculations
  const calculateTotal = () => {
    const amt = parseFloat(invAmount) || 0;
    const taxP = parseFloat(invTaxPercent) || 0;
    const taxAmt = amt * (taxP / 100);
    return {
      tax: taxAmt,
      total: amt + taxAmt,
    };
  };

  const handleAddInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invClient || !invAmount) return;

    const amt = parseFloat(invAmount);
    const taxP = parseFloat(invTaxPercent);
    const taxAmt = amt * (taxP / 100);

    const newInv: Invoice = {
      id: Math.random().toString(),
      client: invClient,
      amount: amt,
      tax: taxAmt,
      total: amt + taxAmt,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
    };

    setInvoices((prev) => [newInv, ...prev]);
    setInvClient('');
    setInvAmount('');
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expCategory || !expAmount) return;

    const newExp: Expense = {
      id: Math.random().toString(),
      category: expCategory,
      amount: parseFloat(expAmount),
      date: new Date().toISOString().split('T')[0],
    };

    setExpenses((prev) => [newExp, ...prev]);
    setExpCategory('');
    setExpAmount('');
  };

  const totals = calculateTotal();

  // Profit Loss Chart Mock Data
  const plData = [
    { name: 'Jan', revenue: 24000, expenses: 8000 },
    { name: 'Feb', revenue: 32000, expenses: 9500 },
    { name: 'Mar', revenue: 45000, expenses: 12000 },
    { name: 'Apr', revenue: 48000, expenses: 14000 },
    { name: 'May', revenue: 61000, expenses: 16500 },
    { name: 'Jun', revenue: 92000, expenses: 18000 },
  ];

  return (
    <div className="space-y-8 text-left font-sans">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass border border-card-border p-6 rounded-2xl flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-accent/15 text-accent">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Total Revenue</span>
            <h3 className="text-2xl font-bold">
              ${invoices.filter((inv) => inv.status === 'paid').reduce((sum, inv) => sum + inv.total, 0).toLocaleString()}
            </h3>
          </div>
        </div>

        <div className="glass border border-card-border p-6 rounded-2xl flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-red-500/15 text-red-500">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">AWS & API Expenses</span>
            <h3 className="text-2xl font-bold">
              ${expenses.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}
            </h3>
          </div>
        </div>

        <div className="glass border border-card-border p-6 rounded-2xl flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-yellow-500/15 text-yellow-500">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Pending Invoices</span>
            <h3 className="text-2xl font-bold">
              ${invoices.filter((inv) => inv.status === 'pending').reduce((sum, inv) => sum + inv.total, 0).toLocaleString()}
            </h3>
          </div>
        </div>
      </div>

      {/* Visual Analytics */}
      <div className="glass border border-card-border p-6 rounded-2xl space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-base font-bold text-text-main">Profit & Loss Chart</h3>
          <span className="text-xs text-text-muted">Last 6 Months (Consolidated)</span>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={plData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} tickLine={false} />
              <YAxis stroke="#9ca3af" fontSize={10} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" name="Revenue" />
              <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Invoice Creator Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Creator Form */}
        <div className="glass border border-card-border p-6 rounded-2xl space-y-6">
          <div>
            <h3 className="text-base font-bold text-text-main">Invoice Creator</h3>
            <p className="text-text-muted text-xs">Fill details to calculate tax/GST and generate invoice.</p>
          </div>

          <form onSubmit={handleAddInvoice} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-text-muted mb-1.5">Billed To (Client)</label>
              <input
                type="text"
                required
                placeholder="Client Name or Company"
                value={invClient}
                onChange={(e) => setInvClient(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1.5">Base Amount ($)</label>
                <input
                  type="number"
                  required
                  placeholder="Base Price"
                  value={invAmount}
                  onChange={(e) => setInvAmount(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1.5">GST / Tax (%)</label>
                <input
                  type="number"
                  required
                  placeholder="Tax Percentage"
                  value={invTaxPercent}
                  onChange={(e) => setInvTaxPercent(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
                />
              </div>
            </div>

            {/* Calculations preview */}
            <div className="p-4 rounded-xl bg-slate-900/10 dark:bg-slate-950/20 border border-card-border space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-text-muted">Subtotal</span>
                <span>${(parseFloat(invAmount) || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">GST / Tax Amount ({invTaxPercent}%)</span>
                <span>${totals.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold border-t border-card-border/50 pt-2 text-text-main">
                <span>Total Amount Due</span>
                <span>${totals.total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-secondary text-white font-semibold text-xs flex items-center justify-center space-x-1 hover:brightness-105"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Generate Invoices</span>
            </button>
          </form>
        </div>

        {/* Invoice List & History */}
        <div className="glass border border-card-border p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-text-main mb-4">Invoice Ledger</h3>
            <div className="space-y-3.5">
              {invoices.map((inv) => (
                <div key={inv.id} className="p-4 rounded-xl bg-background/50 border border-card-border flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold">{inv.client}</div>
                    <div className="text-[10px] text-text-muted mt-0.5">{inv.date}</div>
                  </div>
                  <div className="text-right flex items-center space-x-3">
                    <div>
                      <div className="font-bold">${inv.total.toFixed(2)}</div>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                        inv.status === 'paid' ? 'bg-accent/20 text-accent' : 'bg-yellow-500/20 text-yellow-500'
                      }`}>
                        {inv.status}
                      </span>
                    </div>
                    <button
                      className="p-1.5 rounded hover:bg-secondary/15 text-text-muted hover:text-secondary transition-colors"
                      title="Download PDF"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Expense Tracker Layout */}
      <div className="glass border border-card-border p-6 rounded-2xl space-y-6">
        <div>
          <h3 className="text-base font-bold text-text-main">Expense logs</h3>
          <p className="text-text-muted text-xs">Reconcile cloud bills and service invoices.</p>
        </div>

        <form onSubmit={handleAddExpense} className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/10 dark:bg-slate-950/15 p-4 rounded-xl border border-card-border">
          <input
            type="text"
            required
            placeholder="Expense Category / Details"
            value={expCategory}
            onChange={(e) => setExpCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
          />
          <input
            type="number"
            required
            placeholder="Amount ($)"
            value={expAmount}
            onChange={(e) => setExpAmount(e.target.value)}
            className="px-3 py-2 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-secondary text-xs"
          />
          <button
            type="submit"
            className="py-2 rounded-lg bg-red-500 text-white font-semibold text-xs flex items-center justify-center space-x-1 hover:brightness-105"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Expense log</span>
          </button>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {expenses.map((exp) => (
            <div key={exp.id} className="p-4 rounded-xl bg-background/50 border border-card-border flex justify-between items-center text-xs">
              <div>
                <div className="font-bold text-text-main">{exp.category}</div>
                <div className="text-[10px] text-text-muted mt-0.5">{exp.date}</div>
              </div>
              <span className="font-bold text-red-500">-${exp.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
