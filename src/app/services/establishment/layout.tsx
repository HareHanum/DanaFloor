import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "הקמה ופרויקטים מיוחדים",
  description:
    "ליווי מקצועי למסעדות בהקמה והתאמת שירות לפי סוג העסק. הקמת מסעדה דורשת דיוק מהיום הראשון. אני מלווה עסקים חדשים משלב גיבוש הנהלים ועד לרגע הפתיחה, כדי להבטיח כניסה חלקה לעבודה.",
  path: "/services/establishment",
});

export default function ServicesEstablishmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
