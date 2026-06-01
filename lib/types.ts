// ── API A: 분양정보 (ApplyhomeInfoDetailSvc) ──────────────────────────
export interface SaleItem {
  HOUSE_MANAGE_NO: string;
  PBLANC_NO: string;
  HOUSE_NM: string;
  HOUSE_SECD: string;
  HOUSE_SECD_NM: string;
  HOUSE_DTL_SECD_NM: string;
  SUBSCRPT_AREA_CODE: string;
  SUBSCRPT_AREA_CODE_NM: string;
  HSSPLY_ADRES: string;
  TOT_SUPLY_HSHLDCO: number;
  RCRIT_PBLANC_DE: string;    // 모집공고일 YYYY-MM-DD
  RCEPT_BGNDE: string;        // 청약접수시작일
  RCEPT_ENDDE: string;        // 청약접수종료일
  SPSPLY_RCEPT_BGNDE: string;
  SPSPLY_RCEPT_ENDDE: string;
  PRZWNER_PRESNATN_DE: string; // 당첨자발표일
  CNTRCT_CNCLS_BGNDE: string;  // 계약시작일
  CNTRCT_CNCLS_ENDDE: string;  // 계약종료일
  BSNS_MBY_NM: string;         // 사업주체(시행사)
  CNSTRCT_ENTRPS_NM: string;   // 건설업체(시공사)
  MVN_PREARNGE_YM: string;     // 입주예정월
  HMPG_ADRES: string;
  PBLANC_URL: string;
}

// ── API B: 경쟁률 (ApplyhomeInfoCmpetRtSvc) ──────────────────────────
export interface CompetitionItem {
  HOUSE_MANAGE_NO: number;
  PBLANC_NO: number;
  MODEL_NO: string;
  HOUSE_TY: string;           // 주택형
  SUPLY_HSHLDCO: number;      // 공급세대수
  SUBSCRPT_RANK_CODE: number; // 순위
  RESIDE_SECD: string;        // 거주코드
  RESIDE_SENM: string;        // 거주지역명
  REQ_CNT: string;            // 접수건수
  CMPET_RATE: string;         // 경쟁률
}

// APT 특별공급 신청현황 (getAPTSpsplyReqstStus)
// ※ 가이드 응답명세 기준. 배정세대수(_HSHLDCO)와 접수건수(_CNT, 지역별 분리)로 구성된다.
export interface SpecialSupplyItem {
  HOUSE_MANAGE_NO: string;
  PBLANC_NO: string;
  HOUSE_TY: string;             // 주택형
  SPSPLY_HSHLDCO: number;       // 특별공급 총 공급세대수

  // ── 유형별 배정세대수 ──────────────────────────────
  MNYCH_HSHLDCO: number;             // 다자녀
  NWWDS_NMTW_HSHLDCO: number;        // 신혼부부
  LFE_FRST_HSHLDCO: number;          // 생애최초
  YGMN_HSHLDCO: number;              // 청년
  OLD_PARNTS_SUPORT_HSHLDCO: number; // 노부모부양
  NWBB_NWBBSHR_HSHLDCO: number;      // 신생아
  INSTT_RECOMEND_HSHLDCO: number;    // 기관추천
  TRANSR_INSTT_ENFSN_HSHLDCO: number;// 이전기관

  // ── 유형별 접수건수 (해당지역/기타경기/기타지역) ────
  CRSPAREA_MNYCH_CNT: number; CTPRVN_MNYCH_CNT: number; ETC_AREA_MNYCH_CNT: number;
  CRSPAREA_NWWDS_NMTW_CNT: number; CTPRVN_NWWDS_NMTW_CNT: number; ETC_AREA_NWWDS_NMTW_CNT: number;
  CRSPAREA_LFE_FRST_CNT: number; CTPRVN_LFE_FRST_CNT: number; ETC_AREA_LFE_FRST_CNT: number;
  CRSPAREA_YGMN_CNT: number; CTPRVN_YGMN_CNT: number; ETC_AREA_YGMN_CNT: number;
  CRSPAREA_OPS_CNT: number; CTPRVN_OPS_CNT: number; ETC_AREA_OPS_CNT: number; // 노부모(OPS)
  CRSPAREA_NWBB_NWBBSHR_CNT: number; CTPRVN_NWBB_NWBBSHR_CNT: number; ETC_AREA_NWBB_NWBBSHR_CNT: number;
  INSTT_RECOMEND_DCSN_CNT: number;   // 기관추천 접수(확정)
  INSTT_RECOMEND_PREPAR_CNT: number; // 기관추천 예비자 접수
  TRANSR_INSTT_ENFSN_CNT: number;    // 이전기관 접수

  SUBSCRPT_RESULT_NM: string;        // 청약결과
}

// ── API C: 신청·당첨자 통계 (ApplyhomeStatSvc) ───────────────────────
export interface ReqstAreaItem {
  STAT_DE: string;               // 제공연월 YYYYMM
  SUBSCRPT_AREA_CODE: string;
  SUBSCRPT_AREA_CODE_NM: string;
  AGE_30: number;
  AGE_40: number;
  AGE_50: number;
  AGE_60: number;
}

export interface PrzwnerAreaItem {
  STAT_DE: string;
  SUBSCRPT_AREA_CODE: string;
  SUBSCRPT_AREA_CODE_NM: string;
  AGE_30: number;
  AGE_40: number;
  AGE_50: number;
  AGE_60: number;
}

export interface CmpetrtAreaItem {
  STAT_DE: string;
  SUBSCRPT_AREA_CODE: string;
  SUBSCRPT_AREA_CODE_NM: string;
  HOUSE_MANAGE_NO: string;
  HOUSE_NM: string;
  SUBSCRPT_RANK_CODE: string;
  SUPLY_HSHLDCO: number;
  RESIDE_SECD: string;
  RESIDE_SENM: string;
  REQ_CNT: number;
  CMPET_RATE: string;
}

export interface OdcloudResponse<T> {
  data: T[];
  totalCount: number;
  page: number;
  perPage: number;
  currentCount: number;
}
