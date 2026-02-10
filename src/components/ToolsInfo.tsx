import { title } from "process";

export default function ToolsInfo() {
    const info =[
        {title: "Premium AI built-in", desc:"Do your best work faster with the Gemini app, NotebookLM, and Gemini in Gmail, Docs, Sheets, and more"

        },
        {title: "Tools born in the Cloud", desc:"Collaborate in real time, from any device, across tools that area always up-to-date"

        },
        {title: "Enterprise-grade security", desc:"Protect your emails, files and meetings with AI-powere secuiruty and compliance controls"

        },

        
    ]

    return(
        <section className="max-w-7xl mx-auto px-6 py-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-blue-900 mb-16">
                सबै Tools एउटै Platform मा <br />
        <span className="text-blue-600">Google Workspace</span>

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                {info.map((item) => (
                    <div key={item.title}>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                ))}
            </div>

            <button className="mt-12 border border-gray-400 px-8 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50 transition">
                Get a quotation ↗
            </button>
        </section>
    )
}