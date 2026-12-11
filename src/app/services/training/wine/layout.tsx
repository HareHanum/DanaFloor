import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הדרכת יין ואלכוהול",
  description:
    "ידע מעשי וביטחון בעולם היין והאלכוהול, לצד יכולת להמליץ ולמכור בצורה מקצועית ונעימה.",
  path: "/services/training/wine",
});

export default function ServicesTrainingWineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
