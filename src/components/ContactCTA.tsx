export default function ContactCTA() {
  return (
    <section className="bg-blue-900 py-16 px-6 text-center text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Ready to transform your business <br /> 
          with <span className="text-blue-400">Google Workspace?</span>
        </h2>
        <p className="text-blue-100 mb-10 text-lg">
          Join thousands of Nepali businesses already working smarter. 
          हामी तपाईंलाई setup मा पूर्ण सहयोग गर्छौं।
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button className="bg-[#bc334c] hover:bg-[#a02b40] text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl transition-all hover:scale-105">
            Contact Sales Now
          </button>
          <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg transition-all">
            Get a Free Quotation
          </button>
        </div>
      </div>
    </section>
  );
}