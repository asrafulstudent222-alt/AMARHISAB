import React, { useState, useEffect } from 'react';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  PieChart as PieChartIcon,
  Download,
  Calendar
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Cell,
  Pie
} from 'recharts';
import { Invoice, Expense } from '../types';

export default function Reports() {
  const { business } = useAuth();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!business) return;

    const unsubInvoices = onSnapshot(
      query(collection(db, `businesses/${business.id}/invoices`), orderBy('date', 'desc')),
      (snapshot) => {
        setInvoices(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Invoice)));
      }
    );

    const unsubExpenses = onSnapshot(
      query(collection(db, `businesses/${business.id}/expenses`), orderBy('date', 'desc')),
      (snapshot) => {
        setExpenses(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Expense)));
        setLoading(false);
      }
    );

    return () => {
      unsubInvoices();
      unsubExpenses();
    };
  }, [business]);

  const totalSales = invoices.reduce((acc, inv) => acc + inv.total, 0);
  const totalExpenses = expenses.reduce((acc, exp) => acc + exp.amount, 0);
  const profit = totalSales - totalExpenses;

  // Group expenses by category for pie chart
  const expenseByCategory = expenses.reduce((acc: any, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const pieData = Object.keys(expenseByCategory).map(key => ({
    name: key,
    value: expenseByCategory[key]
  }));

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900">Total Revenue</h3>
          </div>
          <p className="text-3xl font-black text-slate-900">৳{totalSales.toLocaleString()}</p>
          <p className="text-sm text-slate-500 mt-2">All time sales performance</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
              <TrendingDown className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900">Total Expenses</h3>
          </div>
          <p className="text-3xl font-black text-slate-900">৳{totalExpenses.toLocaleString()}</p>
          <p className="text-sm text-slate-500 mt-2">All time business spending</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900">Net Profit</h3>
          </div>
          <p className="text-3xl font-black text-slate-900">৳{profit.toLocaleString()}</p>
          <p className="text-sm text-slate-500 mt-2">Overall financial health</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Expense Breakdown */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-emerald-600" /> Expense Breakdown
            </h3>
            <button className="p-2 hover:bg-slate-50 rounded-xl transition-all">
              <Download className="w-5 h-5 text-slate-400" />
            </button>
          </div>
          <div className="h-[300px] w-full">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">
                No expense data available
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4 mt-8">
            {pieData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                <span className="text-xs font-medium text-slate-600 truncate">{item.name}</span>
                <span className="text-xs font-bold text-slate-900 ml-auto">৳{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Profit & Loss Table */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Financial Summary</h3>
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-500">
              <Calendar className="w-3 h-3" />
              This Period
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex justify-between items-center p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/50">
              <span className="text-sm font-bold text-emerald-700">Total Income</span>
              <span className="text-lg font-black text-emerald-600">৳{totalSales.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-rose-50/50 rounded-2xl border border-rose-100/50">
              <span className="text-sm font-bold text-rose-700">Total Expenses</span>
              <span className="text-lg font-black text-rose-600">৳{totalExpenses.toLocaleString()}</span>
            </div>
            <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
              <div>
                <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Net Profit</span>
                <p className="text-xs text-slate-500">Income - Expenses</p>
              </div>
              <span className={`text-3xl font-black ${profit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                ৳{profit.toLocaleString()}
              </span>
            </div>
          </div>
          <button className="w-full mt-12 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Export Full Report (PDF)
          </button>
        </div>
      </div>
    </div>
  );
}
