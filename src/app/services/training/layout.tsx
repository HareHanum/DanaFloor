import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { TRAINING_DESCRIPTION, TRAINING_TITLE } from "./content";

// This layout wraps every page under /services/training. Each training page
// sets its own metadata, so this one applies to the index page only. The
// structured data is rendered by the index page itself for the same reason.
export const metadata: Metadata = pageMetadata({
  title: TRAINING_TITLE,
  description: TRAINING_DESCRIPTION,
  path: "/services/training",
});

export default function ServicesTrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
