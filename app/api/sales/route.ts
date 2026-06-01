import { NextRequest, NextResponse } from "next/server";
import { fetchSales } from "@/lib/api";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const data = await fetchSales({
      page: Number(sp.get("page") ?? 1),
      perPage: Number(sp.get("perPage") ?? 20),
      subscrptAreaCodeNm: sp.get("subscrptAreaCodeNm") ?? undefined,
      rcritPblancDeGte: sp.get("rcritPblancDeGte") ?? undefined,
      rcritPblancDeLte: sp.get("rcritPblancDeLte") ?? undefined,
      houseSecd: sp.get("houseSecd") ?? undefined,
    });
    return NextResponse.json(data);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
