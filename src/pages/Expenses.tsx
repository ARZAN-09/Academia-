import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input, Select } from '../components/ui/Input';
import { Plus, Trash2, TrendingDown, Wallet, PieChart as PieIcon, BarChart3, Tag, Calendar as CalendarIcon, Type } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { format, startOfDay, startOfWeek, startOfMonth, isSameDay, isSameWeek, isSameMonth, parseISO } from 'date-fns';
import { ExpenseChart } from '../components/charts/ExpenseChart';
import { TrendChart } from '../components/charts/TrendChart';

const Expenses = () => {
  const { expenses, addExpense, deleteExpense, currency } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'day' | 'week' | 'month'>('week');

  const currencySymbols = {
    USD: '$',
    INR: '₹',
    EUR: '€',
    GBP: '£',
  };

  const symbol = currencySymbols[currency];

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: format(new Date(), 'yyyy-MM-dd'),
  });

  const categories = ['Food', 'Transport', 'Books', 'Subscriptions', 'Entertainment', 'Rent', 'Other'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addExpense({
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      amount: parseFloat(formData.amount),
      category: formData.category as any,
    });
    setIsModalOpen(false);
    setFormData({
      title: '',
      amount: '',
      category: 'Food',
      date: format(new Date(), 'yyyy-MM-dd'),
    });
  };

  const filteredExpenses = useMemo(() => {
    const now = new Date();
    return expenses.filter((e) => {
      const date = parseISO(e.date);
      if (activeTab === 'day') return isSameDay(date, now);
      if (activeTab === 'week') return isSameWeek(date, now);
      if (activeTab === 'month') return isSameMonth(date, now);
      return true;
    });
  }, [expenses, activeTab]);

  const totalSpent = filteredExpenses.reduce((acc, curr) => acc + curr.amount, 0);

  const expenseData = Object.entries(
    filteredExpenses.reduce((acc: any, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {})
  ).map(([category, amount]) => ({ category, amount: amount as number }));

  // Trend data for the chart
  const trendData = useMemo(() => {
    const dataMap: Record<string, number> = {};
    filteredExpenses.forEach(e => {
      const label = activeTab === 'day' ? format(parseISO(e.date), 'HH:00') : format(parseISO(e.date), 'MMM d');
      dataMap[label] = (dataMap[label] || 0) + e.amount;
    });
    return Object.entries(dataMap)
      .map(([date, value]) => ({ date, value }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredExpenses, activeTab]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Expenses</h1>
        <Button size="sm" className="gap-2 rounded-xl" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Expense
        </Button>
      </header>

      <div className="flex p-1 bg-zinc-900 rounded-2xl border border-zinc-800">
        {(['day', 'week', 'month'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
              activeTab === tab
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <Card className="bg-indigo-600/10 border-indigo-500/20 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-zinc-400 uppercase tracking-wider mb-1">Total {activeTab} Spending</p>
            <h2 className="text-3xl font-bold text-zinc-100">{symbol}{totalSpent.toFixed(2)}</h2>
          </div>
          <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center">
            <TrendingDown className="w-6 h-6 text-indigo-500" />
          </div>
        </div>
      </Card>

      {filteredExpenses.length > 0 && (
        <div className="space-y-4">
          <Card className="bg-zinc-900/30">
            <CardHeader className="flex flex-row items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-500" />
              <CardTitle className="text-sm">Spending Trend</CardTitle>
            </CardHeader>
            <TrendChart data={trendData} />
          </Card>

          <Card className="bg-zinc-900/30">
            <CardHeader className="flex flex-row items-center gap-2">
              <PieIcon className="w-4 h-4 text-indigo-500" />
              <CardTitle className="text-sm">Category Breakdown</CardTitle>
            </CardHeader>
            <div className="px-2">
              <ExpenseChart data={expenseData} />
            </div>
          </Card>
        </div>
      )}

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider ml-1">Transactions</h3>
        {filteredExpenses.length > 0 ? (
          filteredExpenses
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((expense) => (
              <Card key={expense.id} className="p-3">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
                    <Wallet className="w-5 h-5 text-zinc-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-zinc-100">{expense.title}</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-zinc-500">{expense.date}</span>
                      <Badge variant="default" className="text-[8px]">{expense.category}</Badge>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <p className="text-sm font-bold text-red-500">-{symbol}{expense.amount.toFixed(2)}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2 text-[10px] text-zinc-600 hover:text-red-500 gap-1"
                      onClick={() => deleteExpense(expense.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>
            ))
        ) : (
          <div className="text-center py-12 text-zinc-500">
            No expenses recorded for this {activeTab}.
          </div>
        )}
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Expense">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Title"
            placeholder="e.g. Lunch at Cafeteria"
            icon={Type}
            required
            value={formData.title}
            onChange={(e: any) => setFormData({ ...formData, title: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label={`Amount (${symbol})`}
              type="number"
              step="0.01"
              icon={Wallet}
              required
              value={formData.amount}
              onChange={(e: any) => setFormData({ ...formData, amount: e.target.value })}
            />
            <Input
              label="Date"
              type="date"
              icon={CalendarIcon}
              required
              value={formData.date}
              onChange={(e: any) => setFormData({ ...formData, date: e.target.value })}
            />
          </div>
          <Select
            label="Category"
            value={formData.category}
            onChange={(e: any) => setFormData({ ...formData, category: e.target.value })}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </Select>
          <Button type="submit" className="w-full mt-4 gap-2 rounded-xl">
            <Plus className="w-4 h-4" />
            Add Expense
          </Button>
        </form>
      </Modal>
    </motion.div>
  );
};

export default Expenses;
