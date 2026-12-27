import { NextResponse } from "next/server";
import { listWebhooks } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ webhooks: listWebhooks() });
}
