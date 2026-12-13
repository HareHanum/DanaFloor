"use client";

import ServicePageLayout from "@/components/sections/ServicePageLayout";
import { ShieldCheck } from "lucide-react";
import {
  SHIFT_MANAGERS_BOOKING,
  SHIFT_MANAGERS_FAQS,
  SHIFT_MANAGERS_INCLUDES,
  SHIFT_MANAGERS_TITLE,
} from "./content";

export default function ShiftManagersTrainingPage() {
  return (
    <ServicePageLayout
      navMode="trainings"
      backLink="/services/training"
      backText="חזרה להדרכות"
      heroVideo="/media/training-courses-video.mp4"
      icon={ShieldCheck}
      title={SHIFT_MANAGERS_TITLE}
      subtitle="לבעלי עסקים ומנהלים"
      heroDescription='מנהל משמרת טוב לא רק פותר בעיות, הוא מונע אותן. אני מלווה את האחמ"שים שלכם במשמרות אמיתיות, עד שהם מחזיקים את העומס, נותנים משוב לצוות ועובדים לפי שגרות קבועות.'
      booking={SHIFT_MANAGERS_BOOKING}
      problemTitle="למה אחמ״שים צריכים ליווי"
      problemDescription="הרבה מנהלי משמרת קודמו מהפלור בלי הכשרה אמיתית. הם יודעים לעבוד קשה, אבל לא בהכרח יודעים להוביל את מי שעבד לצידם, לתת משוב או להחזיק את המשמרת בעומס. התוצאה היא שחיקה, תחלופה וערבים כאוטיים. הליווי נותן להם כלים, ומתרגל אותם על המשמרות שלכם."
      solutionTitle=""
      solutionDescription=""
      includesTitle="מה הליווי כולל בפועל"
      includesList={SHIFT_MANAGERS_INCLUDES}
      processSteps={[
        {
          number: "1",
          title: "תצפית ואבחון",
          description:
            "מכירה את המנהלים, צופה בהם במשמרת ומזהה איפה המשמרת נתקעת.",
        },
        {
          number: "2",
          title: "הדרכה וכלים",
          description:
            "מפגשים אישיים או בקבוצה קטנה: ניהול עומס, מתן משוב ובניית שגרות משמרת.",
        },
        {
          number: "3",
          title: "ליווי בשטח",
          description:
            "עומדת ליד המנהל במשמרת אמיתית, כולל סימולציות לחץ, ומתקנת בזמן אמת.",
        },
        {
          number: "4",
          title: "סיכום והמשך",
          description:
            "סיכום עם כל מנהל, שגרות משמרת כתובות ותוכנית התפתחות להמשך.",
        },
      ]}
      faqs={SHIFT_MANAGERS_FAQS}
      ctaTitle="רוצים מנהלי משמרת שמחזיקים את הרצפה?"
      ctaDescription="ליווי שנותן לאחמ״שים ביטחון וכלים לנהל משמרת בעומס."
    />
  );
}
