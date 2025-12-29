import { NextResponse } from "next/server";
import { wallets } from "@/lib/data";

export async function GET(request: Request) {
  return NextResponse.json(wallets);
}