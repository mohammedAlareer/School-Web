"use client"

import { useMemo, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { EventContentArg } from "@fullcalendar/core";
import { eventsData } from "@/lib/data";

type RawEvent = {
  id: number;
  title: string;
  class: string;
  date: string;
  startTime: string;
  endTime: string;
};

type CalendarEvent = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  extendedProps: { class: string };
};

// لوحة ألوان موسّعة — كل عنوان مهمة (title) بياخد لونه الخاص الثابت
const palette = [
  { bg: "#EFF6FF", text: "#2563EB", border: "#93C5FD", dot: "#3B82F6" }, // أزرق
  { bg: "#FAF5FF", text: "#9333EA", border: "#D8B4FE", dot: "#A855F7" }, // بنفسجي
  { bg: "#FFFBEB", text: "#D97706", border: "#FCD34D", dot: "#F59E0B" }, // برتقالي
  { bg: "#F0FDF4", text: "#16A34A", border: "#86EFAC", dot: "#22C55E" }, // أخضر
  { bg: "#FEF2F2", text: "#DC2626", border: "#FCA5A5", dot: "#EF4444" }, // أحمر
  { bg: "#ECFEFF", text: "#0891B2", border: "#67E8F9", dot: "#06B6D4" }, // سماوي
  { bg: "#FDF2F8", text: "#DB2777", border: "#F9A8D4", dot: "#EC4899" }, // زهري
  { bg: "#F7FEE7", text: "#65A30D", border: "#BEF264", dot: "#84CC16" }, // ليموني
  { bg: "#FFF7ED", text: "#EA580C", border: "#FDBA74", dot: "#F97316" }, // برتقالي غامق
  { bg: "#EEF2FF", text: "#4F46E5", border: "#A5B4FC", dot: "#6366F1" }, // نيلي
];

// اللون هلق مبني على عنوان المهمة نفسها، مش على الصف
// هيك كل نوع مهمة (Math Class, Lake Trip, ...) إله لون ثابت يميزه
const getTitleColor = (title: string) => {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash);
  }
  return palette[Math.abs(hash) % palette.length];
};

// كل الأحداث بالبيانات معرّفة على تاريخ ثابت (2025-01-01) لأغراض العرض التجريبي.
// هاي الدالة بتاخد يوم الأسبوع الأصلي لكل حدث (Mon..Fri) وبتحطه بنفس اليوم
// بس بالأسبوع الحالي — هيك التقويم دايماً يعرض بيانات "حيّة".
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

    return {
      id: String(item.id),
      title: item.title,
      start,
      end,
      extendedProps: { class: item.class },
    };
  });
};

const formatTime = (date: Date) =>
  date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

function renderEventContent(arg: EventContentArg) {
  const className = arg.event.extendedProps.class as string;
  const color = getTitleColor(arg.event.title);
  const isMonthView = arg.view.type === "dayGridMonth";

  // مدة الحدث بالدقائق — لتحديد شو نعرض حسب المساحة المتوفرة فعليًا
  const durationMinutes =
    ((arg.event.end?.getTime() ?? 0) - (arg.event.start?.getTime() ?? 0)) /
    60000;
  const isCompact = durationMinutes <= 45;

  if (isMonthView) {
    return (
      <div
        className="flex items-center gap-1 px-1.5 py-0.5 rounded-md overflow-hidden"
        style={{ backgroundColor: color.bg, color: color.text }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: color.dot }}
        />
        <span className="text-[11px] font-medium truncate">
          {arg.event.title}
        </span>
      </div>
    );
  }

  return (
    <div
      className="h-full w-full px-2 py-1 overflow-hidden rounded-md border-r-[3px] flex flex-col justify-center gap-0.5"
      style={{
        backgroundColor: color.bg,
        color: color.text,
        borderColor: color.dot,
      }}
      title={`${arg.event.title} • ${className} • ${formatTime(
        arg.event.start as Date
      )} - ${formatTime(arg.event.end as Date)}`}
    >

      <span className="text-[11px] font-semibold leading-tight truncate">
        {arg.event.title}
      </span>
      {/* بالمهام القصيرة (٤٥ دقيقة أو أقل) منخفي سطر الوقت لعدم كفاية المساحة، ونعتمد على الـ tooltip */}
      {!isCompact && (
        <span className="text-[9.5px] opacity-70 leading-tight truncate">
          {formatTime(arg.event.start as Date)} -{" "}
          {formatTime(arg.event.end as Date)}
        </span>
      )}
    </div>
  );
}

export default function BigCalendar() {
  const calendarRef = useRef<FullCalendar>(null);
  const [currentView, setCurrentView] = useState("timeGridWeek");
  const [label, setLabel] = useState("");

  const events = useMemo(() => adjustToCurrentWeek(eventsData), []);

  const updateLabel = () => {
    const api = calendarRef.current?.getApi();
    if (api) setLabel(api.view.title);
  };

  const handleNavigate = (action: "prev" | "next" | "today") => {
    const api = calendarRef.current?.getApi();
    if (!api) return;
    api[action]();
    updateLabel();
  };

  const handleViewChange = (view: string) => {
    const api = calendarRef.current?.getApi();
    if (!api) return;
    api.changeView(view);
    setCurrentView(view);
    updateLabel();
  };

  const views = [
    { key: "timeGridDay", label: "Day" },
    { key: "timeGridWeek", label: "Week" },
    { key: "dayGridMonth", label: "Month" },
  ];

  return (
    <div className="bg-white rounded-xl w-full p-4 shadow-sm">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
          Schedule
        </h1>
      </div>

      {/* Custom Toolbar */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleNavigate("prev")}
            className="w-7 h-7 flex items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 transition-colors"
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            onClick={() => handleNavigate("today")}
            className="text-xs font-medium text-gray-600 px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors"
          >
            Today
          </button>
          <button
            onClick={() => handleNavigate("next")}
            className="w-7 h-7 flex items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 transition-colors"
            aria-label="Next"
          >
            ›
          </button>
          <span className="text-sm font-semibold text-gray-800 ml-1">
            {label}
          </span>
        </div>

        <div className="flex items-center gap-0.5 bg-gray-100 rounded-full p-0.5">
          {views.map((v) => (
            <button
              key={v.key}
              onClick={() => handleViewChange(v.key)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                currentView === v.key
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={false}
        events={events}
        slotMinTime="07:00:00"
        slotMaxTime="18:00:00"
        slotDuration="00:30:00"
        slotLabelInterval="01:00:00"
        slotLabelFormat={{ hour: "numeric", minute: "2-digit", hour12: true }}
        height={650}
        eventContent={renderEventContent}
        dayHeaderFormat={{ weekday: "short", day: "numeric" }}
        allDaySlot={false}
        datesSet={updateLabel}
        eventDisplay="block"
        eventBorderColor="transparent"
        nowIndicator
        slotEventOverlap={false}
        eventOrder="start"
        expandRows
        stickyHeaderDates
        eventMinHeight={38}
        views={{
          timeGridWeek: { eventMaxStack: 3 },
          timeGridDay: { eventMaxStack: 4 },
          dayGridMonth: { dayMaxEvents: 3 },
        }}
      />

      <style jsx global>{`
        .fc {
          font-family: inherit;
        }
        .fc .fc-col-header-cell {
          padding: 10px 4px;
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
          border-color: #f3f4f6;
        }
        .fc .fc-day-today {
          background-color: #eff6ff !important;
        }
        .fc .fc-timegrid-slot,
        .fc .fc-timegrid-axis,
        .fc-theme-standard td,
        .fc-theme-standard th {
          border-color: #f3f4f6;
        }
        .fc .fc-timegrid-slot-minor {
          border-color: #f9fafb;
        }
        .fc .fc-event {
          border: none !important;
          background: transparent !important;
        }
        /* فاصل بصري بين الأحداث المتجاورة عشان ما تتلاصق ببعض */
        .fc .fc-timegrid-event-harness {
          padding: 1px 2px;
        }
        .fc .fc-timegrid-event {
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
        }
        .fc .fc-daygrid-event {
          margin-bottom: 2px;
        }
        .fc .fc-daygrid-day.fc-day-past {
          background-color: #fafafa;
        }
        .fc .fc-timegrid-now-indicator-line {
          border-color: #ef4444;
        }
        .fc .fc-timegrid-now-indicator-arrow {
          border-color: #ef4444;
          color: #ef4444;
        }
        .fc-scrollgrid {
          border-color: #f3f4f6 !important;
        }
        .fc .fc-more-link {
          font-size: 10px;
          font-weight: 500;
          color: #6b7280;
        }
        .fc-popover {
          border-radius: 10px !important;
          border: 1px solid #f3f4f6 !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
        }
        .fc-popover-header {
          background: #f9fafb !important;
          font-size: 12px !important;
          font-weight: 600 !important;
          padding: 8px 10px !important;
        }
      `}</style>
    </div>
  );
}