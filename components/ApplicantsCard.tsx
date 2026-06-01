"use client";

import { ApplicantItem } from "@/lib/types";

interface Props {
  items: ApplicantItem[];
  loading: boolean;
}

export default function ApplicantsCard({ items, loading }: Props) {
  if (loading) return <div className="text-center py-6 text-gray-400">불러오는 중...</div>;

  const totalApply = items.reduce((acc, i) => acc + (Number(i.typeByAplyCnt) || 0), 0);
  const totalWinner = items.reduce((acc, i) => acc + (Number(i.przwnerCo) || 0), 0);
  const avgRate = totalWinner > 0 ? (totalApply / totalWinner).toFixed(1) : "-";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="총 신청건수" value={totalApply.toLocaleString()} unit="건" color="blue" />
        <StatCard label="총 당첨자수" value={totalWinner.toLocaleString()} unit="명" color="green" />
        <StatCard label="평균 경쟁률" value={avgRate} unit="배" color="amber" />
      </div>
      {items.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-4 py-3 text-left">단지명</th>
                <th className="px-4 py-3 text-left">공급유형</th>
                <th className="px-4 py-3 text-right">신청건수</th>
                <th className="px-4 py-3 text-right">당첨자수</th>
                <th className="px-4 py-3 text-right">경쟁률</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 bg-white">
              {items.map((item, i) => {
                const rate = item.przwnerCo > 0
                  ? (item.typeByAplyCnt / item.przwnerCo).toFixed(1)
                  : "-";
                return (
                  <tr key={i}>
                    <td className="px-4 py-3 font-medium text-gray-900">{item.houseName}</td>
                    <td className="px-4 py-3 text-gray-500">{item.suplytyNm}</td>
                    <td className="px-4 py-3 text-right text-gray-700">{Number(item.typeByAplyCnt).toLocaleString()}</td>
                    <td className="px-4 py-3 text-right text-gray-700">{Number(item.przwnerCo).toLocaleString()}</td>
                    <td className="px-4 py-3 text-right font-semibold text-blue-600">{rate}배</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {items.length === 0 && (
        <p className="text-center text-gray-400 py-6 text-sm">단지를 선택하면 신청·당첨자 정보가 표시됩니다</p>
      )}
    </div>
  );
}

function StatCard({ label, value, unit, color }: { label: string; value: string; unit: string; color: "blue" | "green" | "amber" }) {
  const colorMap = {
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    green: "bg-green-50 text-green-700 border-green-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
  };
  return (
    <div className={`rounded-xl border p-4 ${colorMap[color]}`}>
      <p className="text-xs font-medium opacity-70">{label}</p>
      <p className="text-2xl font-bold mt-1">
        {value} <span className="text-sm font-normal">{unit}</span>
      </p>
    </div>
  );
}
