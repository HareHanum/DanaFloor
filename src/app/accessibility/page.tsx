import SellerDetails from "@/components/ui/SellerDetails";

// Every claim here was checked on the site itself (see docs/PROJECT.md,
// 2026-12-24). Re-check before changing a claim or the date.

const text = "text-[var(--text-secondary)]";
const list = `${text} list-disc pr-6 space-y-2`;

export default function AccessibilityPage() {
  return (
    <main id="main-content">
      <section className="bg-[var(--foreground)] text-white pt-32 lg:pt-40 pb-16 lg:pb-20">
        <div className="container-custom">
          <h1 className="text-4xl lg:text-5xl font-bold mb-3">הצהרת נגישות</h1>
          <p className="text-2xl text-gray-300">עודכן לאחרונה: דצמבר 2026</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold mb-4">1. כללי</h2>
              <p className={text}>
                חשוב לנו שכל אדם, גם עם מוגבלות, יוכל להשתמש באתר floor-dana.com. אנחנו פועלים להנגיש אותו לפי חוק שוויון זכויות לאנשים עם מוגבלות, התשנ&quot;ח-1998, ולפי תקן ישראלי 5568, המבוסס על הנחיות WCAG. ההנגשה עדיין לא מלאה, ובסעיף 4 מפורט מה חסר.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">2. מה הונגש באתר</h2>
              <ul className={list}>
                <li>אפשר לנווט במקלדת בלבד, והרכיב שנמצא במיקוד מסומן במסגרת.</li>
                <li>קישור &quot;דלג לתוכן הראשי&quot; מופיע בלחיצה הראשונה על Tab.</li>
                <li>לכפתורים, לשדות בטפסים ולתמונות יש תיאור לתוכנות הקראת מסך.</li>
                <li>האתר מוגדר בעברית ומימין לשמאל, ומותאם למחשב ולטלפון.</li>
                <li>מי שהגדיר במכשיר שלו הפחתת תנועה יראה פחות אנימציות.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">3. תפריט הנגישות</h2>
              <p className={`${text} mb-3`}>
                הכפתור העגול עם סמל האדם, בפינה השמאלית התחתונה של כל עמוד, פותח תפריט עם האפשרויות הבאות:
              </p>
              <ul className={list}>
                <li>הגדלה והקטנה של הטקסט</li>
                <li>ניגודיות גבוהה</li>
                <li>הדגשת קישורים</li>
                <li>סמן גדול</li>
                <li>עצירת אנימציות וסרטוני רקע</li>
              </ul>
              <p className={`${text} mt-3`}>
                הבחירה נשמרת בדפדפן שלך וחלה על כל עמודי האתר. אפשר לסגור את התפריט במקש Esc, ולבטל את הכול בלחיצה על &quot;איפוס הגדרות&quot;.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">4. מה עדיין לא נגיש</h2>
              <ul className={list}>
                <li>
                  בתצוגה הרגילה, הניגודיות של טקסט וכפתורים בכתום ושל חלק מהטקסטים האפורים נמוכה מהנדרש בתקן. במצב &quot;ניגודיות גבוהה&quot; שבתפריט הנגישות הצבעים מתחלפים לצבעים קריאים.
                </li>
                <li>באתר עדיין אין אפשרות להוסיף כתוביות לסרטוני הקורסים, ולכן ייתכן שהסרטונים יהיו בלי כתוביות.</li>
              </ul>
              <p className={`${text} mt-3`}>
                אם משהו באתר לא נגיש לך, אפשר לפנות אלינו ונמסור לך את המידע או השירות בדרך אחרת, למשל בטלפון או בדואר אלקטרוני.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">5. איך נבדק האתר</h2>
              <p className={text}>
                בדצמבר 2026 נבדקו העמודים הראשיים של האתר בכלי בדיקה אוטומטי לפי WCAG 2.1 ברמה AA, במידות של מחשב ושל טלפון, ונבדק ניווט במקלדת בעמוד הבית. באותו אופן נבדק גם אזור הקורסים, עם קורס לדוגמה: רשימת הקורסים, עמודי השיעור, נגן הווידאו והפרופיל. בדיקה אוטומטית לא מוצאת כל בעיה, ולכן נשמח לשמוע על כל קושי.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">6. פנייה בנושא נגישות</h2>
              <p className={`${text} mb-3`}>
                כדי שנוכל לעזור מהר, כדאי לציין באיזה עמוד נתקלת בבעיה, מה ניסית לעשות, ובאיזה מכשיר ותוכנת הקראה השתמשת, אם השתמשת.
              </p>
              <SellerDetails />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
