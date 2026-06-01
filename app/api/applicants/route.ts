import { NextRequest, NextResponse } from "next/server";
import { fetchReqstAreaStat, fetchPrzwnerAreaStat } from "@/lib/api";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const base = {
      page: Number(sp.get("page") ?? 1),
      perPage: Number(sp.get("perPage") ?? 50),
      statDeGte: sp.get("statDeGte") ?? undefined,
      statDeLte: sp.get("statDeLte") ?? undefined,
      subscrptAreaCode: sp.get("subscrptAreaCode") ?? undefined,
    };
    const [reqst, przwner] = await Promise.all([
      fetchReqstAreaStat(base),
      fetchPrzwnerAreaStat(base),
    ]);
    return NextResponse.json({ reqst, przwner });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
