import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ייעוץ והדרכת שירות למלונות",
  description:
    "ייעוץ והדרכת שירות למלונות: הדרכת צוותי לובי, מסעדה, חדר אוכל ובר, תיאום בין מחלקות ושיפור חוויית האורח מהכניסה ועד היציאה. למלונות בוטיק, נופש ועסקים.",
  path: "/services/hotels",
});

export default function ServicesHotelsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
