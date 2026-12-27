import React from "react";
import { SERVICE_OPTIONS, type ServiceOption } from "@/lib/site-config";
import { StudioLandingClient } from "@/components/StudioLandingClient";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const matched = SERVICE_OPTIONS.find((s) => s === params.service) as
    | ServiceOption
    | undefined;

  return <StudioLandingClient initialService={matched} />;
}
