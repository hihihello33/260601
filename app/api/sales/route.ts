import { NextRequest, NextResponse } from "next/server";
import { fetchSales } from "@/lib/api";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const data = await fetchSales({
      pageNo: sp.get("pageNo") ?? "1",
      numOfRows: sp.get("numOfRows") ?? "20",
      houseSecd: sp.get("houseSecd") ?? undefined,
      sido: sp.get("sido") ?? undefined,
      startdate: sp.get("startdate") ?? undefined,
      enddate: sp.get("enddate") ?? undefined,
    });
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
