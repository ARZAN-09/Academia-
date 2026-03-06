import React from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { AttendanceChart } from '../components/charts/AttendanceChart';
import { ExpenseChart } from '../components/charts/ExpenseChart';
import { TrendChart } from '../components/charts/TrendChart';
import { Badge } from '../components/ui/Badge';
import { Calendar, Wallet, CheckCircle2, BookOpen } from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
  const { schedule, attendance, expenses, tasks, user, currency } = useAppStore();

  const currencySymbols = {
    USD: '$',
    INR: '₹',
    EUR: '€',
    GBP: '£',
  };

  const symbol = currencySymbols[currency];

  const today = format(new Date(), 'EEEE');
  const todaysClasses = schedule.filter(c => c.day === today);
  const pendingTasks = tasks.filter(t => !t.completed);
  
  const totalAttendance = attendance.reduce((acc, curr) => {
    acc.total += curr.totalClasses;
    acc.attended += curr.attendedClasses;
    return acc;
  }, { total: 0, attended: 0 });

  const attendancePercentage = totalAttendance.total > 0 
    ? Math.round((totalAttendance.attended / totalAttendance.total) * 100) 
    : 0;

  const monthlyExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const expenseData = Object.entries(
    expenses.reduce((acc: any, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {})
  ).map(([category, amount]) => ({ category, amount: amount as number }));

  const attendanceData = [
    { name: 'Attended', value: totalAttendance.attended, color: '#6366f1' },
    { name: 'Missed', value: totalAttendance.total - totalAttendance.attended, color: '#27272a' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Hey, {user?.name?.split(' ')[0] || 'Student'}! 👋</h1>
          <p className="text-zinc-500 text-sm">Here's what's happening today.</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center">
          <span className="text-indigo-500 font-bold uppercase">{user?.name?.charAt(0) || 'U'}</span>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-indigo-600/10 border-indigo-500/20">
          <div className="flex flex-col gap-1">
            <Calendar className="w-5 h-5 text-indigo-500 mb-1" />
            <span className="text-2xl font-bold text-zinc-100">{todaysClasses.length}</span>
            <span className="text-xs text-zinc-400">Classes Today</span>
          </div>
        </Card>
        <Card className="bg-emerald-600/10 border-emerald-500/20">
          <div className="flex flex-col gap-1">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 mb-1" />
            <span className="text-2xl font-bold text-zinc-100">{pendingTasks.length}</span>
            <span className="text-xs text-zinc-400">Tasks Pending</span>
          </div>
        </Card>
        <Card className="bg-amber-600/10 border-amber-500/20">
          <div className="flex flex-col gap-1">
            <Wallet className="w-5 h-5 text-amber-500 mb-1" />
            <span className="text-2xl font-bold text-zinc-100">{symbol}{monthlyExpenses}</span>
            <span className="text-xs text-zinc-400">Total Spent</span>
          </div>
        </Card>
        <Card className="bg-violet-600/10 border-violet-500/20">
          <div className="flex flex-col gap-1">
            <BookOpen className="w-5 h-5 text-violet-500 mb-1" />
            <span className="text-2xl font-bold text-zinc-100">{attendancePercentage}%</span>
            <span className="text-xs text-zinc-400">Attendance</span>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Attendance Overview</CardTitle>
          <Badge variant="info">Overall</Badge>
        </CardHeader>
        <div className="flex items-center gap-4">
          <div className="w-1/2">
            <AttendanceChart data={attendanceData} />
          </div>
          <div className="w-1/2 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">Total Classes</span>
              <span className="text-sm font-bold">{totalAttendance.total}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">Attended</span>
              <span className="text-sm font-bold text-indigo-500">{totalAttendance.attended}</span>
            </div>
            <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 transition-all duration-500" 
                style={{ width: `${attendancePercentage}%` }}
              />
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
        </CardHeader>
        {expenseData.length > 0 ? (
          <ExpenseChart data={expenseData} />
        ) : (
          <div className="h-[200px] flex items-center justify-center text-zinc-600 text-sm">
            No expenses tracked yet.
          </div>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Activity Trend</CardTitle>
        </CardHeader>
        <TrendChart 
          data={[
            { date: 'Mon', value: 4 },
            { date: 'Tue', value: 7 },
            { date: 'Wed', value: 5 },
            { date: 'Thu', value: 8 },
            { date: 'Fri', value: 6 },
            { date: 'Sat', value: 3 },
            { date: 'Sun', value: 2 },
          ]} 
        />
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Today's Schedule</CardTitle>
        </CardHeader>
        <div className="space-y-3">
          {todaysClasses.length > 0 ? (
            todaysClasses.sort((a, b) => a.startTime.localeCompare(b.startTime)).map((c) => (
              <div key={c.id} className="flex items-center gap-4 p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                <div 
                  className="w-1 h-10 rounded-full" 
                  style={{ backgroundColor: c.color }}
                />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-zinc-100">{c.subject}</h4>
                  <p className="text-xs text-zinc-500">{c.startTime} - {c.endTime} • {c.room}</p>
                </div>
                <Badge variant="default" className="bg-zinc-800 text-zinc-400">
                  {c.code}
                </Badge>
              </div>
            ))
          ) : (
            <p className="text-center text-zinc-600 text-sm py-4">No classes for today. Enjoy your day!</p>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default Dashboard;
