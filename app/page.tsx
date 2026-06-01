"use client";

import { useState, useEffect, useCallback } from "react";
import FilterBar from "@/components/FilterBar";
import SalesList from "@/components/SalesList";
import CompetitionChart from "@/components/CompetitionChart";
import ApplicantsCard from "@/components/ApplicantsCard";
import { SaleItem, CompetitionItem, SpecialSupplyItem, ApplicantItem } from "@/lib/types";

function todayStr() {
  return new Date().toISOString().slice(0, 10).replace(/-/g, "");
}
function monthAgoStr() {
  const d = new Date();
  d.setMonth(d.getMonth() - 1);
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}

export default function Home() {
  const [sido, setSido] = useState("");
  const [startdate, setStartdate] = useState(monthAgoStr());
  const [enddate, setEnddate] = useState(todayStr());

  const [sales, setSales] = useState<SaleItem[]>([]);
  const [salesLoading, setSalesLoading] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<SaleItem | null>(null);

  const [competition, setCompetition] = useState<CompetitionItem[]>([]);
  const [specialSupply, setSpecialSupply] = useState<SpecialSupplyItem[]>([]);
  const [applicants, setApplicants] = useState<ApplicantItem[]>([]);
  const [detailLoading, setDetailLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const PAGE_SIZE = 20;

  const fetchSales = useCallback(async (p = 1) => {
    setSalesLoading(true);
    try {
      const params = new URLSearchParams({
        pageNo: String(p),
        numOfRows: String(PAGE_SIZE),
        ...(sido && { sido }),
        ...(startdate && { startdate }),
        ...(enddate && { enddate }),
      });
      const res = await fetch(`/api/sales?${params}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setSales(data.items ?? []);
      setTotalCount(data.totalCount ?? 0);
      setSelectedHouse(null);
      setCompetition([]);
      setSpecialSupply([]);
      setApplicants([]);
    } catch (e) {
      console.error(e);
      setSales([]);
    } finally {
      setSalesLoading(false);
    }
  }, [sido, startdate, enddate]);

  useEffect(() => {
    setPage(1);
    fetchSales(1);
  }, [fetchSales]);

  const handleSelectHouse = async (item: SaleItem) => {
    setSelectedHouse(item);
    setDetailLoading(true);
    try {
      const p = new URLSearchParams({ houseManageNo: item.houseManageNo, numOfRows: "50" });
      const [compRes, spRes, appRes] = await Promise.all([
        fetch(`/api/competition?${p}`).then((r) => r.json()),
        fetch(`/api/special-supply?${p}`).then((r) => r.json()),
        fetch(`/api/applicants?${p}`).then((r) => r.json()),
      ]);
      setCompetition(compRes.items ?? []);
      setSpecialSupply(spRes.items ?? []);
      setApplicants(appRes.items ?? []);
    } catch (e) {
      console.error(e);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleFilterChange = (key: "sido" | "startdate" | "enddate", value: string) => {
    const normalized = value.replace(/-/g, "");
    if (key === "sido") setSido(value);
    else if (key === "startdate") setStartdate(normalized);
    else setEnddate(normalized);
  };

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const toDateInput = (s: string) =>
    s.length === 8 ? `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}` : s;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* 헤더 */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">청약 정보 대시보드</h1>
          <p className="text-sm text-gray-500 mt-1">한국부동산원 청약홈 공공데이터 기반</p>
        </div>

        {/* 필터 */}
        <FilterBar
          sido={sido}
          startdate={toDateInput(startdate)}
          enddate={toDateInput(enddate)}
          onChange={handleFilterChange}
        />

        {/* 분양정보 */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-gray-800">
              분양 단지 목록
              {totalCount > 0 && (
                <span className="ml-2 text-sm font-normal text-gray-400">총 {totalCount.toLocaleString()}건</span>
              )}
            </h2>
            {selectedHouse && (
              <span className="text-sm text-blue-600 font-medium">
                선택: {selectedHouse.houseName}
              </span>
            )}
          </div>
          <SalesList
            items={sales}
            loading={salesLoading}
            onSelect={handleSelectHouse}
            selected={selectedHouse?.houseManageNo ?? null}
          />
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-2">
              <button
                onClick={() => { const np = page - 1; setPage(np); fetchSales(np); }}
                disabled={page <= 1}
                className="px-3 py-1 text-sm rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-100"
              >
                이전
              </button>
              <span className="px-3 py-1 text-sm text-gray-600">{page} / {totalPages}</span>
              <button
                onClick={() => { const np = page + 1; setPage(np); fetchSales(np); }}
                disabled={page >= totalPages}
                className="px-3 py-1 text-sm rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-100"
              >
                다음
              </button>
            </div>
          )}
        </section>

        {/* 경쟁률 차트 */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-800">경쟁률 및 특별공급 현황</h2>
          <CompetitionChart
            competition={competition}
            specialSupply={specialSupply}
            loading={detailLoading}
          />
        </section>

        {/* 신청·당첨자 현황 */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-800">신청·당첨자 현황</h2>
          <ApplicantsCard items={applicants} loading={detailLoading} />
        </section>
      </div>
    </main>
  );
}
