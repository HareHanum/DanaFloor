"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface CaseStoryProps {
  /** Small label above the title, e.g. "סיפור מהשטח". */
  label?: string;
  title: string;
  /** Where the business started. */
  before: string;
  /** What Dana did, one item per line. */
  actions: string[];
  /** Where the business is now. */
  result: string;
}

/** A before/after success story, shown on a service page between the process and the FAQ. */
export default function CaseStory({
  label = "סיפור מהשטח",
  title,
  before,
  actions,
  result,
}: CaseStoryProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-[var(--accent)] font-bold mb-4 block text-[2rem] text-center">
            {label}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">{title}</h2>

          <div className="space-y-8 text-lg md:text-xl leading-relaxed">
            <div>
              <h3 className="text-xl font-bold mb-2">איפה הם היו</h3>
              <p className="text-[var(--text-secondary)]">{before}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">מה עשינו</h3>
              <ul className="list-disc pr-6 space-y-2 text-[var(--text-secondary)]">
                {actions.map((action, i) => (
                  <li key={i}>{action}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 rounded-xl bg-[var(--accent)]/10 border-r-4 border-[var(--accent)]">
              <h3 className="text-xl font-bold mb-2">התוצאה</h3>
              <p className="text-[var(--text-primary)]">{result}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
