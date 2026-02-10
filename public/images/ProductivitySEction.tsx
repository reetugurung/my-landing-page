

export default function ProductivitySection() {
    const features =[
        {title:"Your files, all in one place", desc:"Edit and organixe Google Docs, Slides, Sheets, Microsoft Offiice files , and PDFs in real-time. Plus, access over 100 other files types!"},
        {title:"Annotate PDFs", desc: ""},
        {title:"AI-powered search", desc: ""},
        {title:"Activity view", desc:""}
    ];

    return(
        <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square flex items-center justify-center">
                <div className="absolute inspec-0 border-[1px] border-dashed border-gray-300 rounded-full scale-110"></div>
                <img src="/images/drive-circle.png" alt="Google Drive Ecosystem" className="w-3/4 relative z-10"/>
            </div>

            <div className="space-y-8 ">
                <h2 className="text-3xl font-bold text-gray-900">
                    Brands using Google Workspace to succeed online, <span className="text-blue-600">कसरी?</span>
                </h2>
          

            <div className="space-y-6">
                {features.map((f,i)=> (
                    <div key ={i} className="pl-6 border-l-2 border-blue-600">
                        <h4 className="font-semibold text-lg text-gray-900">{f.title}</h4>
                        {f.desc && <p className="text-gray-600 text-sm mt-2">{f.desc}</p>}
                    </div>
                ))}
                  </div>
            </div>
        </section>
    )
}