"use client";

export const SIDO_LIST = [
  { label: "전체", code: "", name: "" },
  { label: "서울", code: "100", name: "서울" },
  { label: "강원", code: "200", name: "강원" },
  { label: "대전", code: "300", name: "대전" },
  { label: "충남", code: "312", name: "충남" },
  { label: "세종", code: "338", name: "세종" },
  { label: "충북", code: "360", name: "충북" },
  { label: "인천", code: "400", name: "인천" },
  { label: "경기", code: "410", name: "경기" },
  { label: "광주", code: "500", name: "광주" },
  { label: "전남", code: "513", name: "전남" },
  { label: "전북", code: "560", name: "전북" },
  { label: "부산", code: "600", name: "부산" },
  { label: "경남", code: "621", name: "경남" },
  { label: "울산", code: "680", name: "울산" },
  { label: "제주", code: "690", name: "제주" },
  { label: "대구", code: "700", name: "대구" },
  { label: "경북", code: "712", name: "경북" },
];

interface FilterBarProps {
  sido: string;         // 지역명 (공급지역명, e.g. "서울")
  statYm: string;       // 조회 연월 YYYY-MM
  onChange: (key: "sido" | "statYm", value: string) => void;
}

export default function FilterBar({ sido, statYm, onChange }: FilterBarProps) {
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
            <option key={s.code} value={s.name}>{s.label}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500">조회 연월</label>
        <input
          type="month"
          value={statYm}
          onChange={(e) => onChange("statYm", e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
