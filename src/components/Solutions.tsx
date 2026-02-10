import { title } from "process"

export default function Solutions() {

    const solutions = [
        {
            title:"For enterprises",
            desc:"Secure collaboartion tools for enterprise, with premium AI and enterprise-grade security built in for all the ways work is changing.",
            img:"/images/Enterprise.png"
        },
        {
            title:"For small business",
            desc:"Tools for small business that help teams and indivulad with everyady tasks like scheduling appointments and email marketing.",
            img:"/images/SmallBusiness.png"
        },
        {
            title:"For new business",
            desc:"Essentials tools for new business and tartups, including businsess eamil domains, online file sharing and storage, and more",
            img:"/images/NewBusiness.png"
        },
    ]
    return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
          Solutions for businesses, <br />
          <span className="text-blue-600">साना देखि ठूला सबैका लागि</span>
        </h2>
        <p className="text-gray-600 mb-16">
          No matter the size, Google Workspace ले तपाईंको business <br /> को सबै needs पूरा गर्छ
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((item) => (
            <div key={item.title} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col">
              <div className="h-48 flex items-center justify-center mb-6">
                <img src={item.img} alt={item.title} className="max-h-full object-contain" />
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed flex-grow">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}