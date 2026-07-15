import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <div className="h-screen flex">
        {/* LEFT */}
        <div className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] p-4">
          <Link
            href="/"
            className="flex items-center justify-center lg:justify-start gap-3"
          >
            <Image
              src="/logo.png"
              alt="logo"
              width={32}
              height={32}
              className="rounded-md"
            />
            <span className="hidden lg:block h-8 w-px bg-[#E4E4E7]" />
            <div className="hidden lg:flex flex-col leading-none">
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A1A1AA]">
                Mohammed
              </span>
              <span className="text-[17px] font-semibold tracking-tight text-[#18181B] mt-0.5">
                School
              </span>
            </div>
          </Link>
          <Menu />
        </div>

        {/* RIGHT */}
        <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] bg-[#F7F8FA] overflow-auto flex flex-col">
          <Navbar />
          {children}
        </div>
      </div>
  );
}