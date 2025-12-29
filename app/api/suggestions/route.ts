import { NextResponse } from "next/server";
import { suggestions } from "@/lib/data";

export async function GET() {
  return NextResponse.json(suggestions);
}
