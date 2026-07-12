"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import Image from 'next/image';

const data = [
  { name: "Mon", present: 90, absent: 10 },
  { name: "Tue", present: 85, absent: 15 },
  { name: "Wed", present: 95, absent: 5 },
  { name: "Thu", present: 80, absent: 20 },
  { name: "Fri", present: 70, absent: 30 },
];

const COLORS = {
  present: "#4ADE80",
  absent: "#FCA5A5",
};

const ORDER = ["present", "absent"];

const CustomLegend = () => {
  const items = [
    { value: "Present", color: COLORS.present },
    { value: "Absent", color: COLORS.absent },
  ];

  return (
    <ul className='flex gap-4 text-[13px] pb-4 pl-0'>
      {items.map((item) => (
        <li key={item.value} className='flex items-center gap-1.5'>
          <span
            className='w-2.5 h-2.5 rounded-full inline-block'
            style={{ backgroundColor: item.color }}
          />
          <span className='text-gray-700'>{item.value}</span>
        </li>
      ))}
    </ul>
  );
};

export default function AttendanceChart() {
  return (
    <div className='bg-white rounded-xl w-full h-full p-4 shadow-sm'>
      {/* Title */}
      <div className='flex justify-between items-center mb-2'>
        <h1 className='text-lg font-semibold text-gray-800'>Attendance</h1>
        <Image src="/moreDark.png" alt="" width={20} height={20} className='cursor-pointer' />
      </div>

      {/* CHART */}
      <div className='w-full h-[85%]'>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barSize={18}
            barGap={6}
            margin={{ top: 10, right: 0, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              width={35}
            />

            <Tooltip
              cursor={{ fill: "#f9fafb" }}
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "13px",
              }}
              itemSorter={(item) => ORDER.indexOf(item.dataKey as string)}
            />

            <Legend
              align="left"
              verticalAlign="top"
              content={<CustomLegend />}
            />

            <Bar
              dataKey="present"
              name="Present"
              fill={COLORS.present}
              radius={[6, 6, 0, 0]}
            />
            <Bar
              dataKey="absent"
              name="Absent"
              fill={COLORS.absent}
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}