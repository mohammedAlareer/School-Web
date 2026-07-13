"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import Image from 'next/image';

const data = [
  { name: "Jan", income: 4000, expense: 2400 },
  { name: "Feb", income: 3000, expense: 1398 },
  { name: "Mar", income: 2000, expense: 9800 },
  { name: "Apr", income: 2780, expense: 3908 },
  { name: "May", income: 1890, expense: 4800 },
  { name: "Jun", income: 2390, expense: 3800 },
  { name: "Jul", income: 3490, expense: 4300 },
  { name: "Aug", income: 3490, expense: 4300 },
  { name: "Sep", income: 3490, expense: 4300 },
  { name: "Oct", income: 3490, expense: 4300 },
  { name: "Nov", income: 3490, expense: 4300 },
  { name: "Dec", income: 3490, expense: 4300 },
];

const COLORS = {
  income: "#4ADE80", 
  expense: "#F87171",
};

const formatCurrency = (value: number) => `$${value.toLocaleString()}`;


const CustomLegend = () => (
  <ul className='flex gap-4 text-[13px] pb-2 pl-0 justify-center'>
    <li className='flex items-center gap-1.5'>
      <span
        className='w-2.5 h-2.5 rounded-full inline-block'
        style={{ backgroundColor: COLORS.income }}
      />
      <span className='text-gray-600'>Income</span>
    </li>
    <li className='flex items-center gap-1.5'>
      <span
        className='w-2.5 h-2.5 rounded-full inline-block'
        style={{ backgroundColor: COLORS.expense }}
      />
      <span className='text-gray-600'>Expense</span>
    </li>
  </ul>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || payload.length === 0) return null;

  const income = payload.find((p: any) => p.dataKey === "income");
  const expense = payload.find((p: any) => p.dataKey === "expense");

  return (
    <div className='bg-white border border-gray-200 rounded-lg shadow-sm px-3 py-2 text-[13px]'>
      <p className='font-semibold text-gray-800 mb-1'>{label}</p>
      {income && (
        <p style={{ color: COLORS.income }}>
          Income: <span className='font-medium'>{formatCurrency(income.value)}</span>
        </p>
      )}
      {expense && (
        <p style={{ color: COLORS.expense }}>
          Expense: <span className='font-medium'>{formatCurrency(expense.value)}</span>
        </p>
      )}
    </div>
  );
};

export default function FinanceChart() {
  return (
    <div className='bg-white rounded-xl w-full h-full p-4 shadow-sm'>
      {/* Title */}
      <div className='flex justify-between items-center mb-2'>
        <h1 className='text-lg font-semibold text-gray-800'>Finance</h1>
        <Image
          src="/moreDark.png"
          alt=""
          width={20}
          height={20}
          className='cursor-pointer'
        />
      </div>

      {/* CHART */}
      <div className='w-full h-[90%]'>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 10, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              padding={{ left: 10, right: 10 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              tickFormatter={(value) => `$${value / 1000}k`}
              width={45}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: "#e5e7eb", strokeWidth: 1 }}
            />

            <Legend content={<CustomLegend />} />

            <Line
              type="monotone"
              dataKey="income"
              name="Income"
              stroke={COLORS.income}
              strokeWidth={2}
              dot={{ r: 3, fill: COLORS.income, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: COLORS.income, stroke: "#fff", strokeWidth: 2 }}
            />

            <Line
              type="monotone"
              dataKey="expense"
              name="Expense"
              stroke={COLORS.expense}
              strokeWidth={2}
              dot={{ r: 3, fill: COLORS.expense, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: COLORS.expense, stroke: "#fff", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}