import { NextRequest, NextResponse } from "next/server";
import { fetchSpecialSupply } from "@/lib/api";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  try {
    const data = await fetchSpecialSupply({
      page: Number(sp.get("page") ?? 1),
      perPage: Number(sp.get("perPage") ?? 100),
      houseManageNo: sp.get("houseManageNo") ?? undefined,
      pblancNo: sp.get("pblancNo") ?? undefined,
    });
    return NextResponse.json(data);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
