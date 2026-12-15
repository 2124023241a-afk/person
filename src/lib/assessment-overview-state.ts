export type OverviewResponseState = "redirect" | "retry" | "ready";

export function resolveOverviewResponse(status: number, ok: boolean): OverviewResponseState {
  if (status === 401) return "redirect";
  return ok ? "ready" : "retry";
}
