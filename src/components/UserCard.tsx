import Image from "next/image";

const cardStyles = {
  admin: { bg: "bg-[#EFF6FF]", text: "text-[#2563EB]" },
  teacher: { bg: "bg-[#F5F3FF]", text: "text-[#7C3AED]" },
  student: { bg: "bg-[#ECFDF5]", text: "text-[#059669]" },
  parent: { bg: "bg-[#FFFBEB]", text: "text-[#D97706]" },
};

type CardType = keyof typeof cardStyles;

function UserCard({ type }: { type: CardType }) {
  const style = cardStyles[type];

  return (
    <div className={`rounded-2xl ${style.bg} p-4 flex-1 min-w-32 border border-black/[0.03]`}>
      <div className="flex justify-between items-center">
        <span className={`text-[10px] bg-white ${style.text} px-2 py-1 rounded-full font-medium`}>
          2024/25
        </span>
        <Image src="/more.png" alt="" width={20} height={20} className="opacity-70" />
      </div>
      <h1 className="text-2xl font-semibold my-4 text-[#18181B]">1,234</h1>
      <h2 className="capitalize text-sm font-medium text-[#52525B]">{type}s</h2>
    </div>
  );
}

export default UserCard;