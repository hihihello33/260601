import { NextRequest, NextResponse } from "next/server";
import { fetchSpecialSupply } from "@/lib/api";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const data = await fetchSpecialSupply({
      pageNo: sp.get("pageNo") ?? "1",
      numOfRows: sp.get("numOfRows") ?? "20",
      houseManageNo: sp.get("houseManageNo") ?? undefined,
    });
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
