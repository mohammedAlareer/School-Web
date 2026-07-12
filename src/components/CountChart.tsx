"use client"

import { RadialBarChart, RadialBar, PolarAngleAxis, Tooltip } from 'recharts';
import Image from 'next/image';

const boys = 74;
const girls = 53;
const total = boys + girls; // 106

const data = [
  {
    name: "Girls",
    count: girls,
    fill: "#FAE27C",
  },
  {
    name: "Boys",
    count: boys,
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
          innerRadius="50%"
          outerRadius="100%"
          barSize={32}
          data={data}
        >
          {/* هذا هو المسؤول عن نسبة التعبئة */}
          <PolarAngleAxis
            type="number"
            domain={[0, total]}
            angleAxisId={0}
            tick={false}
          />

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
          <h1 className='font-bold'>{boys}</h1>
          <h2 className='text-xs text-gray-300'>Boys</h2>
        </div>
        <div className='flex flex-col gap-1 items-center'>
          <div className='w-5 h-5 bg-[#FAE27C] rounded-full' />
          <h1 className='font-bold'>{girls}</h1>
          <h2 className='text-xs text-gray-300'>Girls</h2>
        </div>
      </div>
    </div>
  )
}