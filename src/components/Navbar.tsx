export default function Navbar() {
    return (
        <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
            <div className="flex items-center gap-2">
                <img src="/logo.png" alt ="Nest Nepal " className="h-8"/>
                <div className="border-l pl-2">
                    <p className="text-xs text-gray-500"> Google Cloud </p>
                    <p className="text-xs font-bold text-gray-700">Partner</p>

                </div>
            </div>
            <button className="flex items-center gap-2 border border-green-500 text-green-600 px-4 py-1.5 rounded text-sm font-medium hover:bg-green-50 transition">
                <span className="bg-green-500 rounded-full p-1 text-white text-[10px]">📞</span>
                Contact Sales 
            </button>
        </nav>
    )
}