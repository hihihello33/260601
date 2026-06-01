import {
  OdcloudResponse, SaleItem, CompetitionItem, SpecialSupplyItem,
  ReqstAreaItem, PrzwnerAreaItem, CmpetrtAreaItem,
} from "./types";

const BASE = "https://api.odcloud.kr/api";

// cond 파라미터 빌더: [{ field: "FIELD", op: "EQ"|"LTE"|"GTE"|"LIKE", val: string }]
// ※ 배열로 둬야 같은 필드(RCRIT_PBLANC_DE, STAT_DE 등)에 GTE/LTE 두 조건을 동시에 줄 수 있다.
type Cond = { field: string; op: string; val: string }[];

async function fetchOdcloud<T>(
  service: string,
  operation: string,
  page: number,
  perPage: number,
  cond: Cond = [],
): Promise<OdcloudResponse<T>> {
  const key = process.env.PUBLIC_DATA_API_KEY;
  if (!key) throw new Error("API 키가 설정되지 않았습니다.");

  const params = new URLSearchParams({
    page: String(page),
    perPage: String(perPage),
    serviceKey: key,
  });
  for (const { field, op, val } of cond) {
    if (val) params.append(`cond[${field}::${op}]`, val);
  }

  const url = `${BASE}/${service}/v1/${operation}?${params.toString()}`;
  const res = await fetch(url, { cache: "no-store" });
  const text = await res.text();

  if (!res.ok) {
    throw new Error(`API 오류 (HTTP ${res.status}): ${text.slice(0, 200)}`);
  }

  try {
    return JSON.parse(text) as OdcloudResponse<T>;
  } catch {
    throw new Error(`JSON 파싱 실패: ${text.slice(0, 200)}`);
  }
}

// ── 분양정보 (ApplyhomeInfoDetailSvc) ───────────────────────────────
export async function fetchSales(params: {
  page?: number;
  perPage?: number;
  subscrptAreaCodeNm?: string; // 공급지역명 (서울, 경기 ...)
  rcritPblancDeGte?: string;   // 모집공고일 >= YYYY-MM-DD
  rcritPblancDeLte?: string;   // 모집공고일 <= YYYY-MM-DD
  houseSecd?: string;          // 주택구분코드 (01=APT)
}) {
  const cond: Cond = [];
  if (params.subscrptAreaCodeNm) cond.push({ field: "SUBSCRPT_AREA_CODE_NM", op: "EQ",  val: params.subscrptAreaCodeNm });
  if (params.rcritPblancDeGte)   cond.push({ field: "RCRIT_PBLANC_DE",       op: "GTE", val: params.rcritPblancDeGte });
  if (params.rcritPblancDeLte)   cond.push({ field: "RCRIT_PBLANC_DE",       op: "LTE", val: params.rcritPblancDeLte });
  if (params.houseSecd)          cond.push({ field: "HOUSE_SECD",            op: "EQ",  val: params.houseSecd });

  return fetchOdcloud<SaleItem>(
    "ApplyhomeInfoDetailSvc",
    "getAPTLttotPblancDetail",
    params.page ?? 1,
    params.perPage ?? 20,
    cond,
  );
}

// ── APT 경쟁률 (ApplyhomeInfoCmpetRtSvc) ────────────────────────────
export async function fetchCompetition(params: {
  page?: number;
  perPage?: number;
  houseManageNo?: string;
  pblancNo?: string;
}) {
  const cond: Cond = [];
  if (params.houseManageNo) cond.push({ field: "HOUSE_MANAGE_NO", op: "EQ", val: params.houseManageNo });
  if (params.pblancNo)      cond.push({ field: "PBLANC_NO",       op: "EQ", val: params.pblancNo });

  return fetchOdcloud<CompetitionItem>(
    "ApplyhomeInfoCmpetRtSvc",
    "getAPTLttotPblancCmpet",
    params.page ?? 1,
    params.perPage ?? 100,
    cond,
  );
}

// ── APT 특별공급 신청현황 (ApplyhomeInfoCmpetRtSvc) ──────────────────
export async function fetchSpecialSupply(params: {
  page?: number;
  perPage?: number;
  houseManageNo?: string;
  pblancNo?: string;
}) {
  const cond: Cond = [];
  if (params.houseManageNo) cond.push({ field: "HOUSE_MANAGE_NO", op: "EQ", val: params.houseManageNo });
  if (params.pblancNo)      cond.push({ field: "PBLANC_NO",       op: "EQ", val: params.pblancNo });

  return fetchOdcloud<SpecialSupplyItem>(
    "ApplyhomeInfoCmpetRtSvc",
    "getAPTSpsplyReqstStus",
    params.page ?? 1,
    params.perPage ?? 100,
    cond,
  );
}

// ── 지역별 신청자 통계 (ApplyhomeStatSvc) ────────────────────────────
export async function fetchReqstAreaStat(params: {
  page?: number;
  perPage?: number;
  statDeGte?: string; // YYYYMM
  statDeLte?: string;
  subscrptAreaCode?: string;
}) {
  const cond: Cond = [];
  if (params.statDeGte)        cond.push({ field: "STAT_DE",            op: "GTE", val: params.statDeGte });
  if (params.statDeLte)        cond.push({ field: "STAT_DE",            op: "LTE", val: params.statDeLte });
  if (params.subscrptAreaCode) cond.push({ field: "SUBSCRPT_AREA_CODE", op: "EQ",  val: params.subscrptAreaCode });

  return fetchOdcloud<ReqstAreaItem>(
    "ApplyhomeStatSvc",
    "getAPTReqstAreaStat",
    params.page ?? 1,
    params.perPage ?? 50,
    cond,
  );
}

// ── 지역별 당첨자 통계 (ApplyhomeStatSvc) ────────────────────────────
export async function fetchPrzwnerAreaStat(params: {
  page?: number;
  perPage?: number;
  statDeGte?: string;
  statDeLte?: string;
  subscrptAreaCode?: string;
}) {
  const cond: Cond = [];
  if (params.statDeGte)        cond.push({ field: "STAT_DE",            op: "GTE", val: params.statDeGte });
  if (params.statDeLte)        cond.push({ field: "STAT_DE",            op: "LTE", val: params.statDeLte });
  if (params.subscrptAreaCode) cond.push({ field: "SUBSCRPT_AREA_CODE", op: "EQ",  val: params.subscrptAreaCode });

  return fetchOdcloud<PrzwnerAreaItem>(
    "ApplyhomeStatSvc",
    "getAPTPrzwnerAreaStat",
    params.page ?? 1,
    params.perPage ?? 50,
    cond,
  );
}

// ── 지역별 경쟁률 통계 (ApplyhomeStatSvc) ────────────────────────────
export async function fetchCmpetrtAreaStat(params: {
  page?: number;
  perPage?: number;
  statDeGte?: string;
  statDeLte?: string;
  subscrptAreaCode?: string;
}) {
  const cond: Cond = [];
  if (params.statDeGte)        cond.push({ field: "STAT_DE",            op: "GTE", val: params.statDeGte });
  if (params.statDeLte)        cond.push({ field: "STAT_DE",            op: "LTE", val: params.statDeLte });
  if (params.subscrptAreaCode) cond.push({ field: "SUBSCRPT_AREA_CODE", op: "EQ",  val: params.subscrptAreaCode });

  return fetchOdcloud<CmpetrtAreaItem>(
    "ApplyhomeStatSvc",
    "getAPTCmpetrtAreaStat",
    params.page ?? 1,
    params.perPage ?? 50,
    cond,
  );
}
