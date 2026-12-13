"use client";

import ServicePageLayout from "@/components/sections/ServicePageLayout";
import CaseStory from "@/components/sections/CaseStory";
import { Building2 } from "lucide-react";
import {
  ESTABLISHMENT_BOOKING,
  ESTABLISHMENT_FAQS,
  ESTABLISHMENT_INCLUDES,
  ESTABLISHMENT_TITLE,
} from "./content";

export default function EstablishmentPage() {
  return (
    <ServicePageLayout
      icon={Building2}
      backLink="/services"
      backText="חזרה לשירותים"
      title={ESTABLISHMENT_TITLE}
      subtitle="צוות מוכן מהיום הראשון"
      heroDescription="מסעדה חדשה נבחנת מהערב הראשון, והצוות הוא מה שהאורחים פוגשים. אני מלווה את ההקמה עם דגש על בניית הצוות, נהלי השירות ותרגול לפני הפתיחה, כדי שהפתיחה לא תהיה הפעם הראשונה שהצוות עובד יחד."
      booking={ESTABLISHMENT_BOOKING}
      heroVideo="/media/establishment-video.mp4"
      problemTitle="למי הליווי מתאים"
      problemDescription="לבעלי מסעדות, בתי קפה וברים לפני פתיחה, מהשלב שבו יש קונספט ועוד אין צוות ועד ימי ההרצה. הליווי מתאים למסעדות גדולות וקטנות, לבתי קפה, לעגלות קפה ולמלונות, וכל תהליך נבנה לפי סוג העסק, הקהל ולוח הזמנים עד הפתיחה."
      solutionTitle=""
      solutionDescription=""
      includesTitle="מה הליווי כולל"
      includesList={ESTABLISHMENT_INCLUDES}
      processTitle="שלבי ליווי הקמת מסעדה"
      processSteps={[
        {
          number: "1",
          title: "הכרות ותכנון",
          description:
            "נכיר את החזון שלכם, נבין את קהל היעד ונתכנן את מבנה העבודה והסטנדרטים.",
        },
        {
          number: "2",
          title: "בניית תשתית",
          description:
            "כתיבת ספר מסעדה, נהלים, תסריטי שירות ותנועת פלור – כל מה שהצוות צריך לדעת.",
        },
        {
          number: "3",
          title: "גיוס והדרכה",
          description:
            "בניית צוות, הדרכות תפריט, שירות וקפה, הטמעת נהלים וניהול פלור.",
        },
        {
          number: "4",
          title: "פתיחה וליווי",
          description:
            "יום שטח לפני פתיחה עם תצפיות וסימולציות, ליווי צמוד בימים הראשונים ותיקונים בזמן אמת.",
        },
      ]}
      faqs={ESTABLISHMENT_FAQS}
      ctaTitle="מקימים עסק חדש?"
      ctaDescription="בואו נבנה יחד תשתית מקצועית שתחזיק לאורך שנים."
    >
      <CaseStory
        title="מסעדה חדשה, מהקונספט ועד שהיא עובדת לבד"
        before="ליוויתי הקמה של מסעדה חדשה ממש מהשלב הראשון: ה'אני מאמין' שלהם, מה הם רוצים להיות, עוד לפני שהיה צוות."
        actions={[
          "תוכנית עבודה מסודרת, עם תאריכים לכל המשימות שצריך לסיים לפני ההרצה",
          "אפיון סוג האנשים שהם רוצים לעבוד איתם, כדי שהעסק יעבוד בשבילם",
          "ספר מסעדה עם כל הנהלים, כדי לעבוד נכון כבר מההתחלה",
          "הדרכות לצוות בשירות, מכירה, אלכוהול ועוד",
          "ליווי פיזי בימי ההרצה, כדי שהתיאוריה תהפוך לעבודה בפועל",
        ]}
        result="היום הם עובדים לבד: לכל מנהל יש הגדרת תפקיד ברורה, המחזורים יפים מאוד, והעסק קל לתפעול."
      />
    </ServicePageLayout>
  );
}
