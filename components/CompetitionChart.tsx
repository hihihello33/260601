"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { CompetitionItem, SpecialSupplyItem } from "@/lib/types";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

interface Props {
  competition: CompetitionItem[];
  specialSupply: SpecialSupplyItem[];
  loading: boolean;
}

export default function CompetitionChart({ competition, specialSupply, loading }: Props) {
  if (loading) return <div className="text-center py-10 text-gray-400">불러오는 중...</div>;

  const barData = competition.slice(0, 10).map((c) => ({
    name: c.houseName.length > 10 ? c.houseName.slice(0, 10) + "…" : c.houseName,
    경쟁률: Number(c.competenceRt) || 0,
    일반공급: Number(c.gnrlSuplyHshldco) || 0,
    신청건수: Number(c.gnrlAplyCnt) || 0,
  }));

  const pieData = specialSupply.length
    ? [
        { name: "다자녀가구", value: sumField(specialSupply, "mnych") },
        { name: "신혼부부", value: sumField(specialSupply, "newMrg") },
        { name: "노부모부양", value: sumField(specialSupply, "old") },
        { name: "기관추천", value: sumField(specialSupply, "instt") },
        { name: "생애최초", value: sumField(specialSupply, "chosung") },
        { name: "기타", value: sumField(specialSupply, "etcSp") },
      ].filter((d) => d.value > 0)
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">단지별 경쟁률 (상위 10개)</h3>
        {barData.length === 0 ? (
          <p className="text-center text-gray-400 py-8 text-sm">단지를 선택하면 경쟁률이 표시됩니다</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} margin={{ left: 0, right: 10, top: 5, bottom: 40 }}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" />
              <YAxis tick={{ fontSize: 11 }} unit="배" />
              <Tooltip formatter={(v) => [`${v}배`, "경쟁률"]} />
              <Bar dataKey="경쟁률" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">특별공급 신청 유형</h3>
        {pieData.length === 0 ? (
          <p className="text-center text-gray-400 py-8 text-sm">데이터 없음</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={false}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${Number(v).toLocaleString()}건`]} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

function sumField(items: SpecialSupplyItem[], key: keyof SpecialSupplyItem): number {
  return items.reduce((acc, item) => acc + (Number(item[key]) || 0), 0);
}
