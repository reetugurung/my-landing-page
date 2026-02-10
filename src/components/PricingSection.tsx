export default function PricingSection() {
    return(
        <section className="max-w-7xl mx-auto px-6 py-20">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    के <span className="text-blue-600">को लागि best fit हो?</span>

                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Tailored Plans तपाईंको Online Presence को हरेक पक्षलाई Elevate र Empower गर्न

                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t pt-12">
                <div className="lg:col-span-3 flex-col items-center lg:items-start text-center lg:text-left">
                    <h3 className="text-2xl font-bold tect-gray-800 ">Starter</h3>
                    <div className="my-4">
                        <span className="text-sm font-bold align-top">Rs.</span>
                        <span className="text-5xl font-black">499</span>
                        <span className="text-gray-400 line-through ml-2">560</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-6 ">per user / month, <br/>1 year commitment </p>
                    <button className="w-full py-3 border border-pink-200 text-pink-600 rounded-xl font-semibold hover:bg-pink-50 flex items-center justify-center gap-2">
                        <span >📞</span> Conatct Sales
                    </button>
                </div>

                <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h4 className="font-bold text-gray-800 mb-4"> Storage</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li className="flex gap-2"><span>☁️</span> 30GB pooled Storage per user</li>

                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-800 mb-4"> Communicate</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li className="flex gap-2"><span>✉️</span> Secured and Personalized Gmail</li>
                            <li className="flex gap-2"><span>📅</span> Always in Track with schedule</li>
                            <li className="flex gap-2"><span>📹</span> HD Video calls (100 users)</li>
                            <li className="flex gap-2"><span>👩🏻‍💻</span> Gossips Secertly in your Group</li>
                            
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-800 mb-4">Collaborate</h4>
                        <ul className="space-y-4 text-sm text-gray-600">
                            <li className="flex gap-2"><span>📄</span> Documents with Google Docs</li>
                            <li className="flex gap-2"><span>📊</span> Data Insights with google Sheets</li>
                            <li className="flex gap-2"><span>📈</span>  with google Sheets</li>
                            
                            
                            
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}