import Announcements from '@/components/Announcements'
import BigCalendar from '@/components/BigCalendar'
import React from 'react'

export default function StudentPage() {
  return (
    <div className='flex flex-col w-full p-4 lg:flex-row gap-4'>
    <div className='w-2/3'>
      <BigCalendar/>
    </div>
    <div className='w-1/3'>
      <Announcements/>
    </div>
    </div>
  )
}
