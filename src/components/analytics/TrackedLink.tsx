"use client";

import React from "react";
import Link from "next/link";
import { trackPlanSelect } from "@/lib/analytics";

export function TrackedPlanLink({
  href,
  planId,
  planName,
  className,
  children,
}: {
  href: string;
  planId: string;
  planName: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={() => trackPlanSelect({ planId, planName })}
      className={className}
    >
      {children}
    </Link>
  );
}
