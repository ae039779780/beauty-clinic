export default function WhyUs() {
  const reasons = [
    {
      title: "ד\"ר בירן - מומחיות עולמית",
      description: "רופא עור בעל שם עולמי עם ניסיון של למעלה מ-40 שנה ברפואה אסתטית מתקדמת.",
      icon: "🏆",
    },
    {
      title: "טכנולוגיה מתקדמת",
      description: "ציוד ומכשור חדישים ביותר, לתוצאות מדויקות ובטוחות.",
      icon: "⚡",
    },
    {
      title: "התאמה אישית",
      description: "כל טיפול מותאם אישית לצרכים הייחודיים שלך. אין טיפול אחד שמתאים לכולם.",
      icon: "🎯",
    },
    {
      title: "תוצאות טבעיות",
      description: "הגישה שלנו מתמקדת בתוצאות טבעיות ואלגנטיות - אף אחד לא ידע.",
      icon: "✨",
    },
    {
      title: "ייעוץ חינם",
      description: "פגישת ייעוץ ראשונית ללא עלות. בואו להכיר אותנו לפני שמחליטים.",
      icon: "💬",
    },
    {
      title: "מיקום נוח בבאר שבע",
      description: "נגישות מצוינת, חניה זמינה, ואווירה נעימה ומזמינה.",
      icon: "📍",
    },
  ];

  return (
    <section className="py-20 bg-accent/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">למה ביוטי קליניק?</h2>
          <div className="separator" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-4xl mb-4 block">{reason.icon}</span>
              <h3 className="text-lg font-bold text-secondary mb-2">{reason.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
