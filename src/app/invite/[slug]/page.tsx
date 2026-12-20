import { notFound } from "next/navigation";
import { InvitationView } from "@/components/invitation/InvitationView";
import { getInvitationPayload } from "@/lib/invite";

export const dynamic = "force-dynamic";

export default async function InvitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const payload = await getInvitationPayload(slug);
  if (!payload) {
    notFound();
  }

  return <InvitationView payload={payload} />;
}
