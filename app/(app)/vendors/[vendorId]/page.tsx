import { redirect } from "next/navigation";

export default async function VendorRootPage({
  params,
}: {
  params: Promise<{ vendorId: string }>;
}) {
  const { vendorId } = await params;
  redirect(`/vendors/${vendorId}/overview`);
}
