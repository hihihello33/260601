"use client";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { CompetitionItem, SpecialSupplyItem } from "@/lib/types";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

interface Props {
  competition: CompetitionItem[];
  specialSupply: SpecialSupplyItem[];
  loading: boolean;
}

export default function CompetitionChart({ competition, specialSupply, loading }: Props) {
  if (loading) return <div className="text-center py-10 text-gray-400 text-sm">불러오는 중...</div>;

  // 순위1 + 해당지역만 표시 (중복 제거: 주택형별로 최고 경쟁률)
  const rank1 = competition.filter((c) => Number(c.SUBSCRPT_RANK_CODE) === 1 && c.RESIDE_SECD === "01");
  const barData = rank1.slice(0, 12).map((c) => ({
    name: c.HOUSE_TY,
    경쟁률: parseFloat(c.CMPET_RATE) || 0,
    공급: Number(c.SUPLY_HSHLDCO),
    접수: parseInt(c.REQ_CNT) || 0,
  }));

  const pieData = specialSupply.length
    ? [
        { name: "다자녀", value: sum(specialSupply, "MNYCH_HSHLD_RCEPT_CO") },
        { name: "신혼부부", value: sum(specialSupply, "NEWMARRRD_HSHLD_RCEPT_CO") },
        { name: "노부모", value: sum(specialSupply, "LLIFE_FMLY_RCEPT_CO") },
        { name: "기관추천", value: sum(specialSupply, "INSTT_RECMEND_RCEPT_CO") },
        { name: "생애최초", value: sum(specialSupply, "FIRST_LIFE_RCEPT_CO") },
        { name: "기타", value: sum(specialSupply, "ETC_SPSPLY_RCEPT_CO") },
      ].filter((d) => d.value > 0)
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          주택형별 경쟁률 — 1순위 해당지역 (최대 12개)
        </h3>
        {barData.length === 0 ? (
          <p className="text-center text-gray-400 py-8 text-sm">단지를 선택하면 경쟁률이 표시됩니다</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} margin={{ left: 0, right: 10, top: 5, bottom: 40 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" />
              <YAxis tick={{ fontSize: 11 }} unit="배" />
              <Tooltip
                formatter={(v, name) => [
                  name === "경쟁률" ? `${v}배` : Number(v).toLocaleString(),
                  name,
                ]}
              />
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
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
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

function sum<T>(items: T[], key: keyof T): number {
  return items.reduce((acc, item) => acc + (Number(item[key]) || 0), 0);
}
