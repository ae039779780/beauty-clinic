"use client";

import { useState } from "react";

const treatments = [
  "בוטוקס",
  "חומצה היאלורונית",
  "PRP לשיער",
  "פיסול פנים",
  "מיצוק עור",
  "ייעוץ ראשוני (חינם)",
  "אחר",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    treatment: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend/CRM
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-secondary mb-2">תודה! קיבלנו את הפנייה שלך</h3>
        <p className="text-gray-600">ניצור איתך קשר תוך שעה בשעות הפעילות</p>
        <button
          onClick={() => { setSubmitted(false); setFormData({ name: "", phone: "", email: "", treatment: "", message: "" }); }}
          className="mt-6 text-primary font-medium hover:underline"
        >
          שליחת פנייה נוספת
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-secondary mb-1.5">שם מלא *</label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          placeholder="השם שלך"
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-secondary mb-1.5">טלפון *</label>
        <input
          type="tel"
          id="phone"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          placeholder="050-XXX-XXXX"
          dir="ltr"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-secondary mb-1.5">אימייל</label>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          placeholder="email@example.com"
          dir="ltr"
        />
      </div>

      {/* Treatment */}
      <div>
        <label htmlFor="treatment" className="block text-sm font-medium text-secondary mb-1.5">טיפול מבוקש *</label>
        <select
          id="treatment"
          required
          value={formData.treatment}
          onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
        >
          <option value="">בחרו טיפול</option>
          {treatments.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-secondary mb-1.5">הודעה</label>
        <textarea
          id="message"
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
          placeholder="ספרו לנו עוד..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-primary text-secondary py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors duration-300 shadow-md"
      >
        שליחת פנייה
      </button>

      <p className="text-xs text-gray-400 text-center">
        * ניצור איתכם קשר תוך שעה בשעות הפעילות. הפרטים שלכם מאובטחים.
      </p>
    </form>
  );
}
