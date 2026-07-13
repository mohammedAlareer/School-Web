"use client"

type Announcement = {
  id: number;
  title: string;
  date: string;
  description: string;
};

// بيانات تجريبية - رح تيجي من قاعدة بيانات لاحقاً
const announcements: Announcement[] = [
  {
    id: 1,
    title: "Lorem ipsum dolor sit amet",
    date: "2026-01-10",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  },
  {
    id: 2,
    title: "Lorem ipsum dolor sit amet",
    date: "2026-01-08",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  },
  {
    id: 3,
    title: "Lorem ipsum dolor sit amet",
    date: "2026-01-05",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
  },
];

// خلفيات فاتحة تتكرر حسب ترتيب الإعلان
const cardStyles = [
  { bg: "#EFF6FF", accent: "#2563EB" }, // أزرق
  { bg: "#FAF5FF", accent: "#9333EA" }, // بنفسجي
  { bg: "#FFFBEB", accent: "#D97706" }, // كهرماني
];

export default function Announcements() {
  return (
    <div className="bg-white rounded-xl w-full p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-800">Announcements</h2>
        <span className="text-xs font-medium text-[#2563EB] cursor-pointer hover:underline">
          View All
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {announcements.map((item, idx) => {
          const style = cardStyles[idx % cardStyles.length];
          return (
            <div
              key={item.id}
              className="rounded-lg p-3 transition-colors"
              style={{ backgroundColor: style.bg }}
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-medium text-gray-800">
                  {item.title}
                </h3>
                <span className="text-[11px] text-gray-500 bg-white/70 rounded-full px-2 py-0.5 whitespace-nowrap">
                  {new Date(item.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}