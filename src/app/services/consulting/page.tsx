"use client";

import ServicePageLayout from "@/components/sections/ServicePageLayout";
import CaseStory from "@/components/sections/CaseStory";
import { Search } from "lucide-react";
import { CONSULTING_BOOKING, CONSULTING_FAQS, CONSULTING_TITLE } from "./content";

export default function ConsultingPage() {
  return (
    <ServicePageLayout
      icon={Search}
      backLink="/services"
      backText="חזרה לשירותים"
      title={CONSULTING_TITLE}
      subtitle="יועצת מסעדות מהפלור"
      heroDescription="כדי שמסעדה תצליח, האוכל הוא רק חצי מהסיפור. החצי השני הוא השירות, המכירה וניהול הצוות, ושם אני עובדת: בפלור, בזמן שירות, ולא במשרד."
      booking={CONSULTING_BOOKING}
      heroVideo="/media/consulting-video.mp4"
      problemTitle="שלושה דברים שאני מחזקת בעסק"
      problemDescription="שירות: איך הצוות מקבל, מלווה ונפרד מהאורח, ואיפה החוויה נשברת בעומס. מכירה: איפה מתפספסות הזדמנויות, ואיך הצוות ממליץ ומוכר בטבעיות כחלק מהשירות. ניהול צוות: ספר נהלים ושפת שירות אחידה, שגרות לכל משמרת, וכלים למנהלים ולאחמ&quot;שים להוביל את הצוות."
      solutionTitle=""
      solutionDescription=""
      includesTitle='מה קורה ב"יום שטח"?'
      includesList={[
        "תצפית מלאה על הפלור והמטבח בזמן אמת",
        "ניתוח תנועה וזמני תגובה",
        "זיהוי פערים בשירות",
        "עבודה אישית עם מלצרים",
        "ליווי ברמנים בשירות ובדיקת תסריטי מכירה",
        "הפקת מסמך אבחון (דוח מקצועי) עם המלצות מעשיות לשיפור",
      ]}
      processSteps={[
        {
          number: "1",
          title: "שיחת היכרות",
          description:
            "נכיר את העסק, נבין את האתגרים שלכם ונתאים את תהליך האבחון לצרכים הספציפיים.",
        },
        {
          number: "2",
          title: "יום אבחון בשטח",
          description:
            "אגיע לעסק ליום עבודה מלא. אתבונן, אתעד ואבחן את כל מה שקורה – מהמטבח ועד השולחן.",
        },
        {
          number: "3",
          title: "ניתוח וכתיבת דוח",
          description:
            "אנתח את הממצאים ואכתוב דוח מקיף עם המלצות מעשיות וסדרי עדיפויות ליישום.",
        },
        {
          number: "4",
          title: "שיחת סיכום והכוונה",
          description:
            "ניפגש לשיחה מסכמת שבה נעבור על הדוח, אסביר את ההמלצות ואענה על כל שאלה.",
        },
      ]}
      faqs={CONSULTING_FAQS}
      ctaTitle="אם יש עומס, חוסר שקט או תחושה שמשהו לא יושב במקום –"
      ctaDescription="זה סימן לעצור רגע ולעבוד חכם."
    >
      <CaseStory
        title="מסעדה שהמחזור החודשי שלה גדל פי שלושה"
        before="קיבלתי מקום שעבד קשה, אבל המחזור החודשי שלו היה נמוך מאוד."
        actions={[
          "כמה הדרכות רצופות לצוות, אחת אחרי השנייה",
          "ליווי בסרוויסים עצמם, יחד עם המנהלת ומנהלי המשמרות",
          "בניית שגרות עבודה נכונות לכל משמרת",
          "עבודה עם הצוות על דרך עבודה יעילה יותר בפלור",
        ]}
        result="המחזור החודשי של המקום גדל פי שלושה."
      />
    </ServicePageLayout>
  );
}
