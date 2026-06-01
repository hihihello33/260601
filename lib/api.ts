import { ApiResponse, SaleItem, CompetitionItem, ApplicantItem, SpecialSupplyItem } from "./types";

const BASE = "https://apis.data.go.kr/B551537";

function parseItems<T>(body: string): ApiResponse<T> {
  try {
    const parsed = JSON.parse(body);
    const res = parsed?.response;
    const header = res?.header;
    if (header?.resultCode !== "00") {
      throw new Error(header?.resultMsg ?? "API 오류");
    }
    const body2 = res?.body;
    const rawItems = body2?.items?.item ?? [];
    const items: T[] = Array.isArray(rawItems) ? rawItems : [rawItems];
    return {
      items,
      totalCount: Number(body2?.totalCount ?? 0),
      pageNo: Number(body2?.pageNo ?? 1),
      numOfRows: Number(body2?.numOfRows ?? 10),
    };
  } catch {
    throw new Error("응답 파싱 실패");
  }
}

async function fetchApi(endpoint: string, params: Record<string, string>): Promise<string> {
  const key = process.env.PUBLIC_DATA_API_KEY;
  if (!key) throw new Error("API 키가 설정되지 않았습니다.");

  const url = new URL(`${BASE}/${endpoint}`);
  url.searchParams.set("serviceKey", key);
  url.searchParams.set("_type", "json");
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

export async function fetchSales(params: {
  pageNo?: string;
  numOfRows?: string;
  houseSecd?: string;
  sido?: string;
  startdate?: string;
  enddate?: string;
}): Promise<ApiResponse<SaleItem>> {
  const body = await fetchApi("APT_APLC_KNDCD_INFO/getAPTLttotPblancDetail", {
    pageNo: params.pageNo ?? "1",
    numOfRows: params.numOfRows ?? "20",
    ...params,
  });
  return parseItems<SaleItem>(body);
}

export async function fetchCompetition(params: {
  pageNo?: string;
  numOfRows?: string;
  houseManageNo?: string;
}): Promise<ApiResponse<CompetitionItem>> {
  const body = await fetchApi("CMPET_RATE_SRVC/getCmpetRateInfoDetail", {
    pageNo: params.pageNo ?? "1",
    numOfRows: params.numOfRows ?? "20",
    ...params,
  });
  return parseItems<CompetitionItem>(body);
}

export async function fetchSpecialSupply(params: {
  pageNo?: string;
  numOfRows?: string;
  houseManageNo?: string;
}): Promise<ApiResponse<SpecialSupplyItem>> {
  const body = await fetchApi("CMPET_RATE_SRVC/getSpsplyInfoDetail", {
    pageNo: params.pageNo ?? "1",
    numOfRows: params.numOfRows ?? "20",
    ...params,
  });
  return parseItems<SpecialSupplyItem>(body);
}

export async function fetchApplicants(params: {
  pageNo?: string;
  numOfRows?: string;
  houseManageNo?: string;
}): Promise<ApiResponse<ApplicantItem>> {
  const body = await fetchApi("APT_APPLICANT_DETAIL/getAptApplicantDetailInfo", {
    pageNo: params.pageNo ?? "1",
    numOfRows: params.numOfRows ?? "20",
    ...params,
  });
  return parseItems<ApplicantItem>(body);
}
