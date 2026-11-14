import { NextResponse } from "next/server";
import { steps } from "@/content/landing";

// Мок-эндпоинт: GET /api/steps. Потом заменяется на реальный бэкенд.
export function GET() {
  return NextResponse.json({ steps });
}
