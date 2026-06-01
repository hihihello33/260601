"use client";

import { SaleItem } from "@/lib/types";

interface Props {
  items: SaleItem[];
  loading: boolean;
  onSelect: (item: SaleItem) => void;
  selected: string | null;
}

export default function SalesList({ items, loading, onSelect, selected }: Props) {
  if (loading) return <div className="text-center py-10 text-gray-400">불러오는 중...</div>;
  if (!items.length) return <div className="text-center py-10 text-gray-400">조회된 분양정보가 없습니다.</div>;

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
          <tr>
            <th className="px-4 py-3 text-left">단지명</th>
            <th className="px-4 py-3 text-left">위치</th>
            <th className="px-4 py-3 text-right">공급세대</th>
            <th className="px-4 py-3 text-left">청약접수기간</th>
            <th className="px-4 py-3 text-left">당첨자발표</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {items.map((item) => (
            <tr
              key={item.houseManageNo}
              onClick={() => onSelect(item)}
              className={`cursor-pointer hover:bg-blue-50 transition-colors ${
                selected === item.houseManageNo ? "bg-blue-50 font-medium" : "bg-white"
              }`}
            >
              <td className="px-4 py-3 font-medium text-gray-900">{item.houseName}</td>
              <td className="px-4 py-3 text-gray-500">{item.hssplyCtprvnNm} {item.hssplyCtprvnLgnm}</td>
              <td className="px-4 py-3 text-right text-gray-700">{Number(item.totSuplyHshldco).toLocaleString()}세대</td>
              <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                {formatDate(item.subscrptRceptBgnde)} ~ {formatDate(item.subscrptRceptEndde)}
              </td>
              <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{formatDate(item.przwnerPresnatnDe)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatDate(d: string): string {
  if (!d || d.length < 8) return d ?? "-";
  return `${d.slice(0, 4)}.${d.slice(4, 6)}.${d.slice(6, 8)}`;
}
