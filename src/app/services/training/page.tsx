"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import BookCall from "@/components/ui/BookCall";
import { jsonLdString, serviceJsonLd } from "@/lib/seo";
import {
  TRAINING_BOOKING,
  TRAINING_DESCRIPTION,
  TRAINING_FAQS,
  TRAINING_TITLE,
} from "./content";
import {
  HandHelping,
  TrendingUp,
  UserCog,
  ClipboardList,
  ArrowLeft,
  UtensilsCrossed,
  Wine,
  Heart,
  DoorOpen,
  Beer,
  ShieldCheck,
  Coffee,
  Check,
  ChevronDown,
} from "lucide-react";

const forWhom = [
  "בעלי מסעדות, בתי קפה וברים שרוצים שירות אחיד ומכירה טבעית יותר",
  "מנהלים עם צוות חדש או תחלופה גבוהה, שצריכים סטנדרט שאפשר להעביר לכל עובד חדש",
  "צוותים ותיקים שעובדים קשה, אבל כל אחד נותן שירות אחר",
  "עסקים לפני פתיחה, שצריכים צוות מוכן מהיום הראשון",
  "מלונות ועסקי אירוח שרוצים חוויית אורח אחידה בכל המשמרות",
];

const practice = [
  "שלבי השירות: קבלת אורח, הושבה, הזמנה, ליווי הארוחה וסיום ביקור",
  "מכירה טבעית שלא מרגישה דוחפת: המלצה, אפסייל והגדלת החשבון הממוצע",
  "הצגת התפריט, המנות והמשקאות בביטחון",
  "עבודה בעומס ותיאום בין פלור, מטבח ובר",
  "טיפול בתלונות, בתקלות ובאורחים מורכבים",
  "ניהול משמרת לאחמ\"שים: קצב, החלטות והובלת הצוות",
];

const bookingSteps = [
  {
    title: "שולחים הודעה",
    description:
      "ממלאים טופס קצר, שולחים הודעה בוואטסאפ או מתקשרים. מספיק לספר בכמה מילים על העסק ועל הצוות.",
  },
  {
    title: "שיחת היכרות",
    description:
      "נבין יחד מה קורה אצלכם בשירות ובמכירה, ומה הצוות צריך לתרגל.",
  },
  {
    title: "הצעה מסודרת",
    description:
      "אני בונה תהליך שמתאים למקום ושולחת הצעה. הדרכה עולה בדרך כלל 1,500 עד 2,500 ש\"ח לפני מע\"מ.",
  },
];

const trainingTypes: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  href: string;
}[] = [
  {
    icon: HandHelping,
    title: "הדרכת שירות",
    description:
      "תסריטי שירות בכל שלבי חוויית הלקוח, התאמת תקשורת לסוגי לקוחות שונים, טיפול בתלונות ושחזור חוויה – והתנהלות מקצועית גם בשעות העומס.",
    href: "/services/training/service",
  },
  {
    icon: TrendingUp,
    title: "הדרכת מכירה",
    description:
      "הדרכה שמלמדת את הצוות למכור בצורה אלגנטית, טבעית ולא דוחפת – כחלק בלתי נפרד מהשירות. זיהוי הזדמנויות בזמן אמת, הגדלת ממוצע לסועד והצעת ערך מדויקת.",
    href: "/services/training/sales",
  },
  {
    icon: UtensilsCrossed,
    title: "הדרכת תפריט",
    description:
      "העמקת היכרות הצוות עם התפריט וחיזוק הביטחון בהצגת מנות, משקאות והתאמות לאורחים שונים. לספר את הסיפור שמאחורי המנה וליצור חוויה מקצועית מההזמנה ועד ההגשה.",
    href: "/services/training/menu",
  },
  {
    icon: Wine,
    title: "הדרכת יין ואלכוהול",
    description:
      "ידע מעשי וביטחון בעולם היין והאלכוהול, לצד יכולת להמליץ ולמכור בצורה מקצועית ונעימה. חיבור בין ידע, טקס הגשה וחוויית שירות – גם בשגרה וגם בעומס.",
    href: "/services/training/wine",
  },
  {
    icon: Heart,
    title: "הדרכת אירוח",
    description:
      "יצירת חוויית אירוח אנושית, חמה וזכירה – מעבר לביצוע טכני של שירות. לראות את האורח, לנהל תקשורת אמפתית וליצור \"רגעים קטנים\" שמשאירים רושם גדול.",
    href: "/services/training/hospitality",
  },
  {
    icon: DoorOpen,
    title: "הדרכת מארחות",
    description:
      "חיזוק עמדת הקבלה כנקודת מפתח בחוויית האורח ובניהול הזרימה במסעדה. שליטה בעומסים, תיאום עם הפלור והמטבח, ויצירת פתיחה מקצועית ונעימה לכל ביקור.",
    href: "/services/training/hostess",
  },
  {
    icon: Beer,
    title: "הדרכת ברמנים ושירות בר",
    description:
      "ייעול העבודה בבר, חיזוק נוכחות מקצועית ושיפור איכות השירות גם בשעות שיא. עבודה נקייה, מדויקת ובקצב נכון – תוך שמירה על קשר עם האורח.",
    href: "/services/training/bar",
  },
  {
    icon: ShieldCheck,
    title: "הדרכת אחמ\"שים ומנהלי משמרת",
    description:
      "כלים לניהול משמרת בזמן אמת, קבלת החלטות תחת לחץ והובלת צוות בצורה ברורה ובטוחה. מנהלי משמרת שיודעים לשלוט בקצב, לפתור תקלות ולהחזיק את הרצפה.",
    href: "/services/training/shift-managers",
  },
  {
    icon: Coffee,
    title: "הדרכת קפה",
    description:
      "הדרכה מקצועית שמעלה את רמת הקפה, הדיוק והאחידות – מהאספרסו ועד ההגשה ללקוח. עבודה נכונה עם הציוד, שמירה על איכות תחת לחץ וחוויית קפה שמחזקת את המותג.",
    href: "/services/training/coffee",
  },
];

export default function TrainingPage() {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const ctaRef = useRef(null);

  const gridInView = useInView(gridRef, { once: true, margin: "-100px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-100px" });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const jsonLd = serviceJsonLd({
    name: TRAINING_TITLE,
    description: TRAINING_DESCRIPTION,
    path: "/services/training",
    faqs: TRAINING_FAQS,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-20 min-h-[60vh] flex items-center overflow-hidden"
      >
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/media/training-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container-custom text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="text-[var(--accent)] font-bold text-[2rem] mb-6 block">
                לבעלי מסעדות, בתי קפה וברים
              </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3">
              {TRAINING_TITLE}
            </h1>
            <p className="text-2xl md:text-3xl text-white/80 leading-relaxed max-w-2xl">
              הדרכת מלצרים וצוותי פלור שמתקיימת אצלכם במקום. הצוות מתרגל
              שירות ומכירה על הפלור שלכם, לפי התפריט והקהל שלכם.
            </p>
            <BookCall
              service={TRAINING_BOOKING.service}
              whatsappText={TRAINING_BOOKING.whatsappText}
              className="mt-8"
            />
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[var(--background)] to-transparent hidden" />
      </section>


      {/* For whom */}
      <section className="section-padding bg-[var(--background)]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                למי ההדרכות מיועדות
              </h2>
              <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
                ההדרכות מיועדות לבעלי עסקים ולמנהלים שרוצים להדריך את הצוות
                שלהם. זה לא קורס מלצרות למי שמחפש ללמוד את המקצוע לבד: אני
                מגיעה אליכם ועובדת עם הצוות כולו.
              </p>
            </motion.div>
            <ul className="grid sm:grid-cols-2 gap-4">
              {forWhom.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 bg-white rounded-lg"
                >
                  <span className="flex-shrink-0 w-6 h-6 bg-[var(--accent)]/10 rounded-full flex items-center justify-center mt-0.5">
                    <Check size={14} className="text-[var(--accent)]" aria-hidden="true" />
                  </span>
                  <span className="text-[var(--text-primary)]">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-center text-[var(--text-secondary)] mt-8 leading-relaxed">
              כשהבעיה גדולה מהצוות, למשל סדר העבודה במשמרת או ניהול המקום,
              מתאים יותר{" "}
              <Link
                href="/services/consulting"
                className="text-[var(--accent)] font-medium underline underline-offset-4"
              >
                ייעוץ למסעדות
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* What the team practises */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                מה הצוות מתרגל
              </h2>
              <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
                התרגול נעשה במשמרת אמיתית: אני צמודה לצוות, מדגימה, מתקנת
                ונותנת משוב בזמן אמת. לא תיאוריה, אלא כלים שעובדים כבר באותו ערב.
              </p>
            </motion.div>
            <ul className="grid sm:grid-cols-2 gap-4">
              {practice.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 bg-[var(--background)] rounded-lg"
                >
                  <span className="flex-shrink-0 w-6 h-6 bg-[var(--accent)]/10 rounded-full flex items-center justify-center mt-0.5">
                    <Check size={14} className="text-[var(--accent)]" aria-hidden="true" />
                  </span>
                  <span className="text-[var(--text-primary)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Training Types Grid */}
      <section ref={gridRef} className="section-padding bg-[var(--background)]">
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={gridInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-12 text-center"
          >
            ההדרכות שלי
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {trainingTypes.map((training, index) => (
              <motion.div
                key={training.title}
                initial={{ opacity: 0, y: 30 }}
                animate={gridInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={training.href}
                  className="group block p-8 bg-white rounded-lg hover:shadow-lg transition-all duration-300 h-full"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[var(--accent)]/10 rounded-lg flex items-center justify-center group-hover:bg-[var(--accent)] transition-colors">
                      <training.icon
                        size={24}
                        className="text-[var(--accent)] group-hover:text-white transition-colors"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--accent)] transition-colors">
                        {training.title}
                      </h3>
                      <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                        {training.description}
                      </p>
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                        למידע נוסף
                        <ArrowLeft
                          size={16}
                          className="group-hover:-translate-x-1 transition-transform"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Me Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "ניסיון אמיתי",
                description:
                  "15+ שנים בשטח, מהפלור ועד ניהול. אני יודעת מה עובד כי עשיתי את זה.",
              },
              {
                title: "התאמה אישית",
                description:
                  "כל הדרכה נבנית לפי העסק שלכם, הצוות שלכם והאתגרים שלכם.",
              },
              {
                title: "תוצאות מדידות",
                description:
                  "רואים את ההבדל כבר באותו ערב. לא רק תיאוריה – כלים ליישום מיידי.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-[var(--text-secondary)]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to book a call */}
      <section className="section-padding bg-[var(--background)]">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              איך קובעים שיחה
            </h2>
            <ol className="grid md:grid-cols-3 gap-8 mb-10">
              {bookingSteps.map((step, index) => (
                <li key={step.title} className="text-center">
                  <span className="mx-auto mb-4 w-14 h-14 bg-[var(--accent)] rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {index + 1}
                  </span>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
            <BookCall
              service={TRAINING_BOOKING.service}
              whatsappText={TRAINING_BOOKING.whatsappText}
              tone="light"
              className="justify-center"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-[var(--accent)] font-bold mb-4 block text-[2rem]">
              שאלות ותשובות
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              שאלות שבעלי עסקים שואלים
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {TRAINING_FAQS.map((faq, index) => (
              <div
                key={faq.question}
                className="bg-[var(--background)] rounded-xl border border-[var(--border-light)] overflow-hidden"
              >
                <h3>
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-right cursor-pointer"
                    aria-expanded={openFaqIndex === index}
                    aria-controls={`training-faq-${index}`}
                  >
                    <span className="text-lg font-bold text-[var(--text-primary)] leading-relaxed">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={22}
                      aria-hidden="true"
                      className={`text-[var(--accent)] shrink-0 mr-4 transition-transform duration-300 ${
                        openFaqIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={`training-faq-${index}`}
                  role="region"
                  className={`grid transition-all duration-300 ease-in-out ${
                    openFaqIndex === index
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[var(--text-secondary)] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={ctaRef}
        className="section-padding bg-[var(--foreground)] text-white"
      >
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              רוצים צוות שעובד אחרת?
            </h2>
            <p className="text-white/70 text-lg mb-8">
              בואו נדבר על הדרכה שתעשה את ההבדל.
            </p>
            <BookCall
              service={TRAINING_BOOKING.service}
              whatsappText={TRAINING_BOOKING.whatsappText}
              className="justify-center"
            />
          </motion.div>
        </div>
      </section>
    </>
  );
}
