import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative bg-secondary min-h-[90vh] flex items-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 25% 25%, #c9a96e 1px, transparent 1px), radial-gradient(circle at 75% 75%, #c9a96e 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <div className="inline-block bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-primary text-sm font-medium">הקליניקה המובילה בדרום</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              היופי שלך.
              <br />
              <span className="gold-gradient">המומחיות שלנו.</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
              ד&quot;ר בירן, רופא עור בעל שם עולמי, מציע פתרונות פרא-רפואיים
              מתקדמים בבאר שבע. בוטוקס, חומצה היאלורונית, ו-PRP לטיפול
              בהתקרחות - הכל תחת קורת גג אחת.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/booking"
                className="bg-primary text-secondary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                קביעת תור חינם
              </Link>
              <Link
                href="/treatments"
                className="border-2 border-primary text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary hover:text-secondary transition-all duration-300"
              >
                הטיפולים שלנו
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-700">
              <div>
                <p className="text-3xl font-bold text-primary">40+</p>
                <p className="text-sm text-gray-400">שנות ניסיון</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">אלפי</p>
                <p className="text-sm text-gray-400">לקוחות מרוצים</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">98%</p>
                <p className="text-sm text-gray-400">שביעות רצון</p>
              </div>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="hidden lg:block relative">
            <div className="w-full aspect-[3/4] rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                  <svg className="w-16 h-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <p className="text-primary/60 text-sm">תמונת הקליניקה</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
