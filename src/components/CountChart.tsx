"use client"

import { RadialBarChart, RadialBar, Tooltip } from 'recharts';
import Image from 'next/image';

const data = [
  {
    name: "Girls",
    count: 53,
    fill: "#FAE27C",
  },
  {
    name: "Boys",
    count: 53,
    fill: "#C3EBFA",
  },
];

export default function CountChart() {
  return (
    <div className='bg-white rounded-xl w-full h-full p-4'>
      {/* Title */}
      <div className='flex justify-between items-center'>
        <h1 className='text-lg font-semibold'>Students</h1>
        <Image src="/moreDark.png" alt="" width={20} height={20} />
      </div>

      {/* CHART */}
      <div className='relative w-full h-[75%]'>
        <RadialBarChart
          style={{ width: '100%', height: '100%' }}
          responsive
          cx="50%"
          cy="50%"
          innerRadius="40%"
          outerRadius="100%"
          barSize={32}
          data={data}
        >
          <RadialBar background dataKey="count" />
          <Tooltip />
        </RadialBarChart>

        <Image
          src="/maleFemale.png"
          alt=""
          width={50}
          height={50}
          className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
        />
      </div>

      {/* BOTTOM LEGEND */}
      <div className='flex justify-center gap-16'>
        <div className='flex flex-col gap-1 items-center'>
          <div className='w-5 h-5 bg-[#C3EBFA] rounded-full' />
          <h1 className='font-bold'>{data[1].count}</h1>
          <h2 className='text-xs text-gray-300'>Boys</h2>
        </div>
        <div className='flex flex-col gap-1 items-center'>
          <div className='w-5 h-5 bg-[#FAE27C] rounded-full' />
          <h1 className='font-bold'>{data[0].count}</h1>
          <h2 className='text-xs text-gray-300'>Girls</h2>
        </div>
      </div>
    </div>
  )
} 