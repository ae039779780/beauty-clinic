import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "טיפולים אסתטיים | ביוטי קליניק באר שבע",
  description: "בוטוקס, חומצה היאלורונית, PRP לשיער, פיסול פנים, מיצוק עור - כל הטיפולים האסתטיים המתקדמים בבאר שבע. ד\"ר בירן, מומחה עור בעל שם עולמי.",
};

const treatments = [
  {
    id: "botox",
    title: "בוטוקס",
    subtitle: "הפחתת קמטים והעלמת סימני הזדקנות",
    description: "טיפול הבוטוקס הוא הטיפול האסתטי הפופולרי ביותר בעולם. באמצעות הזרקה מדויקת של בוטולינום טוקסין, אנו מרפים את שרירי הפנים הגורמים לקמטי הבעה, ומשיגים מראה חלק, רענן וצעיר.",
    benefits: [
      "טיפול מהיר של 15-20 דקות",
      "ללא זמן החלמה",
      "תוצאות נראות תוך 3-7 ימים",
      "מחזיק 4-6 חודשים",
      "בטוח ומאושר FDA",
    ],
    areas: ["מצח", "בין הגבות", "זוויות העיניים", "צוואר"],
    price: "החל מ-550 ש\"ח לאזור",
  },
  {
    id: "filler",
    title: "חומצה היאלורונית (פילרים)",
    subtitle: "מילוי, עיצוב ופיסול",
    description: "חומצה היאלורונית היא חומר טבעי הנמצא בגופנו. הזרקת פילרים מאפשרת לנו למלא קמטים, לעצב שפתיים, לפסל קו לסת, ולהחזיר נפח לאזורים שאיבדו מלאות עם הזמן.",
    benefits: [
      "תוצאות מיידיות",
      "מראה טבעי ואלגנטי",
      "מחזיק 8-18 חודשים",
      "הפיך - ניתן לפרק בכל עת",
      "מגוון רחב של מוצרים מובילים",
    ],
    areas: ["שפתיים", "קו לסת", "לחיים", "שקעי עיניים", "קמטים עמוקים"],
    price: "החל מ-1,500 ש\"ח למזרק",
  },
  {
    id: "prp",
    title: "PRP לטיפול בהתקרחות",
    subtitle: "שיקום ועיבוי שיער בטכנולוגיה מתקדמת",
    description: "טיפול PRP (פלזמה עשירה בטסיות דם) הוא הפתרון המתקדם ביותר לטיפול בהתקרחות ונשירת שיער. הטיפול מנצל את כוחות הריפוי הטבעיים של הגוף כדי לעורר צמיחת שיער חדש ולחזק שיער קיים.",
    benefits: [
      "טיפול טבעי - ללא כימיקלים",
      "מעודד צמיחת שיער חדש",
      "מחזק ומעבה שיער קיים",
      "ללא זמן החלמה",
      "תוצאות מוכחות מחקרית",
    ],
    areas: ["קודקוד", "מפרצי מצח", "דלילות כללית"],
    price: "החל מ-1,800 ש\"ח לטיפול | סדרה של 4: 6,000 ש\"ח",
  },
  {
    id: "facial",
    title: "פיסול פנים",
    subtitle: "עיצוב קווי פנים מושלמים",
    description: "פיסול פנים באמצעות חומצה היאלורונית מאפשר לנו ליצור הרמוניה וסימטריה בקווי הפנים. עיצוב אף ללא ניתוח, חידוד קו הסנטר, הבלטת עצמות הלחיים - הכל בגישה לא פולשנית.",
    benefits: [
      "חלופה לא כירורגית לפלסטיקה",
      "תוצאות מיידיות",
      "ללא זמן החלמה משמעותי",
      "הפיך ובטוח",
      "התאמה אישית מלאה",
    ],
    areas: ["אף", "סנטר", "לחיים", "קו לסת", "רקות"],
    price: "החל מ-3,000 ש\"ח",
  },
  {
    id: "skin",
    title: "מיצוק והצערת עור",
    subtitle: "עור מוצק, חלק וזוהר",
    description: "טיפולי מיצוק מתקדמים המשלבים טכנולוגיות חדשניות לעידוד ייצור קולגן טבעי. העור הופך מוצק יותר, חלק יותר, עם מראה צעיר ובריא.",
    benefits: [
      "עידוד ייצור קולגן",
      "שיפור מרקם העור",
      "הפחתת קמטים דקים",
      "מראה זוהר ורענן",
      "ללא זמן החלמה",
    ],
    areas: ["פנים", "צוואר", "דקולטה", "ידיים"],
    price: "החל מ-2,200 ש\"ח",
  },
];

export default function TreatmentsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">הטיפולים שלנו</h1>
          <div className="separator" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mt-4">
            מגוון טיפולים אסתטיים ופרא-רפואיים מתקדמים, בהתאמה אישית מלאה, בהנחיית ד&quot;ר בירן
          </p>
        </div>
      </section>

      {/* Treatments */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {treatments.map((treatment, index) => (
            <div
              key={treatment.id}
              id={treatment.id}
              className={`py-16 ${index !== treatments.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div>
                  <h2 className="text-3xl font-bold text-secondary mb-2">{treatment.title}</h2>
                  <p className="text-primary font-medium mb-4">{treatment.subtitle}</p>
                  <p className="text-gray-600 leading-relaxed mb-6">{treatment.description}</p>

                  <h3 className="font-bold text-secondary mb-3">יתרונות הטיפול:</h3>
                  <ul className="space-y-2 mb-6">
                    {treatment.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600">
                        <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-accent/50 rounded-2xl p-8">
                  <h3 className="font-bold text-secondary mb-3">אזורי טיפול:</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {treatment.areas.map((area, i) => (
                      <span key={i} className="bg-white px-4 py-1.5 rounded-full text-sm text-gray-700 border border-gray-200">
                        {area}
                      </span>
                    ))}
                  </div>

                  <div className="bg-white rounded-xl p-6 mb-6">
                    <p className="text-sm text-gray-500 mb-1">מחיר</p>
                    <p className="text-2xl font-bold text-primary">{treatment.price}</p>
                  </div>

                  <Link
                    href="/booking"
                    className="block w-full bg-primary text-secondary text-center px-6 py-3.5 rounded-full font-bold hover:bg-primary-dark transition-colors"
                  >
                    קביעת תור לטיפול
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">לא בטוחים מה מתאים לכם?</h2>
          <p className="text-gray-300 mb-8">קבעו פגישת ייעוץ חינמית עם ד&quot;ר בירן ונבנה יחד תוכנית טיפול אישית</p>
          <Link
            href="/booking"
            className="inline-block bg-primary text-secondary px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-colors"
          >
            ייעוץ חינם
          </Link>
        </div>
      </section>
    </>
  );
}
