import type { Metadata } from "next";
import { Site } from "@/components/Site";

export const metadata: Metadata = { robots: { index: false } };

/* Backup: the same site with the member-app phone in the hero. */
export default function PhoneVersion() {
  return <Site hero="phone" />;
}
