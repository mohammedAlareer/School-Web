import Image from "next/image";

interface TeacherAvatarProps {
  src: string;
  name: string;
  size?: number;
}

export default function TeacherAvatar({ src, name, size = 40 }: TeacherAvatarProps) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-full ring-1 ring-gray-200"
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={name}
        fill
        sizes={`${size}px`}
        className="object-cover"
      />
    </div>
  );
}