export default function Hero () {
    return (
        <section className="flex flex-col items-center text-center px-4 py-12 bg-gray-50/50">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">
                Google Workspace
            </h1>

            <div className="flex gap-3 mb-8">
                <div className="w-8 h-8 bg-white shadow-sm rounded-md p-1">
                    <img src="/icons/gmail.png" alt="Gmail" className="w-full h-full object-contain"/>
                </div>
                <div className="w-8 h-8 bg-white shadow ">
                    <img src="/icons/drive.png" alt="Google Drive" className="w-full h-full object-contain"/>
                </div>
                <div className="w-8 h-8 bg-white shadow ">
                    <img src="/icons/meet.png" alt="Google Meet" className="w-full h-full object-contain"/>
                </div>
                <div className="w-8 h-8 bg-white shadow ">
                    <img src="/icons/calender.png" alt="Google Calendar" className="w-full h-full object-contain"/>
                </div>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 max-w-3xl leading-tight">
                किन केही <span className="text-blue-600">Business efficiently</span> चल्छन्, र केही <br/>
                </h2>
                <p className="text-gray-600 mt-4 max-w-2xl">
                    Reason luck, ads वा team size होइन. Reason हो right partner with right tools.
      </p>
      <div className="mt-10 flex flex-col gap-1 w-full max-w-xs">
        <div className="bg-[#bc334c] text-white p-4 rounded-t-xl flex justfy-between items-center relative">
            <div className="text-left border-r border-dashed border-white/40 pr-4">
            <p className="text-[10px] uppercase">After</p>
            <p className="font-bold">Discount</p></div>
            <div className="text-3xl font-bold">Rs. 499

            </div>
        </div>
      </div>
              <div className="mt-10 flex-col md:flex-row gap-4">
                <button className="bg-[#bc334c] text-white px-8 py-3 rounded-full font-medium">
                    15 min  Free Demo</button>
                    <button className="border border-gray-400 px-8 py-3 rounded-full font-medium flex items-center gap-2">
                        Get a quotation</button>
                    </div>  
        </section>
    )
}