import { siteConfig } from "@/config/site";
import Link from "next/link";

export default function Courses() {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="font-heading font-extrabold text-4xl text-brand-navy mb-4">Courses & Batch Timings</h1>
        <p className="text-gray-500">Explore the academic levels covered at Sachin Tuition, the best tuition in Gajularamaram.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {[
          { title: "School Level", desc: "Academic support for students from 5th to 12th standard.", tags: ["ICSE", "CBSE", "SSC", "5th–12th"] },
          { title: "Intermediate", desc: "Tuition support for the listed intermediate groups.", tags: ["MPC", "BiPC", "MEC", "CEC", "HEC", "ACE"] },
          { title: "Degree Level", desc: "Learning support for undergraduate students.", tags: ["BSc", "BCom"] },
          { title: "Engineering Level", desc: "Mathematics tuition for engineering-level study.", tags: ["Only Mathematics"] }
        ].map((course, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h3 className="font-heading font-bold text-xl text-brand-navy mb-3">{course.title}</h3>
            <p className="text-gray-500 text-sm mb-4">{course.desc}</p>
            <div className="flex flex-wrap gap-2">
              {course.tags.map(tag => (
                <span key={tag} className="bg-brand-paper text-brand-blue text-xs font-bold px-3 py-1.5 rounded-md">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-brand-navy rounded-3xl p-8 md:p-12 text-white">
        <h2 className="font-heading font-bold text-3xl mb-8 text-center">Current Batch Timings</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.timings.map((t, i) => (
            <div key={i} className="bg-white/10 border border-white/20 p-6 rounded-2xl text-center">
              <h3 className="font-bold text-brand-yellow text-lg mb-2">{t.batch}</h3>
              <p className="text-xl font-extrabold">{t.time}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/contact" className="bg-brand-yellow text-brand-navy px-8 py-3.5 rounded-xl font-bold inline-block">Enquire for Admissions</Link>
        </div>
      </div>
    </div>
  );
}
