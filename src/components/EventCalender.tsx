"use client"

import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

type CalendarEvent = {
  id: number;
  date: Date;
  title: string;
  time: string;
  description: string;
};

// بيانات تجريبية للأحداث - رح تيجي من قاعدة بيانات لاحقاً
const events: CalendarEvent[] = [
  {
    id: 1,
    date: new Date(2026, 6, 12),
    title: "Lorem ipsum dolor",
    time: "12:00 PM - 2:00 PM",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    id: 2,
    date: new Date(2026, 6, 12),
    title: "Lorem ipsum dolor",
    time: "12:00 PM - 2:00 PM",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    id: 3,
    date: new Date(2026, 6, 12),
    title: "Lorem ipsum dolor",
    time: "12:00 PM - 2:00 PM",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
];

// ألوان ثابتة تتكرر حسب ترتيب الحدث (بدل الاعتماد على "type")
const accentColors = ["#3B82F6", "#F87171", "#4ADE80", "#FBBF24", "#A78BFA"];

export default function EventCalendar() {
  const [value, onChange] = useState<Value>(new Date());

  const isSameDay = (a: Date, b: Date) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();

  const getEventForDate = (date: Date) => events.find((e) => isSameDay(e.date, date));

  const selectedDate = Array.isArray(value) ? value[0] : value;
  const selectedDateEvents = selectedDate
    ? events.filter((e) => isSameDay(e.date, selectedDate))
    : [];

  return (
    <div className='bg-white rounded-xl w-full p-4 shadow-sm'>
      <style jsx global>{`
        .custom-calendar {
          width: 100%;
          border: none;
          font-family: inherit;
        }
        .custom-calendar .react-calendar__navigation {
          margin-bottom: 12px;
        }
        .custom-calendar .react-calendar__navigation button {
          color: #374151;
          font-weight: 600;
          font-size: 14px;
          background: none;
          border-radius: 8px;
          transition: background-color 0.15s ease;
        }
        .custom-calendar .react-calendar__navigation button:enabled:hover,
        .custom-calendar .react-calendar__navigation button:enabled:focus {
          background-color: #f3f4f6;
        }
        .custom-calendar .react-calendar__navigation button:disabled {
          opacity: 0.3;
        }
        .custom-calendar .react-calendar__month-view__weekdays {
          text-transform: uppercase;
          font-size: 11px;
          font-weight: 500;
          color: #9ca3af;
          text-decoration: none;
        }
        .custom-calendar .react-calendar__month-view__weekdays abbr {
          text-decoration: none;
        }
        .custom-calendar .react-calendar__tile {
          position: relative;
          padding: 10px 6px;
          border-radius: 8px;
          font-size: 13px;
          color: #374151;
          transition: background-color 0.15s ease;
        }
        .custom-calendar .react-calendar__tile:enabled:hover,
        .custom-calendar .react-calendar__tile:enabled:focus {
          background-color: #f3f4f6;
        }
        .custom-calendar .react-calendar__tile--now {
          background-color: #eff6ff;
          font-weight: 600;
        }
        .custom-calendar .react-calendar__tile--active {
          background-color: #3b82f6 !important;
          color: white !important;
          font-weight: 600;
        }
        .custom-calendar .react-calendar__month-view__days__day--neighboringMonth {
          color: #d1d5db;
        }
        .event-dot {
          position: absolute;
          bottom: 4px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 4px;
          border-radius: 50%;
        }
      `}</style>

      <Calendar
        onChange={onChange}
        value={value}
        className='custom-calendar'
        tileContent={({ date, view }) => {
          if (view !== "month") return null;
          const event = getEventForDate(date);
          if (!event) return null;
          const idx = events.findIndex((e) => e.id === event.id);
          return (
            <span
              className='event-dot'
              style={{ backgroundColor: accentColors[idx % accentColors.length] }}
            />
          );
        }}
      />

      {/* قائمة الأحداث الخاصة باليوم المختار */}
      <div className='mt-4'>
        <div className='flex items-center justify-between mb-3'>
          <h2 className='text-sm font-semibold text-gray-800'>
            {selectedDate?.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </h2>
          <span className='text-xs text-gray-400'>
            {selectedDateEvents.length} event{selectedDateEvents.length !== 1 ? "s" : ""}
          </span>
        </div>

        {selectedDateEvents.length > 0 ? (
          <div className='flex flex-col gap-2'>
            {selectedDateEvents.map((event, idx) => (
              <div
                key={event.id}
                className='flex flex-col gap-1 p-3 rounded-lg border border-gray-100 bg-gray-50 relative pl-4'
              >
                <span
                  className='absolute left-0 top-0 bottom-0 w-1 rounded-l-lg'
                  style={{ backgroundColor: accentColors[idx % accentColors.length] }}
                />
                <div className='flex items-center justify-between'>
                  <span className='text-sm font-medium text-gray-800'>{event.title}</span>
                  <span className='text-[11px] font-medium text-gray-400 whitespace-nowrap'>
                    {event.time}
                  </span>
                </div>
                <p className='text-xs text-gray-500 leading-relaxed'>{event.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className='text-sm text-gray-400 py-4 text-center'>
            No events for this day
          </p>
        )}
      </div>
    </div>
  )
}