import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "קביעת תור | ביוטי קליניק באר שבע",
  description: "קבעו תור אונליין לטיפול אסתטי בביוטי קליניק באר שבע. בוטוקס, חומצה היאלורונית, PRP לשיער. ייעוץ ראשוני חינם עם ד\"ר בירן.",
};

export default function BookingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">קביעת תור</h1>
          <div className="separator" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mt-4">
            בחרו טיפול, תאריך ושעה - ואנחנו נאשר תוך דקות
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <BookingForm />
            </div>

            {/* Side Info */}
            <div className="space-y-6">
              {/* Free consultation */}
              <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6">
                <h3 className="font-bold text-secondary mb-2">ייעוץ ראשוני חינם!</h3>
                <p className="text-sm text-gray-600">
                  לא בטוחים מה מתאים לכם? קבעו פגישת ייעוץ עם ד&quot;ר בירן ללא עלות. נבנה יחד תוכנית טיפול אישית.
                </p>
              </div>

              {/* What to expect */}
              <div className="bg-accent/30 rounded-2xl p-6">
                <h3 className="font-bold text-secondary mb-4">מה צפוי?</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">1.</span>
                    <span>בחרו טיפול ומועד נוח</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">2.</span>
                    <span>נאשר את התור ב-SMS/WhatsApp</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">3.</span>
                    <span>הגיעו לקליניקה, נתחיל בשיחת ייעוץ</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">4.</span>
                    <span>הטיפול עצמו (15-60 דק&apos;)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">5.</span>
                    <span>הוראות לאחר הטיפול + פולו-אפ</span>
                  </li>
                </ul>
              </div>

              {/* Quick contact */}
              <div className="bg-accent/30 rounded-2xl p-6">
                <h3 className="font-bold text-secondary mb-3">מעדיפים טלפון?</h3>
                <a
                  href="tel:08XXXXXXX"
                  className="flex items-center gap-2 text-primary font-bold hover:underline"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span dir="ltr">08-XXX-XXXX</span>
                </a>
                <p className="text-sm text-gray-500 mt-2">א&apos;-ה&apos; 09:00-19:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
