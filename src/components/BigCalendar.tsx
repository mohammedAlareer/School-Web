"use client"

import { useMemo, useState } from "react";
import {
  Calendar,
  momentLocalizer,
  View,
  Views,
  ToolbarProps,
  EventProps,
} from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/dist/react-big-calendar.css";
import { eventsData } from "@/lib/data";

const localizer = momentLocalizer(moment);

type RawEvent = {
  id: number;
  title: string;
  class: string;
  date: string;
  startTime: string;
  endTime: string;
};

type CalendarEvent = {
  id: number;
  title: string;
  class: string;
  start: Date;
  end: Date;
};

const palette = [
  { bg: "#EFF6FF", text: "#2563EB", dot: "#3B82F6" },
  { bg: "#FAF5FF", text: "#9333EA", dot: "#A855F7" },
  { bg: "#FFFBEB", text: "#D97706", dot: "#F59E0B" },
  { bg: "#F0FDF4", text: "#16A34A", dot: "#22C55E" },
  { bg: "#FEF2F2", text: "#DC2626", dot: "#EF4444" },
];

const getClassColor = (className: string) => {
  let hash = 0;
  for (let i = 0; i < className.length; i++) {
    hash = className.charCodeAt(i) + ((hash << 5) - hash);
  }
  return palette[Math.abs(hash) % palette.length];
};

const adjustToCurrentWeek = (raw: RawEvent[]): CalendarEvent[] => {
  const today = new Date();
  const currentDay = today.getDay();
  const daysFromMonday = currentDay === 0 ? -6 : 1 - currentDay;
  const monday = new Date(today);
  monday.setDate(today.getDate() + daysFromMonday);
  monday.setHours(0, 0, 0, 0);

  return raw.map((item) => {
    const originalDay = new Date(item.date).getDay();
    const offset = originalDay === 0 ? 6 : originalDay - 1; // 0=Mon..4=Fri

    const eventDate = new Date(monday);
    eventDate.setDate(monday.getDate() + offset);

    const [startH, startM] = item.startTime.split(":").map(Number);
    const [endH, endM] = item.endTime.split(":").map(Number);

    const start = new Date(eventDate);
    start.setHours(startH, startM, 0, 0);
    const end = new Date(eventDate);
    end.setHours(endH, endM, 0, 0);

    return { id: item.id, title: item.title, class: item.class, start, end };
  });
};

function CustomToolbar({ label, onNavigate, onView, view }: ToolbarProps<CalendarEvent>) {
  const views: { key: View; label: string }[] = [
    { key: Views.DAY, label: "Day" },
    { key: Views.WEEK, label: "Week" },
    { key: Views.MONTH, label: "Month" },
  ];

  return (
    <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
      <div className="flex items-center gap-2">
        <button
          onClick={() => onNavigate("PREV")}
          className="w-7 h-7 flex items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 transition-colors"
          aria-label="Previous"
        >
          ‹
        </button>
        <button
          onClick={() => onNavigate("TODAY")}
          className="text-xs font-medium text-gray-600 px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors"
        >
          Today
        </button>
        <button
          onClick={() => onNavigate("NEXT")}
          className="w-7 h-7 flex items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 transition-colors"
          aria-label="Next"
        >
          ›
        </button>
        <span className="text-sm font-semibold text-gray-800 ml-1">{label}</span>
      </div>

      <div className="flex items-center gap-0.5 bg-gray-100 rounded-full p-0.5">
        {views.map((v) => (
          <button
            key={v.key}
            onClick={() => onView(v.key)}
            className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
              view === v.key
                ? "bg-white text-gray-800 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function CustomEvent({ event }: EventProps<CalendarEvent>) {
  const color = getClassColor(event.class);
  return (
    <div className="h-full px-2 py-1 overflow-hidden" style={{ color: color.text }}>
      <div className="flex items-center gap-1.5">
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: color.dot }}
        />
        <span className="text-[11px] font-semibold truncate">{event.title}</span>
      </div>
      <span className="text-[10px] opacity-80">{event.class}</span>
    </div>
  );
}

export default function BigCalendar() {
  const [view, setView] = useState<View>(Views.WEEK);

  const events = useMemo(() => adjustToCurrentWeek(eventsData), []);

  return (
    <div className="bg-white rounded-xl w-full p-4 shadow-sm">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        view={view}
        onView={(v) => setView(v)}
        views={["day", "week", "month"]}
        min={new Date(0, 0, 0, 7, 0, 0)}
        max={new Date(0, 0, 0, 18, 0, 0)}
        style={{ height: 650 }}
        components={{
          toolbar: CustomToolbar,
          event: CustomEvent,
        }}
        eventPropGetter={(event) => {
          const color = getClassColor(event.class);
          return {
            style: {
              backgroundColor: color.bg,
              border: "none",
              borderRadius: "6px",
            },
          };
        }}
        className="custom-big-calendar"
      />

      <style jsx global>{`
        .custom-big-calendar {
          font-family: inherit;
        }
        .custom-big-calendar .rbc-header {
          padding: 10px 4px;
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
          border-bottom: 1px solid #f3f4f6;
        }
        .custom-big-calendar .rbc-today {
          background-color: #eff6ff;
        }
        .custom-big-calendar .rbc-time-content,
        .custom-big-calendar .rbc-time-header-content,
        .custom-big-calendar .rbc-month-view {
          border-color: #f3f4f6;
        }
        .custom-big-calendar .rbc-time-slot {
          border-color: #f9fafb;
        }
        .custom-big-calendar .rbc-timeslot-group {
          border-color: #f3f4f6;
        }
        .custom-big-calendar .rbc-day-slot .rbc-event {
          border: none;
        }
        .custom-big-calendar .rbc-off-range-bg {
          background-color: #fafafa;
        }
        .custom-big-calendar .rbc-current-time-indicator {
          background-color: #ef4444;
        }
      `}</style>
    </div>
  );
}