import AuthorityLanding from "@/components/landing/authority-landing";
import PreviewLanding from "@/components/landing/preview-landing";

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const variant = params.variant === "preview" ? "preview" : "authority";
  return variant === "preview" ? <PreviewLanding /> : <AuthorityLanding />;
}
