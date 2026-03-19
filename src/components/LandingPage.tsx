"use client";

import { useState } from "react";

interface LandingPageProps {
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  faq: { q: string; a: string }[];
  price: string;
  bgColor?: string;
}

export default function LandingPage({ title, subtitle, description, benefits, faq, price }: LandingPageProps) {
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Landing page lead:", formData);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero with form */}
      <section className="bg-secondary min-h-[80vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 30% 30%, #c9a96e 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-4">
                <span className="text-primary text-sm font-medium">ביוטי קליניק באר שבע | ד&quot;ר בירן</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
                {title}
              </h1>
              <p className="text-xl text-primary font-medium mb-4">{subtitle}</p>
              <p className="text-gray-300 leading-relaxed mb-8">{description}</p>

              <ul className="space-y-3 mb-8">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-200">
                    <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-6 text-gray-400 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-primary">40+</span> שנות ניסיון
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-primary">אלפי</span> לקוחות
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-primary">98%</span> שביעות רצון
                </div>
              </div>
            </div>

            {/* Lead Form */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-secondary mb-2">תודה!</h3>
                  <p className="text-gray-600">ניצור איתך קשר תוך דקות</p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-secondary mb-2 text-center">קבלו ייעוץ חינם</h2>
                  <p className="text-gray-500 text-center text-sm mb-6">השאירו פרטים ונחזור אליכם תוך שעה</p>

                  <div className="bg-primary/10 rounded-xl p-4 mb-6 text-center">
                    <p className="text-sm text-gray-600">מחיר מיוחד להשקה</p>
                    <p className="text-3xl font-bold text-primary">{price}</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                      type="text"
                      required
                      placeholder="שם מלא"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="טלפון"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                      dir="ltr"
                    />
                    <button
                      type="submit"
                      className="w-full bg-primary text-secondary py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg"
                    >
                      רוצה ייעוץ חינם!
                    </button>
                  </form>

                  <p className="text-xs text-gray-400 text-center mt-3">100% דיסקרטי. ללא התחייבות.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-accent/30">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-secondary mb-8 text-center">שאלות נפוצות</h2>
          <div className="space-y-3">
            {faq.map((item, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-right"
                >
                  <span className="font-medium text-secondary">{item.q}</span>
                  <svg className={`w-5 h-5 text-primary transition-transform ${openFaq === i ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
