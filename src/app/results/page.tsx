import { siteConfig } from "@/config/site";
import { Star } from "lucide-react";

export default function Results() {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="font-heading font-extrabold text-4xl text-brand-navy mb-4">Student Achievements & Reviews</h1>
        <p className="text-gray-500">Proven results and happy parents from Gajularamaram and Secunderabad.</p>
      </div>

      {/* Results Banner */}
      <div className="bg-brand-navy rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between text-white mb-20 shadow-xl">
        <h2 className="font-heading font-bold text-3xl mb-4 md:mb-0">Results-focused learning</h2>
        <div className="flex gap-4">
          <div className="bg-white/10 px-6 py-3 rounded-xl border border-white/20 text-center">
            <span className="block text-2xl font-extrabold text-brand-yellow">100%</span>
            <span className="text-sm text-gray-300">SSC Results*</span>
          </div>
          <div className="bg-white/10 px-6 py-3 rounded-xl border border-white/20 text-center">
            <span className="block text-2xl font-extrabold text-brand-yellow">100%</span>
            <span className="text-sm text-gray-300">Inter Results*</span>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div>
        <h2 className="font-heading font-bold text-3xl text-brand-navy mb-8 text-center">What Parents Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex gap-1 text-brand-yellow mb-4">
                {[...Array(review.rating)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6">"{review.text}"</p>
              <p className="font-bold text-brand-navy">- {review.parent}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-8">*100% SSC and Intermediate results are claims displayed in the institute brochure.</p>
      </div>
    </div>
  );
}
