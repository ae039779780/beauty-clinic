import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "אודות | ביוטי קליניק באר שבע - ד\"ר בירן",
  description: "הכירו את ד\"ר בירן, רופא עור בעל שם עולמי, ואת הצוות המקצועי של ביוטי קליניק באר שבע. מומחיות, ניסיון, ותוצאות.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">אודות ביוטי קליניק</h1>
          <div className="separator" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mt-4">
            הקליניקה המובילה לרפואה אסתטית בדרום הארץ
          </p>
        </div>
      </section>

      {/* Dr. Biran */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              {/* Photo placeholder */}
              <div className="aspect-[3/4] rounded-3xl bg-accent flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-4xl text-primary">👨‍⚕️</span>
                  </div>
                  <p className="text-gray-400 text-sm">תמונת ד&quot;ר בירן</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-secondary mb-2">ד&quot;ר בירן</h2>
              <p className="text-primary font-medium text-lg mb-6">רופא עור בעל שם עולמי | מנהל רפואי</p>

              <p className="text-gray-600 leading-relaxed mb-4">
                ד&quot;ר בירן הוא אחד מרופאי העור המובילים בעולם, עם ניסיון של עשרות שנים בתחום
                הדרמטולוגיה והרפואה האסתטית. הוא בוגר בית הספר לרפואה המוביל בישראל,
                עם התמחויות בארץ ובחו&quot;ל.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                ד&quot;ר בירן מאמין בגישה הוליסטית לטיפוח - כל טיפול מותאם באופן אישי
                לצרכים הייחודיים של כל מטופל. המטרה היא תמיד תוצאות טבעיות שמשפרות
                את המראה מבלי &quot;להיראות מטופלים&quot;.
              </p>

              <h3 className="font-bold text-secondary mb-3">תחומי התמחות:</h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {["דרמטולוגיה", "רפואה אסתטית", "טיפול PRP", "הזרקות בוטוקס", "פילרים", "טיפול בהתקרחות"].map((spec) => (
                  <span key={spec} className="bg-accent px-4 py-2 rounded-full text-sm font-medium text-secondary">
                    {spec}
                  </span>
                ))}
              </div>

              <Link
                href="/booking"
                className="inline-block bg-primary text-secondary px-8 py-3.5 rounded-full font-bold hover:bg-primary-dark transition-colors"
              >
                קביעת ייעוץ עם ד&quot;ר בירן
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-accent/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary mb-4 text-center">הסיפור שלנו</h2>
          <div className="separator" />

          <div className="mt-10 space-y-6 text-gray-600 leading-relaxed">
            <p>
              ביוטי קליניק הוקמה מתוך חזון ליצור קליניקה אסתטית ברמה עולמית בבאר שבע.
              ראינו שתושבי הדרום נאלצים לנסוע למרכז הארץ כדי לקבל טיפולים אסתטיים
              ברמה גבוהה, והחלטנו לשנות את זה.
            </p>
            <p>
              כיום, ביוטי קליניק מציעה את כל הטיפולים המתקדמים ביותר - בוטוקס, פילרים,
              PRP לשיער, פיסול פנים ומיצוק עור - הכל בהנחיית ד&quot;ר בירן ובצוות מקצועי
              ומסור.
            </p>
            <p>
              אנחנו מאמינים שכל אדם ראוי להרגיש בנוח בעור שלו, ואנחנו כאן כדי לעזור
              לכם להשיג את המראה הטוב ביותר שלכם - בצורה בטוחה, מקצועית, ובמחירים הוגנים.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary mb-4 text-center">הערכים שלנו</h2>
          <div className="separator" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent flex items-center justify-center">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="font-bold text-secondary text-lg mb-2">מקצועיות</h3>
              <p className="text-gray-600 text-sm">
                רק טיפולים מוכחים מדעית, בידי מומחים מוסמכים, עם חומרים מהאיכות הגבוהה ביותר.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent flex items-center justify-center">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="font-bold text-secondary text-lg mb-2">טבעיות</h3>
              <p className="text-gray-600 text-sm">
                הגישה שלנו מתמקדת בתוצאות טבעיות. המטרה - לשפר, לא לשנות. להיראות הגרסה הטובה ביותר של עצמכם.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent flex items-center justify-center">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="font-bold text-secondary text-lg mb-2">שקיפות</h3>
              <p className="text-gray-600 text-sm">
                מחירים ברורים, הסברים מלאים, ציפיות ריאליסטיות. אנחנו מאמינים ביחסי אמון עם המטופלים שלנו.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
