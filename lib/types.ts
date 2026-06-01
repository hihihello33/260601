// 분양정보 (API C)
export interface SaleItem {
  houseManageNo: string;    // 주택관리번호
  houseName: string;        // 주택명
  hssplyAdres: string;      // 공급위치
  totSuplyHshldco: number;  // 공급세대수(계)
  rcritPblancDe: string;    // 모집공고일
  subscrptRceptBgnde: string; // 청약접수시작일
  subscrptRceptEndde: string; // 청약접수종료일
  przwnerPresnatnDe: string;  // 당첨자발표일
  hssplyCtprvnNm: string;   // 공급지역(시도)
  hssplyCtprvnLgnm: string; // 공급지역(시군구)
}

// 경쟁률 (API B)
export interface CompetitionItem {
  houseManageNo: string;
  houseName: string;
  hssplyAdres: string;
  houseDtlSecd: string;     // 주택상세구분코드
  houseDtlSecdNm: string;   // 주택상세구분명
  suplyty: string;          // 공급유형
  suplytyNm: string;        // 공급유형명
  rceptBgnde: string;       // 접수시작일
  rceptEndde: string;       // 접수종료일
  gnrlSuplyHshldco: number; // 일반공급세대수
  gnrlAplyCnt: number;      // 일반신청건수
  competenceRt: number;     // 경쟁률
}

// 특별공급 신청현황
export interface SpecialSupplyItem {
  houseManageNo: string;
  houseName: string;
  spsplyHshldco: number;    // 특별공급세대수
  mnych: number;            // 다자녀가구
  newMrg: number;           // 신혼부부
  old: number;              // 노부모부양
  instt: number;            // 기관추천
  etcSp: number;            // 기타
  chosung: number;          // 생애최초
}

// 신청·당첨자 (API A)
export interface ApplicantItem {
  houseManageNo: string;
  houseName: string;
  hssplyAdres: string;
  suplyty: string;
  suplytyNm: string;
  typeByAplyCnt: number;    // 유형별신청건수
  przwnerCo: number;        // 당첨자수
}

export interface ApiResponse<T> {
  items: T[];
  totalCount: number;
  pageNo: number;
  numOfRows: number;
}
