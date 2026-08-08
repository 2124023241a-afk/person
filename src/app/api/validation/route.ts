import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { buildValidationItems, VALIDATION_CATALOG } from "@/lib/validation";
import { getValidationSnapshot } from "@/lib/validation-stats";

export async function GET() {
  const snapshot = getValidationSnapshot();
  return NextResponse.json({
    catalog: VALIDATION_CATALOG,
    items: buildValidationItems(snapshot.samples, db.validation.list(), snapshot.retest),
  });
}
