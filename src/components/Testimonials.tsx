const testimonials = [
  {
    name: "שרה כ.",
    treatment: "בוטוקס",
    text: "אחרי שנים של חיפושים, סוף סוף מצאתי קליניקה שבאמת מבינה מה אני צריכה. התוצאות מדהימות והצוות מדהים.",
    rating: 5,
  },
  {
    name: "אבי מ.",
    treatment: "PRP לשיער",
    text: "הגעתי בספקנות גדולה, אבל אחרי 4 טיפולי PRP השיער שלי התעבה משמעותית. ד\"ר בירן הסביר הכל בסבלנות.",
    rating: 5,
  },
  {
    name: "רותם ל.",
    treatment: "חומצה היאלורונית",
    text: "עיצוב שפתיים טבעי ומושלם. כל החברות שואלות מה עשיתי ולא מאמינות שזה פילרים כי זה נראה כל כך טבעי.",
    rating: 5,
  },
  {
    name: "דוד ש.",
    treatment: "טיפול התקרחות",
    text: "הייתי בכל מיני קליניקות במרכז, אבל ד\"ר בירן זה ברמה אחרת לגמרי. מקצועיות, יחס אישי, ותוצאות.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">מה הלקוחות אומרים</h2>
          <div className="separator" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-accent/30 rounded-2xl p-8 relative">
              {/* Quote mark */}
              <span className="absolute top-4 left-6 text-6xl text-primary/20 font-serif">&ldquo;</span>

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6 relative z-10">{testimonial.text}</p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">{testimonial.name[0]}</span>
                </div>
                <div>
                  <p className="font-semibold text-secondary">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.treatment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
