import { Mail, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">
          Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Me</span>
        </h2>
        <p className="text-slate-300 text-lg mb-12 text-center max-w-2xl mx-auto">
          Feel free to reach out anytime for any inquiries or collaborations. 
          Whether you have a question or just want to say hello, I'll do my best to get back to you!
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-blue-500 transition-all hover:scale-105">
            <div className="bg-blue-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2 text-center">Email</h3>
            <a href="mailto:raymundleean@gmail.com" className="text-slate-300 hover:text-blue-400 transition-colors block text-center">
              raymundleean@gmail.com
            </a>
          </div>
          
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all hover:scale-105">
            <div className="bg-purple-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-purple-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2 text-center">Location</h3>
            <p className="text-slate-300 text-center">East Tapinac, Olongapo City</p>
          </div>
        </div>
      </div>
    </section>
  );
}