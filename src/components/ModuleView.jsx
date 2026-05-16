import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Quiz from './Quiz';
import { generateContent } from '../contentGenerator';
import { ChevronLeft, AppWindow, FileText, Info } from 'lucide-react';

const ModuleView = ({ module, onBack }) => {
  const content = useMemo(() => generateContent(module.name), [module.name]);

  return (
    <motion.div 
      key={module.name}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="h-full flex flex-col space-y-8"
    >
      <div className="flex items-start justify-between">
        <div>
          <button 
            onClick={onBack}
            className="md:hidden flex items-center text-slate-400 hover:text-white mb-4 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Natrag
          </button>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-6">
            {module.name}
          </h2>
          
          {module.htmlContent ? (
            <div 
              className="prose prose-invert prose-slate max-w-none text-slate-300 text-lg leading-relaxed bg-slate-800/30 p-6 rounded-2xl border border-slate-700/50"
              dangerouslySetInnerHTML={{ __html: module.htmlContent }}
            />
          ) : (
            <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-700/50 flex flex-col space-y-3 text-slate-300">
              <div className="flex items-center text-xs text-blue-400 font-medium uppercase tracking-wider">
                <Info className="w-3.5 h-3.5 mr-1.5" />
                Opis podsustava
              </div>
              <p className="text-lg leading-relaxed italic opacity-90">
                {content.description}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Apps */}
        <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50">
          <h3 className="text-xl font-semibold mb-4 text-slate-100 flex items-center">
            <AppWindow className="w-4 h-4 mr-2 text-purple-400" />
            Najpopularnija Rješenja
          </h3>
          <ul className="space-y-3">
            {(content?.apps || []).map((app, i) => (
              <li key={i} className="flex items-center text-slate-300 bg-slate-700/30 px-4 py-3 rounded-xl border border-slate-700/50 hover:bg-slate-700/50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-purple-400 mr-3"></div>
                {app}
              </li>
            ))}
          </ul>
        </div>

        {/* Case Study */}
        <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 backdrop-blur-md rounded-2xl p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold mb-4 text-slate-100 flex items-center">
            <FileText className="w-4 h-4 mr-2 text-blue-400" />
            Primjer iz prakse
          </h3>
          <h4 className="font-medium text-white mb-2 text-lg">{content?.caseStudy?.title || "Primjer primjene"}</h4>
          <p className="text-slate-300 text-sm leading-relaxed">
            {content?.caseStudy?.description || "U tijeku je priprema detaljne studije slučaja za ovaj modul."}
          </p>
        </div>
      </div>

      {/* Quiz */}
      <div className="pb-8">
        <Quiz key={module.name} questions={content?.quiz || []} />
      </div>

    </motion.div>
  );
};

export default ModuleView;
