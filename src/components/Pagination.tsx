"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ITEM_PER_PAGE } from "@/lib/data";

const Pagination = ({ page, count }: { page: number; count: number }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const hasPrev = ITEM_PER_PAGE * (page - 1) > 0;
  const hasNext = ITEM_PER_PAGE * page < count;

  const changePage = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", newPage.toString());
    router.push(`${pathname}?${params}`);
  };

  return (
    <div className="p-4 flex items-center justify-between text-gray-500 flex-wrap gap-2">
      <button
        disabled={!hasPrev}
        onClick={() => changePage(page - 1)}
        className="py-2 px-4 rounded-md bg-slate-200 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Prev
      </button>
      <div className="flex items-center gap-2 text-sm">
        {Array.from(
          { length: Math.ceil(count / ITEM_PER_PAGE) },
          (_, i) => i + 1
        ).map((p) => (
          <button
            key={p}
            onClick={() => changePage(p)}
            className={`px-3 py-1 rounded-md ${
              page === p ? "bg-lamaSky text-white" : "bg-slate-100"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <button
        disabled={!hasNext}
        onClick={() => changePage(page + 1)}
        className="py-2 px-4 rounded-md bg-slate-200 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;