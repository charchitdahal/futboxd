import { NextResponse } from "next/server";
import { getFixtures } from "@/lib/api-football";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") ?? new Date().toISOString().slice(0, 10);

  const data = await getFixtures(date);

  return NextResponse.json({
    date,
    matches: data,
  });
}
