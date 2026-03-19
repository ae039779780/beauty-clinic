import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-secondary text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-secondary font-bold text-lg">B</span>
              </div>
              <h3 className="text-xl font-bold text-primary">ביוטי קליניק</h3>
            </div>
            <p className="text-sm leading-relaxed">
              קליניקת יופי ואסתטיקה רפואית מתקדמת בבאר שבע. פתרונות פרא-רפואיים
              בהנהגת ד&quot;ר בירן, רופא עור בעל שם עולמי.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">ניווט מהיר</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">ראשי</Link></li>
              <li><Link href="/treatments" className="hover:text-primary transition-colors">טיפולים</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">אודות</Link></li>
              <li><Link href="/booking" className="hover:text-primary transition-colors">קביעת תור</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">צור קשר</Link></li>
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-white font-semibold mb-4">הטיפולים שלנו</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/treatments#botox" className="hover:text-primary transition-colors">בוטוקס</Link></li>
              <li><Link href="/treatments#filler" className="hover:text-primary transition-colors">חומצה היאלורונית</Link></li>
              <li><Link href="/treatments#prp" className="hover:text-primary transition-colors">PRP לשיער</Link></li>
              <li><Link href="/treatments#facial" className="hover:text-primary transition-colors">פיסול פנים</Link></li>
              <li><Link href="/treatments#skin" className="hover:text-primary transition-colors">מיצוק עור</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">יצירת קשר</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>באר שבע, ישראל</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span dir="ltr">08-XXX-XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>א&apos;-ה&apos; 09:00-19:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ביוטי קליניק באר שבע. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
}
