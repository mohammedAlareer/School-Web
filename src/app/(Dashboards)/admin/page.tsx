

import CountChart from '@/components/CountChart'
import UserCard from '@/components/UserCard'
import React from 'react'

export default function AdminPage() {
  return (
    <div className='flex flex-col p-2'>
    <div className='flex gap-2 flex-wrap mb-2'>
      <UserCard type='admin'/>
      <UserCard type='student'/>
      <UserCard type='parent'/>
      <UserCard type='teacher'/>
    </div>
    <div className='flex flex-col gap-4 lg:flex-row '>
      <div className='w-full lg:w-1/3 h-[450px]'>
        <CountChart/>
      </div>
      <div>
        <
      </div>
    </div>
    </div>
  )
}
