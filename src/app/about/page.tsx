import { siteConfig } from "@/config/site";
import Image from "next/image";

export default function About() {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="font-heading font-extrabold text-4xl text-brand-navy mb-4">About Sachin Tuition</h1>
        <p className="text-gray-500">Helping students in Gajularamaram move forward with confidence and academic excellence.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="font-heading font-bold text-3xl text-brand-navy mb-6">Our Approach</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">Sachin Tuition provides academic tuition across school, intermediate, degree, and engineering mathematics levels. The learning approach highlighted by the institute focuses on individual attention, detailed concept discussion, tests, and doubt clarification.</p>
          <ul className="space-y-3 mt-6">
            {["School: 5th to 12th standard (ICSE, CBSE, SSC)", "Intermediate: MPC, BiPC, MEC, CEC, HEC, ACE", "Degree: BSc and BCom", "Engineering: Mathematics only"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                <span className="bg-green-100 text-brand-green h-6 w-6 rounded-full flex items-center justify-center text-sm font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-lg h-80 relative">
           {/* Replace with actual image later */}
          <Image src="/brochure.jpg" alt="Sachin Tuition Brochure" fill className="object-cover" loading="lazy" />
        </div>
      </div>

      <div>
        <h2 className="font-heading font-bold text-3xl text-brand-navy mb-8 text-center">Meet Our Faculty</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.faculty.map((fac, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center">
              <div className="w-24 h-24 bg-brand-blue text-white rounded-full mx-auto flex items-center justify-center text-3xl font-bold mb-4">
                {fac.name.charAt(0)}
              </div>
              <h3 className="font-bold text-xl text-brand-navy">{fac.name}</h3>
              <p className="text-brand-red font-bold text-sm mb-2">{fac.role}</p>
              <p className="text-gray-500 text-xs font-bold uppercase mb-4">{fac.qualification} | {fac.experience}</p>
              <p className="text-gray-600 text-sm">{fac.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
