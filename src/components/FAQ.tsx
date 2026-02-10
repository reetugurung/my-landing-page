"use client"
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
    const[openIndex, setOpenIndex] = useState<number | null>(null);
    const questions =[
        "Is Google Workspace compatible with my current email client?",
    "Can I transfer my current Google Workspace account to Nest Nepal?",
    "Are there any fees for transferring a domain to Nest Nepal?",
    "Are there any hidden charges for Nest Nepal Customers?",
    "What all does Gsuite productivity suite include?"
    ];

    return (
        <section className="max-w-4xl mx-auto py-20 px-6">
            <h2 className="text-4xl font-bold text-center mb-12">
                Frequently Asked Questions <span className="text-blue-600">(FAQs)</span>

            </h2>

            <div className="divide-y border-t border-b">
                {questions.map((q, i) => (
                    <div key={i} className="py-6">
                        <button className="w-full flex justify-between items-center text-left text-lg font-medium text-gray-800"
                        onClick={() => setOpenIndex(openIndex === i ? null :i)}>

                            {q}
                            <ChevronDown className={`transition-transform ${openIndex === i ? "rotate-180" : ""}`}/>
                        </button>
                        {openIndex === i && (
                            <div className="mt-4 text-gray-600 text-sm">
                                Answer
                            </div>
                        )}
                        </div>
                ))}
                        
            </div>
        </section>
    )
}