"use client";

import { useState } from "react";

const treatmentOptions = [
  { value: "botox", label: "בוטוקס", duration: "20 דק'", price: "החל מ-550 ש\"ח" },
  { value: "filler", label: "חומצה היאלורונית", duration: "30 דק'", price: "החל מ-1,500 ש\"ח" },
  { value: "prp", label: "PRP לשיער", duration: "45 דק'", price: "החל מ-1,800 ש\"ח" },
  { value: "facial", label: "פיסול פנים", duration: "45 דק'", price: "החל מ-3,000 ש\"ח" },
  { value: "skin", label: "מיצוק עור", duration: "40 דק'", price: "החל מ-2,200 ש\"ח" },
  { value: "consult", label: "ייעוץ ראשוני (חינם)", duration: "30 דק'", price: "חינם" },
];

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
];

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    treatment: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedTreatment = treatmentOptions.find(t => t.value === formData.treatment);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking submitted:", formData);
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
        <h3 className="text-xl font-bold text-secondary mb-2">התור נקבע בהצלחה!</h3>
        <div className="bg-white rounded-xl p-4 mt-4 inline-block text-right">
          <p className="text-gray-600"><strong>טיפול:</strong> {selectedTreatment?.label}</p>
          <p className="text-gray-600"><strong>תאריך:</strong> {formData.date}</p>
          <p className="text-gray-600"><strong>שעה:</strong> {formData.time}</p>
        </div>
        <p className="text-gray-600 mt-4">תקבלו אישור ב-SMS תוך דקות ספורות</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
              step >= s ? "bg-primary text-secondary" : "bg-gray-100 text-gray-400"
            }`}>
              {step > s ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              ) : s}
            </div>
            {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? "bg-primary" : "bg-gray-100"}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Treatment */}
      {step === 1 && (
        <div>
          <h3 className="text-lg font-bold text-secondary mb-4">בחרו טיפול</h3>
          <div className="space-y-3">
            {treatmentOptions.map((t) => (
              <label
                key={t.value}
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  formData.treatment === t.value
                    ? "border-primary bg-primary/5"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="treatment"
                    value={t.value}
                    checked={formData.treatment === t.value}
                    onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    formData.treatment === t.value ? "border-primary" : "border-gray-300"
                  }`}>
                    {formData.treatment === t.value && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                  </div>
                  <div>
                    <p className="font-medium text-secondary">{t.label}</p>
                    <p className="text-sm text-gray-400">{t.duration}</p>
                  </div>
                </div>
                <span className="text-primary font-bold text-sm">{t.price}</span>
              </label>
            ))}
          </div>
          <button
            type="button"
            onClick={() => formData.treatment && setStep(2)}
            disabled={!formData.treatment}
            className="w-full mt-6 bg-primary text-secondary py-3.5 rounded-xl font-bold hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            המשך
          </button>
        </div>
      )}

      {/* Step 2: Date & Time */}
      {step === 2 && (
        <div>
          <h3 className="text-lg font-bold text-secondary mb-4">בחרו תאריך ושעה</h3>

          <div className="mb-6">
            <label className="block text-sm font-medium text-secondary mb-1.5">תאריך</label>
            <input
              type="date"
              required
              value={formData.date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-secondary mb-1.5">שעה</label>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setFormData({ ...formData, time })}
                  className={`py-2.5 rounded-lg text-sm font-medium transition-all ${
                    formData.time === time
                      ? "bg-primary text-secondary"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 border border-gray-200 py-3.5 rounded-xl font-bold hover:bg-gray-50 transition-colors"
            >
              חזרה
            </button>
            <button
              type="button"
              onClick={() => formData.date && formData.time && setStep(3)}
              disabled={!formData.date || !formData.time}
              className="flex-1 bg-primary text-secondary py-3.5 rounded-xl font-bold hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              המשך
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Personal Details */}
      {step === 3 && (
        <div>
          <h3 className="text-lg font-bold text-secondary mb-4">פרטים אישיים</h3>

          {/* Summary */}
          <div className="bg-accent/50 rounded-xl p-4 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">טיפול:</span>
              <span className="font-medium">{selectedTreatment?.label}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-gray-500">מועד:</span>
              <span className="font-medium">{formData.date} בשעה {formData.time}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="booking-name" className="block text-sm font-medium text-secondary mb-1.5">שם מלא *</label>
              <input
                type="text"
                id="booking-name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="השם שלך"
              />
            </div>
            <div>
              <label htmlFor="booking-phone" className="block text-sm font-medium text-secondary mb-1.5">טלפון *</label>
              <input
                type="tel"
                id="booking-phone"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="050-XXX-XXXX"
                dir="ltr"
              />
            </div>
            <div>
              <label htmlFor="booking-email" className="block text-sm font-medium text-secondary mb-1.5">אימייל</label>
              <input
                type="email"
                id="booking-email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="email@example.com"
                dir="ltr"
              />
            </div>
            <div>
              <label htmlFor="booking-notes" className="block text-sm font-medium text-secondary mb-1.5">הערות</label>
              <textarea
                id="booking-notes"
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                placeholder="משהו שחשוב שנדע?"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex-1 border border-gray-200 py-3.5 rounded-xl font-bold hover:bg-gray-50 transition-colors"
            >
              חזרה
            </button>
            <button
              type="submit"
              className="flex-1 bg-primary text-secondary py-3.5 rounded-xl font-bold hover:bg-primary-dark transition-colors"
            >
              אישור וקביעת תור
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
