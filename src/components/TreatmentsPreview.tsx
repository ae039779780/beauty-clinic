import Link from "next/link";

const treatments = [
  {
    id: "botox",
    title: "בוטוקס",
    description: "הפחתת קמטים והעלמת סימני הזדקנות. תוצאות מיידיות, טיפול מהיר ובטוח.",
    price: "החל מ-550 ש\"ח",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    id: "filler",
    title: "חומצה היאלורונית",
    description: "מילוי קמטים, עיצוב שפתיים, פיסול קו לסת. תוצאות טבעיות ומרשימות.",
    price: "החל מ-1,500 ש\"ח",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    id: "prp",
    title: "PRP לשיער",
    description: "טיפול מתקדם בהתקרחות באמצעות פלזמה עשירה בטסיות דם. שיקום ועיבוי השיער.",
    price: "החל מ-1,800 ש\"ח",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: "facial",
    title: "פיסול פנים",
    description: "עיצוב ופיסול קווי הפנים ללוק טבעי ומרענן. אף, סנטר, לחיים.",
    price: "החל מ-3,000 ש\"ח",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "skin",
    title: "מיצוק עור",
    description: "טיפולי מיצוק והצערת העור. טכנולוגיות מתקדמות לתוצאות מרשימות.",
    price: "החל מ-2,200 ש\"ח",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    id: "consult",
    title: "ייעוץ ראשוני",
    description: "פגישת ייעוץ אישית עם ד\"ר בירן. בניית תוכנית טיפול מותאמת אישית.",
    price: "חינם",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

export default function TreatmentsPreview() {
  return (
    <section className="py-20 bg-white" id="treatments">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">הטיפולים שלנו</h2>
          <div className="separator" />
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            מגוון טיפולים אסתטיים ופרא-רפואיים מתקדמים, בהתאמה אישית מלאה
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment) => (
            <Link
              key={treatment.id}
              href={`/treatments#${treatment.id}`}
              className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {treatment.icon}
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{treatment.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{treatment.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-primary font-bold">{treatment.price}</span>
                <span className="text-primary group-hover:translate-x-[-4px] transition-transform duration-300">
                  &larr;
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/treatments"
            className="inline-block bg-secondary text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors duration-300"
          >
            צפו בכל הטיפולים
          </Link>
        </div>
      </div>
    </section>
  );
}
