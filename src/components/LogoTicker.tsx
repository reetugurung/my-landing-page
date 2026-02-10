import Image from "next/image";
    const logos = [
        { name: "Health Ministry", src: "/logos/health.png"},
        {name: "CAN", src:"/logos/can.png"},
        { name: "Sita Air", src:"/logos/sita.png"},

        { name: "IMS Group", src:"/logos/ims.png"},
        {name:"DHI", src:"/logos/dhi.png"},
        {name:"Keystone", src:"/logos/keystone.png"}
    ];
    export default function LogoTicker() {
    return(
        <div className="py-10 bg-white bordre-b">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition">
                    {logos.map((logo) =>(
                        <img key={logo.name} src={logo.src} alt={logo.name} className="h-8 md:h-12 object-contain"/>

                    ))}
                </div>
            </div>
        </div>
    )
}