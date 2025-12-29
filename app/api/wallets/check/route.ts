import { NextResponse } from "next/server";
import { wallets } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  const wallet = wallets.find((w) => w.userId === id);

  if (wallet) {
    return NextResponse.json({ exists: true, wallet });
  } else {
    return NextResponse.json({ exists: false });
  }
}