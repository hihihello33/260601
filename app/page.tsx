"use client";

import { useState, useEffect, useCallback } from "react";
import FilterBar from "@/components/FilterBar";
import SalesList from "@/components/SalesList";
import CompetitionChart from "@/components/CompetitionChart";
import ApplicantsCard from "@/components/ApplicantsCard";
import {
  SaleItem, CompetitionItem, SpecialSupplyItem,
  ReqstAreaItem, PrzwnerAreaItem, OdcloudResponse,
} from "@/lib/types";

function prevMonthYm() {
  const d = new Date();
  d.setMonth(d.getMonth() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function Home() {
  const [sido, setSido] = useState("");           // 공급지역명
  const [statYm, setStatYm] = useState(prevMonthYm()); // YYYY-MM

  // 분양정보
  const [sales, setSales] = useState<SaleItem[]>([]);
  const [salesLoading, setSalesLoading] = useState(false);
  const [salesTotal, setSalesTotal] = useState(0);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 20;

  // 선택된 단지
  const [selectedHouse, setSelectedHouse] = useState<SaleItem | null>(null);
  const [competition, setCompetition] = useState<CompetitionItem[]>([]);
  const [specialSupply, setSpecialSupply] = useState<SpecialSupplyItem[]>([]);
  const [detailLoading, setDetailLoading] = useState(false);

  // 신청·당첨자 통계
  const [reqst, setReqst] = useState<ReqstAreaItem[]>([]);
  const [przwner, setPrzwner] = useState<PrzwnerAreaItem[]>([]);
  const [statLoading, setStatLoading] = useState(false);

  // ── 분양정보 조회 ───────────────────────────────────────────────
  const loadSales = useCallback(async (p = 1) => {
    setSalesLoading(true);
    try {
      const params = new URLSearchParams({ page: String(p), perPage: String(PAGE_SIZE) });
      if (sido) params.set("subscrptAreaCodeNm", sido);
      // 조회 연월 기준으로 ±3개월 범위
      const [y, m] = statYm.split("-").map(Number);
      const gte = new Date(y, m - 4, 1);
      const lte = new Date(y, m + 2, 0);
      params.set("rcritPblancDeGte", gte.toISOString().slice(0, 10));
      params.set("rcritPblancDeLte", lte.toISOString().slice(0, 10));

      const res = await fetch(`/api/sales?${params}`);
      const data: OdcloudResponse<SaleItem> & { error?: string } = await res.json();
      if (data.error) throw new Error(data.error);
      setSales(data.data ?? []);
      setSalesTotal(data.totalCount ?? 0);
      setSelectedHouse(null);
      setCompetition([]);
      setSpecialSupply([]);
    } catch (e) {
      console.error(e);
      setSales([]);
    } finally {
      setSalesLoading(false);
    }
  }, [sido, statYm]);

  // ── 신청·당첨자 통계 조회 ─────────────────────────────────────
  const loadStat = useCallback(async () => {
    setStatLoading(true);
    try {
      const [y, m] = statYm.split("-").map(Number);
      const ym = `${y}${String(m).padStart(2, "0")}`;
      const params = new URLSearchParams({ statDeGte: ym, statDeLte: ym, perPage: "50" });
      const res = await fetch(`/api/applicants?${params}`);
      const data: { reqst: OdcloudResponse<ReqstAreaItem>; przwner: OdcloudResponse<PrzwnerAreaItem>; error?: string } = await res.json();
      if (data.error) throw new Error(data.error);
      setReqst(data.reqst?.data ?? []);
      setPrzwner(data.przwner?.data ?? []);
    } catch (e) {
      console.error(e);
      setReqst([]); setPrzwner([]);
    } finally {
      setStatLoading(false);
    }
  }, [statYm]);

  useEffect(() => {
    setPage(1);
    loadSales(1);
    loadStat();
  }, [loadSales, loadStat]);

  // ── 단지 선택 → 경쟁률 조회 ────────────────────────────────────
  const handleSelectHouse = async (item: SaleItem) => {
    setSelectedHouse(item);
    setDetailLoading(true);
    try {
      const p = new URLSearchParams({
        houseManageNo: item.HOUSE_MANAGE_NO,
        pblancNo: item.PBLANC_NO,
        perPage: "100",
      });
      const [compRes, spRes] = await Promise.all([
        fetch(`/api/competition?${p}`).then((r) => r.json()),
        fetch(`/api/special-supply?${p}`).then((r) => r.json()),
      ]);
      setCompetition(compRes.data ?? []);
      setSpecialSupply(spRes.data ?? []);
    } catch (e) {
      console.error(e);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleFilterChange = (key: "sido" | "statYm", value: string) => {
    if (key === "sido") setSido(value);
    else setStatYm(value);
  };

  const totalPages = Math.ceil(salesTotal / PAGE_SIZE);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* 헤더 */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">청약 정보 대시보드</h1>
          <p className="text-sm text-gray-500 mt-1">한국부동산원 청약홈 공공데이터 기반</p>
        </div>

        {/* 필터 */}
        <FilterBar sido={sido} statYm={statYm} onChange={handleFilterChange} />

        {/* 분양 단지 목록 */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-gray-800">
              APT 분양 단지 목록
              {salesTotal > 0 && (
                <span className="ml-2 text-sm font-normal text-gray-400">
                  총 {salesTotal.toLocaleString()}건
                </span>
              )}
            </h2>
            {selectedHouse && (
              <span className="text-sm text-blue-600 font-medium">
                선택: {selectedHouse.HOUSE_NM}
              </span>
            )}
          </div>
          <SalesList
            items={sales}
            loading={salesLoading}
            onSelect={handleSelectHouse}
            selected={selectedHouse?.HOUSE_MANAGE_NO ?? null}
          />
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-2">
              <button
                onClick={() => { const np = page - 1; setPage(np); loadSales(np); }}
                disabled={page <= 1}
                className="px-3 py-1 text-sm rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-100"
              >이전</button>
              <span className="px-3 py-1 text-sm text-gray-600">{page} / {totalPages}</span>
              <button
                onClick={() => { const np = page + 1; setPage(np); loadSales(np); }}
                disabled={page >= totalPages}
                className="px-3 py-1 text-sm rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-100"
              >다음</button>
            </div>
          )}
        </section>

        {/* 경쟁률 차트 */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-800">
            경쟁률 및 특별공급 현황
            {selectedHouse && (
              <span className="ml-2 text-sm font-normal text-gray-500">
                — {selectedHouse.HOUSE_NM}
              </span>
            )}
          </h2>
          <CompetitionChart
            competition={competition}
            specialSupply={specialSupply}
            loading={detailLoading}
          />
        </section>

        {/* 신청·당첨자 통계 */}
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-gray-800">신청·당첨자 통계</h2>
          <ApplicantsCard
            reqst={reqst}
            przwner={przwner}
            loading={statLoading}
            statYm={statYm}
          />
        </section>
      </div>
    </main>
  );
}
