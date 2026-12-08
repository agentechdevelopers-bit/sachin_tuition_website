import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-brand-navy text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <span className="bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-brand-yellow font-bold text-xs uppercase tracking-wider mb-6 inline-block">✨ Learn with clarity. Grow with confidence.</span>
            <h1 className="font-heading font-extrabold text-4xl md:text-6xl leading-tight mb-6">Best Tuition in <span className="text-brand-yellow">Gajularamaram</span> for Your Success</h1>
            <p className="text-lg text-gray-300 mb-8 max-w-lg">We steer the path to success. Build strong concepts, ask questions without hesitation, and prepare with purpose at {siteConfig.name}.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-brand-yellow text-brand-navy px-8 py-3.5 rounded-xl font-bold hover:-translate-y-1 transition-transform">Enquire Now</Link>
              <a href={`tel:${siteConfig.phone}`} className="border border-white/30 px-8 py-3.5 rounded-xl font-bold hover:bg-white/10 transition-colors">Call {siteConfig.phone}</a>
            </div>
          </div>
          <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-2xl relative">
            <h3 className="font-heading font-bold text-2xl mb-6">One place for every stage of learning.</h3>
            <div className="grid grid-cols-2 gap-4">
              {[{title: "V-XII", sub: "School Level"}, {title: "6 Streams", sub: "Intermediate"}, {title: "BSc/BCom", sub: "Degree Level"}, {title: "Maths", sub: "Engineering"}].map((item, i) => (
                <div key={i} className="bg-brand-paper p-4 rounded-xl">
                  <div className="font-bold text-brand-blue text-xl">{item.title}</div>
                  <div className="text-xs text-gray-500 font-bold uppercase mt-1">{item.sub}</div>
                </div>
              ))}
            </div>
            <p className="mt-6 bg-yellow-50 text-yellow-800 text-sm p-4 rounded-xl font-medium">✨ Learn step by step with concept explanations, regular practice, and doubt clarification.</p>
          </div>
        </div>
      </section>

      {/* Features Snapshot */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-red font-bold text-sm uppercase tracking-widest">Why Choose Us</span>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-brand-navy mt-3 mb-4">Support that goes beyond the textbook</h2>
          <p className="text-gray-500">A clear learning process helps students understand concepts, practise consistently, and identify areas that need more attention.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Individual Attention", desc: "Personal attention for every student, with a focus on their learning needs and progress." },
            { title: "Detailed Concept Discussion", desc: "Each concept is discussed in detail to help students build understanding instead of memorizing." },
            { title: "Topic-wise Tests", desc: "Tests help students practise each topic and understand where they need more preparation." },
          ].map((feat, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-brand-red font-heading font-extrabold text-3xl opacity-50 mb-4">0{i+1}</div>
              <h3 className="font-bold text-xl text-brand-navy mb-2">{feat.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
