"use client";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { ReqstAreaItem, PrzwnerAreaItem } from "@/lib/types";

interface Props {
  reqst: ReqstAreaItem[];
  przwner: PrzwnerAreaItem[];
  loading: boolean;
  statYm: string;
}

export default function ApplicantsCard({ reqst, przwner, loading, statYm }: Props) {
  if (loading) return <div className="text-center py-8 text-gray-400 text-sm">불러오는 중...</div>;

  const totalReqst = reqst.reduce((a, i) => a + (i.AGE_30 + i.AGE_40 + i.AGE_50 + i.AGE_60), 0);
  const totalPrzwner = przwner.reduce((a, i) => a + (i.AGE_30 + i.AGE_40 + i.AGE_50 + i.AGE_60), 0);
  const avgRate = totalPrzwner > 0 ? (totalReqst / totalPrzwner).toFixed(1) : "-";

  // 지역별 바 차트 데이터 (신청 vs 당첨)
  const areaMap: Record<string, { 지역: string; 신청: number; 당첨: number }> = {};
  for (const r of reqst) {
    const nm = r.SUBSCRPT_AREA_CODE_NM;
    if (!areaMap[nm]) areaMap[nm] = { 지역: nm, 신청: 0, 당첨: 0 };
    areaMap[nm].신청 += r.AGE_30 + r.AGE_40 + r.AGE_50 + r.AGE_60;
  }
  for (const p of przwner) {
    const nm = p.SUBSCRPT_AREA_CODE_NM;
    if (!areaMap[nm]) areaMap[nm] = { 지역: nm, 신청: 0, 당첨: 0 };
    areaMap[nm].당첨 += p.AGE_30 + p.AGE_40 + p.AGE_50 + p.AGE_60;
  }
  const areaData = Object.values(areaMap).sort((a, b) => b.신청 - a.신청).slice(0, 15);

  // 연령별 파이 (신청자)
  const ageReqst = reqst.reduce(
    (acc, i) => {
      acc["30대이하"] += Number(i.AGE_30) || 0;
      acc["40대"] += Number(i.AGE_40) || 0;
      acc["50대"] += Number(i.AGE_50) || 0;
      acc["60대이상"] += Number(i.AGE_60) || 0;
      return acc;
    },
    { "30대이하": 0, "40대": 0, "50대": 0, "60대이상": 0 },
  );
  const ageData = Object.entries(ageReqst).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-6">
      {/* 요약 카드 */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="총 신청건수" value={totalReqst.toLocaleString()} unit="건" color="blue" />
        <StatCard label="총 당첨자수" value={totalPrzwner.toLocaleString()} unit="명" color="green" />
        <StatCard label="평균 경쟁률" value={avgRate} unit="배" color="amber" />
      </div>

      {reqst.length === 0 && przwner.length === 0 ? (
        <p className="text-center text-gray-400 py-6 text-sm">
          조회할 지역·기간을 선택하면 신청·당첨자 통계가 표시됩니다
        </p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 지역별 신청 vs 당첨 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              지역별 신청 vs 당첨 ({statYm})
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={areaData} margin={{ left: 0, right: 10, top: 5, bottom: 40 }}>
                <XAxis dataKey="지역" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => [Number(v).toLocaleString(), ""]} />
                <Legend />
                <Bar dataKey="신청" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="당첨" fill="#10b981" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 연령별 신청 분포 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              연령별 신청 분포 ({statYm})
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={ageData} margin={{ left: 0, right: 10, top: 5, bottom: 10 }}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => [Number(v).toLocaleString(), "신청건수"]} />
                <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="신청건수" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label, value, unit, color,
}: { label: string; value: string; unit: string; color: "blue" | "green" | "amber" }) {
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
