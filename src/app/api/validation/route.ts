import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { buildValidationItems, VALIDATION_CATALOG } from "@/lib/validation";
import { assessmentRetestStats, assessmentSampleCounts } from "@/lib/validation-stats";

export async function GET() {
  return NextResponse.json({
    catalog: VALIDATION_CATALOG,
    items: buildValidationItems(assessmentSampleCounts(), db.validation.list(), assessmentRetestStats()),
  });
}
