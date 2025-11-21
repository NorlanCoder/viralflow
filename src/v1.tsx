import React from 'react';
import { motion } from 'framer-motion';
import { Play, Video, Mic, Layers, Zap, ArrowRight, Sparkles, Wand2, Ghost, Heart, TrendingUp } from 'lucide-react';

// --- CONFIGURATION DES ANIMATIONS (Framer Motion) ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
};

// --- COMPOSANTS UI STYLISÉS ---
const Button = ({ children, primary, className = '', ...props }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`relative px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all ${
      primary
        ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]'
        : 'bg-white/5 text-white hover:bg-white/10 border border-white/10 backdrop-blur-lg'
    } ${className}`}
    {...props}
  >
     {primary && <span className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-xl rounded-xl -z-10"></span>}
    <span className="flex items-center justify-center">{children}</span>
  </motion.button>
);

// --- ARRIÈRE-PLAN AURORA ANIMÉ ---
const AuroraBackground = () => (
  <div className="absolute inset-0 overflow-hidden -z-20 pointer-events-none bg-black">
    <motion.div
      animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 90, 0],
        opacity: [0.3, 0.5, 0.3]
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-[40%] -left-[20%] w-[70vw] h-[70vw] bg-indigo-800/30 rounded-full blur-[150px]"
    />
    <motion.div
      animate={{
        scale: [1.2, 1, 1.2],
        rotate: [90, 0, 90],
        opacity: [0.4, 0.2, 0.4]
      }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute -bottom-[40%] -right-[20%] w-[80vw] h-[80vw] bg-purple-900/30 rounded-full blur-[180px]"
    />
     <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>
  </div>
);


// --- LANDING PAGE PRINCIPALE ---
const LandingPage = () => {
  return (
    <div className="min-h-screen text-white font-sans selection:bg-indigo-500/30 relative overflow-hidden">
      <AuroraBackground />

      {/* NAVBAR CLEAN */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6 py-6 flex justify-between items-center border-b border-white/5 bg-black/20 backdrop-blur-md fixed top-0 left-0 right-0 z-50"
      >
        <div className="flex items-center space-x-2">
          <Sparkles className="w-6 h-6 text-indigo-400" />
          <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">NEXUS.ai</span>
        </div>
         <div className="hidden md:flex space-x-8 items-center text-sm font-medium text-gray-300">
          <a href="#features" className="hover:text-white transition">Technologie</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
          <Button className="px-5 py-2 text-xs">Connexion</Button>
        </div>
      </motion.nav>

      {/* HERO SECTION IMMERSIVE */}
      <section className="container mx-auto px-6 pt-40 pb-20 text-center relative z-10">
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-5xl mx-auto space-y-8"
        >
           <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm text-indigo-300 mb-4 backdrop-blur-md">
              <Wand2 className="w-4 h-4"/><span>La révolution du "Faceless Content" est là.</span>
           </motion.div>

          <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-extrabold leading-none tracking-tight">
            Créez le viral.<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-br from-white via-indigo-200 to-indigo-400">Sans montrer votre visage.</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            L'IA générative fusionne : scripts captivants, voix neurales et animations cinématiques.
            Choisissez juste le genre. L'IA fabrique votre succès.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-8">
              <Button primary>Générer ma première vidéo <ArrowRight className="ml-2 w-4 h-4"/></Button>
              <Button>Voir des exemples</Button>
          </motion.div>
        </motion.div>

        {/* HERO VISUAL - L'INTERFACE "KLING-LIKE" */}
        <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
            className="mt-20 relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/40 backdrop-blur-xl aspect-video group"
        >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
                <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 cursor-pointer hover:bg-white/20 transition-all mb-4"
                >
                     <Play className="w-10 h-10 text-white" fill="currentColor"/>
                </motion.div>
                 <p className="text-sm font-medium tracking-widest uppercase text-gray-300">Voir le résultat final (15s)</p>
            </div>

          {/* REMPLACE CECI PAR UN GIF OU UNE VIDEO MP4 DE HAUTE QUALITÉ EN BACKGROUND */}
          <img
            src="https://placehold.co/1920x1080/0a0a0a/3730a3?text=Interface+IA+G%C3%A9n%C3%A9rative+Futuriste"
            alt="Demo interface"
            className="object-cover w-full h-full opacity-70 group-hover:scale-105 transition-transform duration-1000"
          />
           {/* Fake Interface Elements Overlay */}
           <div className="absolute bottom-8 left-8 z-30 bg-black/50 backdrop-blur-lg p-4 rounded-xl border border-white/10 flex items-center space-x-4">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <div className="text-xs">
                    <p className="text-gray-400">Génération en cours...</p>
                    <p className="font-mono text-indigo-300">Script {">"} Voix {">"} Rendu Veo3 {">"} Assemblage</p>
                </div>
           </div>
        </motion.div>
      </section>

      {/* SECTION "BENTO GRID" - FEATURES */}
      <section id="features" className="py-32 container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
           <h2 className="text-4xl font-bold mb-4">La puissance de 4 A.I. en un clic</h2>
           <p className="text-gray-400 max-w-2xl mx-auto">Notre backend orchestre les meilleurs modèles mondiaux pour un résultat indétectable.</p>
        </div>

        <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto"
        >
            {/* Carte 1 : Large */}
            <BentoCard colSpan="md:col-span-2" className="bg-gradient-to-br from-indigo-900/20 to-black/40">
                <div className="p-8 h-full flex flex-col justify-between relative overflow-hidden">
                    <div className="z-10">
                         <div className="bg-indigo-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-6 border border-indigo-500/30">
                             <Zap className="w-6 h-6 text-indigo-300"/>
                         </div>
                        <h3 className="text-3xl font-bold mb-2">Workflow 100% Automatisé</h3>
                        <p className="text-gray-400 max-w-md">Oubliez les allers-retours entre ChatGPT, Midjourney et CapCut. Notre "Assembler" propriétaire gère tout le pipeline technique en une seule requête.</p>
                    </div>
                    {/* Abstract visual */}
                    <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-30">
                        <div className="w-full h-full bg-[url('https://cdn.svgporn.com/logos/connect.svg')] bg-no-repeat bg-contain bg-right-bottom filter grayscale contrast-200 opacity-20"></div>
                    </div>
                </div>
            </BentoCard>

             {/* Carte 2 : Verticale */}
            <BentoCard className="bg-white/5">
                <div className="p-8 h-full flex flex-col z-10">
                    <Mic className="w-10 h-10 text-purple-400 mb-6"/>
                    <h3 className="text-xl font-bold mb-2">Voix Neurales (ElevenLabs)</h3>
                    <p className="text-gray-400 text-sm mb-8">Clonage de voix et intonations ultra-humaines. Impossible à distinguer d'un vrai narrateur.</p>
                    {/* Fake waveform visual */}
                     <div className="flex items-end space-x-1 h-16 mt-auto opacity-70">
                        {[...Array(12)].map((_,i) => (
                            <motion.div
                                key={i}
                                animate={{ height: [10, 30 + Math.random()*30, 10] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
                                className="w-2 bg-purple-500/50 rounded-full"
                            />
                        ))}
                     </div>
                </div>
            </BentoCard>

             {/* Carte 3 : Petite */}
            <BentoCard className="bg-white/5">
                <div className="p-8">
                    <Video className="w-8 h-8 text-pink-400 mb-4"/>
                    <h3 className="text-lg font-bold mb-2">Rendu Visuel (Veo 3)</h3>
                    <p className="text-gray-400 text-sm">Animations subtiles et cohérence visuelle entre les scènes.</p>
                </div>
            </BentoCard>

              {/* Carte 4 : Petite */}
            <BentoCard className="bg-white/5">
                <div className="p-8">
                    <Layers className="w-8 h-8 text-yellow-400 mb-4"/>
                    <h3 className="text-lg font-bold mb-2">Scripting Viral</h3>
                    <p className="text-gray-400 text-sm">Modèles GPT entraînés spécifiquement sur les hooks TikTok et Reels.</p>
                </div>
            </BentoCard>

             {/* Carte 5 : Large en bas */}
            <BentoCard colSpan="md:col-span-1" className="bg-gradient-to-br from-purple-900/20 to-black/40 overflow-hidden relative">
                  <div className="p-8 relative z-10">
                    <h3 className="text-2xl font-bold mb-4">Dominez votre niche</h3>
                    <div className="flex flex-wrap gap-2">
                        <Badge emoji="👻">Horreur</Badge>
                        <Badge emoji="💔">Drame</Badge>
                        <Badge emoji="🧠">Faits</Badge>
                        <Badge emoji="💸">Business</Badge>
                    </div>
                </div>
                 <div className="absolute -right-10 -bottom-10 text-9xl opacity-5 grayscale rotate-12">🎬</div>
            </BentoCard>
        </motion.div>
      </section>

      {/* CTA FINAL ÉPURÉ */}
      <section className="py-40 container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
              <h2 className="text-5xl font-extrabold mb-8 leading-tight">Arrêtez de monter.<br/>Commencez à scaler.</h2>
              <p className="text-xl text-gray-400 mb-12">L'accès à la bêta est limité. Sécurisez votre place et vos tarifs avant le lancement public.</p>
              <Button primary className="text-lg px-12 py-6">Rejoindre le mouvement NEXUS</Button>
          </motion.div>
      </section>

    </div>
  );
};


// --- SOUS-COMPOSANTS POUR LE STYLE BENTO ---

// Une carte "Bento" avec animation au survol
const BentoCard = ({ children, className = "", colSpan = "" }) => (
    <motion.div
        variants={fadeInUp}
        whileHover={{ y: -5, scale: 1.01, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.5)" }}
        className={`rounded-3xl border border-white/10 backdrop-blur-xl overflow-hidden transition-all duration-300 relative group ${colSpan} ${className}`}
    >
        {/* Effet de brillance au survol des bords */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none">
             <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-transparent to-purple-500/10 blur-xl"></div>
        </div>
        {children}
    </motion.div>
);

const Badge = ({ emoji, children }) => (
    <span className="inline-flex items-center space-x-1 bg-white/10 px-3 py-1.5 rounded-full text-xs font-medium text-gray-200 border border-white/10">
        <span>{emoji}</span><span>{children}</span>
    </span>
)

export default LandingPage;