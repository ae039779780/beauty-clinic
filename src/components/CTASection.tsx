import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-20 bg-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 50% 50%, #c9a96e 1px, transparent 1px)",
          backgroundSize: "30px 30px"
        }} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          מוכנים להתחיל את המסע שלכם?
        </h2>
        <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
          קבעו פגישת ייעוץ חינמית עם ד&quot;ר בירן וגלו איזה טיפולים מתאימים לכם.
          התוצאות יפתיעו אתכם.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/booking"
            className="bg-primary text-secondary px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg"
          >
            קביעת תור עכשיו
          </Link>
          <a
            href="tel:08XXXXXXX"
            className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-secondary transition-all duration-300"
          >
            התקשרו אלינו
          </a>
        </div>
      </div>
    </section>
  );
}
