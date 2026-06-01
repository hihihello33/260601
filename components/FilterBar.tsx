"use client";

const SIDO_LIST = [
  "전체", "서울", "경기", "인천", "부산", "대구", "광주", "대전", "울산",
  "세종", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주",
];

interface FilterBarProps {
  sido: string;
  startdate: string;
  enddate: string;
  onChange: (key: "sido" | "startdate" | "enddate", value: string) => void;
}

export default function FilterBar({ sido, startdate, enddate, onChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-4 items-end bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500">지역(시도)</label>
        <select
          value={sido}
          onChange={(e) => onChange("sido", e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {SIDO_LIST.map((s) => (
            <option key={s} value={s === "전체" ? "" : s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500">청약접수 시작일</label>
        <input
          type="date"
          value={startdate}
          onChange={(e) => onChange("startdate", e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500">청약접수 종료일</label>
        <input
          type="date"
          value={enddate}
          onChange={(e) => onChange("enddate", e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
