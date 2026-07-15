import React from "react";

type TableProps<T> = {
  columns: { header: string; accessor: string; className?: string }[];
  renderRow: (item: T) => React.ReactNode;
  data: T[];
};

const Table = <T,>({ columns, renderRow, data }: TableProps<T>) => {
  return (
    <table className="w-full mt-4 min-w-[600px]">
      <thead>
        <tr className="text-left text-gray-500 text-sm border-b border-gray-200">
          {columns.map((col) => (
            <th key={col.accessor} className={col.className}>
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{data.map((item: any) => renderRow(item))}</tbody>
    </table>
  );
};

export default Table;