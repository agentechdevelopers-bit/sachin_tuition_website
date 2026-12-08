"use client";
import { useState } from "react";
import { siteConfig } from "@/config/site";

export default function EnquiryForm() {
  const [formData, setFormData] = useState({ name: "", phone: "", level: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Sachin Tuition, I would like to enquire about admissions.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Level:* ${formData.level}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/${siteConfig.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100">
      <h3 className="font-heading font-bold text-2xl text-brand-navy mb-6">Request Course Information</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Student Name *</label>
          <input required type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none" onChange={(e) => setFormData({...formData, name: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number *</label>
          <input required type="tel" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Academic Level *</label>
          <select required className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none" onChange={(e) => setFormData({...formData, level: e.target.value})}>
            <option value="">Select Level</option>
            <option value="School (5th-12th)">School (5th-12th)</option>
            <option value="Intermediate">Intermediate (MPC, BiPC, etc.)</option>
            <option value="Degree">Degree (BSc, BCom)</option>
            <option value="Engineering">Engineering (Maths)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Your Question</label>
          <textarea className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none" rows={3} onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
        </div>
        <button type="submit" className="w-full bg-brand-yellow text-brand-navy font-bold py-3.5 rounded-lg hover:bg-yellow-400 transition-colors">
          Send Enquiry on WhatsApp
        </button>
      </div>
    </form>
  );
}
