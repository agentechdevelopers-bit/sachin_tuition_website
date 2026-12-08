import EnquiryForm from "@/components/EnquiryForm";
import { siteConfig } from "@/config/site";

export default function Contact() {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="font-heading font-extrabold text-4xl text-brand-navy mb-4">Contact Sachin Tuition</h1>
        <p className="text-gray-500">Visit us or get in touch to find the right tuition programme in Gajularamaram.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-brand-navy text-white p-8 rounded-3xl shadow-lg">
            <h2 className="font-heading font-bold text-2xl mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl">📍</div>
                <div>
                  <h4 className="font-bold">Institute Address</h4>
                  <p className="text-gray-300 text-sm mt-1">{siteConfig.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl">📞</div>
                <div>
                  <h4 className="font-bold">Phone / WhatsApp</h4>
                  <a href={`tel:${siteConfig.phone}`} className="text-brand-yellow text-lg font-bold mt-1 block">{siteConfig.phone}</a>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="bg-gray-100 rounded-3xl overflow-hidden h-64 border border-gray-200">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15202.30091994554!2d78.4536982!3d17.5286404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91f2a5e5f4e5%3A0x6b6b6b6b6b6b6b6b!2sGajularamaram%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
             ></iframe>
          </div>
        </div>

        {/* Enquiry Form */}
        <EnquiryForm />
      </div>
    </div>
  );
}
