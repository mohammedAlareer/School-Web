

import AttendanceChart from '@/components/AttendanceChart'
import CountChart from '@/components/CountChart'
import UserCard from '@/components/UserCard'
import React from 'react'

export default function AdminPage() {
  return (
    <div className='p-4 flex gap-4 flex-col md:flex-row'>
      {/* Left   */}
    <div className='flex flex-col w-full  lg:w-2/3 gap-8 '>

      <div className='flex gap-4 flex-wrap justify-between'>
      <UserCard type='admin'/>
      <UserCard type='student'/>
      <UserCard type='parent'/>
      <UserCard type='teacher'/>
    </div>

    <div className='flex flex-col gap-4 lg:flex-row '>
      <div className='w-full lg:w-1/3 h-[450px]'>
        <CountChart/>
      </div>
      {/*  */}
      <div className='w-full lg:w-2/3 h-[500px]'>
        <AttendanceChart/>
      </div>
    </div>
    </div>
    </div>
  )
}
