import type { Metadata } from "next";
import PishEnterpriseDemo from "@/components/demo/PishEnterpriseDemo";

export const metadata: Metadata = {
  title: "Demo interactiva | PISH Business OS",
  description: "Demo navegable del dashboard ejecutivo de PISH Business OS.",
  robots: { index: false, follow: false },
};

export default function DemoPage() {
  return <PishEnterpriseDemo />;
}
