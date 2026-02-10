export default function AnnouncementBar() {
    return(
        <div className="w-full pr-2 bg-white border-b flex flex-col items-center">
            <p className="text-red-600 italic font-medium text-sm">Valentine's offer</p>
            <div className="flex gap-4 mt-1">
                {["Days", "Hrs","Min", "Sec"].map((label, i) =>(
                    <div key={label} className="text-center">
                        <span className="text-2xl font-bold text-blue-900 block leading-none">{["03", "14", "40", "35"][i]}</span>
                        <span className="text-[10px] text-gray-500 uppercase">{label}</span>
                        </div>
                ))}
            </div>
        </div>

    )
}