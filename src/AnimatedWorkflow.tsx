import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mic, Zap, Sparkles, FileText, Film, PackageCheck, ArrowRight 
} from 'lucide-react';

// --- 1. CONFIGURATION ANIMATIONS (GLOBALES) ---
// Déplacé en haut pour être accessible par tous les composants

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

// Variantes pour l'activation des nœuds (le "glow")
const nodeActiveVariant = (delayStep) => ({
    inactive: { scale: 1, filter: "brightness(1)", boxShadow: "0 0 0px rgba(99,102,241,0)" },
    active: { 
        scale: [1, 1.15, 1], 
        filter: ["brightness(1)", "brightness(1.5)", "brightness(1)"],
        boxShadow: ["0 0 0px rgba(99,102,241,0)", "0 0 30px rgba(99,102,241,0.6)", "0 0 0px rgba(99,102,241,0)"],
        transition: { 
          duration: 1, 
          repeat: Infinity, 
          repeatDelay: 5, // (4 étapes * 2s) - durée animation approx
          delay: delayStep * 2 
        } 
    }
});

// Variantes pour le dernier nœud (violet)
const finalNodeVariant = {
    inactive: { scale: 1, boxShadow: "0 0 0px rgba(168, 85, 247,0)" },
    active: { 
        scale: [1, 1.1, 1],
        boxShadow: ["0 0 0px rgba(168, 85, 247,0)", "0 0 40px rgba(168, 85, 247,0.8)", "0 0 10px rgba(168, 85, 247,0.3)"],
        transition: { duration: 2, repeat: Infinity, repeatType: "reverse", delay: 6 } // delay = 3 étapes * 2s
    }
};

// --- 2. COMPOSANTS DU WORKFLOW ---

// Sous-composant : Le connecteur (ligne lumineuse)
const AnimatedConnector = ({ delayStep }) => (
    <div className="relative flex-grow h-1 mx-2 md:mx-4 z-0 overflow-hidden rounded-full">
      <motion.div
          initial={{ left: '-100%', opacity: 1 }}
          animate={{ left: '100%' }}
          transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: delayStep * 2 
          }}
          className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-indigo-400 to-transparent blur-[2px]"
      >
      </motion.div>
    </div>
);

// Sous-composant : Un Nœud (Une étape)
const WorkflowNode = ({ icon, label, delayStep, isLast }) => {
    return (
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          // Ici, nodeActiveVariant est maintenant accessible car défini en global
          variants={isLast ? finalNodeVariant : nodeActiveVariant(delayStep)}
          initial="inactive"
          animate="active"
          className={`w-14 h-14 md:w-20 md:h-20 rounded-2xl flex items-center justify-center border transition-colors duration-500 ${
            isLast 
            ? 'bg-purple-600/20 border-purple-500/50 text-purple-300' 
            : 'bg-indigo-600/20 border-indigo-400/30 text-indigo-300'
          } backdrop-blur-xl`}
        >
           {React.cloneElement(icon, { className: "w-6 h-6 md:w-10 md:h-10" })}
        </motion.div>
        <p className="mt-4 text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-wider text-center">{label}</p>
      </div>
    );
};

// Composant Principal : L'assemblage complet
const AnimatedWorkflow = () => {
  return (
    <div className="w-full py-8 md:py-12 px-0 md:px-4">
      <div className="relative flex justify-between items-center max-w-4xl mx-auto">
        
        {/* Ligne de fond sombre */}
        <div className="absolute top-[28px] md:top-[40px] left-0 w-full h-1 bg-white/5 -translate-y-1/2 rounded-full z-0"></div>

        {/* Etape 1 */}
        <WorkflowNode icon={<FileText />} label="Script" delayStep={0} />
        <AnimatedConnector delayStep={0} />

        {/* Etape 2 */}
        <WorkflowNode icon={<Mic />} label="Voix" delayStep={1} />
        <AnimatedConnector delayStep={1} />

        {/* Etape 3 */}
        <WorkflowNode icon={<Film />} label="Vidéo" delayStep={2} />
        <AnimatedConnector delayStep={2} />

         {/* Etape 4 */}
        <WorkflowNode icon={<PackageCheck />} label="Rendu" delayStep={3} isLast={true} />

      </div>
    </div>
  );
};

// --- 3. SECTION FEATURES MISE À JOUR ---
const FeaturesSectionUpdated = () => {
  return (
    <section id="features" className="py-24 container mx-auto px-6 relative z-10">
         <div className="text-center mb-16">
            <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{once:true}} className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-sm text-indigo-300 mb-4">
                <Sparkles className="w-4 h-4"/><span>Technologie propriétaire</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{once:true}} transition={{delay:0.1}} className="text-4xl md:text-5xl font-extrabold mb-4">
              Le moteur "Neural Assembler"
            </motion.h2>
            <motion.p variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{once:true}} transition={{delay:0.2}} className="text-xl text-gray-400 max-w-2xl mx-auto">
              Une seule requête déclenche une réaction en chaîne complexe. Notre backend orchestre les meilleures IA mondiales en temps réel.
            </motion.p>
         </div>

         <motion.div 
            initial={{opacity:0, scale: 0.95}} 
            whileInView={{opacity:1, scale: 1}} 
            viewport={{once:true}} 
            transition={{duration: 0.8}}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-12 backdrop-blur-md shadow-[0_0_50px_-15px_rgba(79,70,229,0.15)] mb-12"
         >
             <AnimatedWorkflow />
         </motion.div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <FeatureMiniCard 
                icon={<Zap className="text-yellow-400"/>}
                title="Vitesse Fulgurante"
                desc="Processus parallèle. La vidéo est générée pendant que la voix est traitée. Rendu final en <60s."
            />
            <FeatureMiniCard 
                icon={<Mic className="text-purple-400"/>}
                title="Voix Indétectables"
                desc="Intégration directe des modèles 'Turbo' d'ElevenLabs pour une latence minimale et un réalisme maximal."
            />
            <FeatureMiniCard 
                icon={<ArrowRight className="text-green-400"/>}
                title="Export Direct"
                desc="Fichier MP4 finalisé, optimisé pour l'algorithme (9:16, sous-titres brûlés, 60fps)."
            />
         </div>
      </section>
  );
};

const FeatureMiniCard = ({icon, title, desc}) => (
    <motion.div 
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{once:true}}
        whileHover={{y:-5, backgroundColor: "rgba(255,255,255,0.08)"}}
        className="bg-white/5 border border-white/10 rounded-2xl p-6 transition-all"
    >
        <div className="bg-white/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4">{icon}</div>
        <h4 className="font-bold text-lg mb-2">{title}</h4>
        <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
    </motion.div>
);

export default FeaturesSectionUpdated;