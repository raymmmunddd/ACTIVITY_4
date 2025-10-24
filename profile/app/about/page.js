import { User, Book } from 'lucide-react';

export default function AboutPage() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Me</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Bio */}
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-blue-500 transition-all">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <User className="w-7 h-7 text-blue-500" />
              BIO
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Address', value: 'East Tapinac, Olongapo City' },
                { label: 'Birthday', value: 'March 30, 2005' },
                { label: 'School', value: 'Gordon College' },
                { label: 'Program', value: 'Bachelor of Science in Information Technology' },
                { label: 'Year', value: '3rd Year' },
                { label: 'Hobbies', value: 'Gaming, Coding, Reading' }
              ].map((item, index) => (
                <div key={index} className="border-b border-slate-700 pb-3 last:border-0">
                  <div className="text-slate-400 text-sm mb-1 font-medium">{item.label}</div>
                  <div className="text-white font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Book className="w-7 h-7 text-purple-500" />
              SKILLS
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {['HTML', 'CSS', 'JavaScript', 'Vue', 'Laravel', 'PHP', 'MySQL', 'GitHub'].map((skill, index) => (
                <div 
                  key={index}
                  className="bg-slate-800 rounded-lg p-4 text-center border border-slate-700 hover:border-blue-500 hover:scale-105 transition-all"
                >
                  <div className="text-white font-semibold">{skill}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}