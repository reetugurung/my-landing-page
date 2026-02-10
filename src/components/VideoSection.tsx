export default function VideoSection() {
    return (
        <section className="bg-gray-50 py-16 px-4 flex-col items-center">
            <div className="flex flex-col md:flex-row gap-4 mb-12">
                <button className="bg-[#bc334c] text-white px-8 py-3 rounded-full font-medium hover:bg-[#a02b40] transition shadow-md">
                    15 min Free Demo
                </button>
                <button className="border border-gray-400 bg-white text-gray-800 px-8npy-3 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-gray-100 transition"> Get a quotation <span className="text-lg">↗</span></button>
            </div>

            <div className="w-full max-w-5xl aspect-video bg-gray-200 rounded-2xl flex items-center justify-center relative overflow-hidden group cursor-pointer shadow-lg border border-gray-300">
                <div className="bg-gray-400/50 w-24 h-24 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="w-12 h-12 text-gray-600 fill-current ml-1">
                    <path d="M8 5v14l11-7z"/></svg></div>
            </div>

            <div className="mt-12 text-center">
                <p className="text-gray-800 font-medium text-lg">
                    get A Free 15 Min Demo  . See if it fits your business
                </p>

                <p className="mt-16 text-gray-700 font-semibold text-xl"> Trusted by 1,000+ Nepali business on their
                    
                </p>
            </div>
        </section>
    )
}