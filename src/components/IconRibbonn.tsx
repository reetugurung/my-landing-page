export default function IconRibbonn() {
    const tools=[
        {name: "Gmail", icon: "/icons/gmail.png"},
        {name: "Google Drive", icon: "/icons/drive.png"},
        {name: "Google Meet", icon: "/icons/meet.png"},
        {name: "Google Calendar", icon: "/icons/calender.png"},
        {name: "Google Docs", icon: "/icons/docs.png"},
        {name: "Google Sheets", icon: "/icons/sheets.png"},
        {name: "Google Slides", icon: "/icons/slides.png"},
        {name: "Google Chat", icon: "/icons/chat.png"},


    ];

    return (
        <div className="bg-gray-50/50 py-10 border-y border-gray-100">
            <p className="text-center text-gray-900 font-semibold mb-8 text-lg">Google Workspace includes:</p>
                    <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-6 md:gap-10">
                        {tools.map((tool) => (
                            <div key={tool.name} className="flex flex-col items-center gap-2">
                                <img src={tool.icon} alt={tool.name} className="w-8 h-8 object-contain"/>
                                <span className="text-[10px] text-gray-500 font-medium">{tool.name}</span>
                                </div>
                        ))}
            </div>
            </div>
        
    )
}
