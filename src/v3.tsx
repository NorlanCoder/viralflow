import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Video, Mic, Layers, Zap, ArrowRight, Sparkles, 
  Wand2, Ghost, Heart, Menu, X, ChevronDown, Check, Mail, Twitter, Github
} from 'lucide-react';

// --- CONFIGURATION ANIMATIONS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

// --- COMPOSANTS UI DE BASE ---
const Button = ({ children, primary, className = '', ...props }) => (
  <motion.button
    whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(99, 102, 241, 0.4)" }}
    whileTap={{ scale: 0.98 }}
    className={`relative px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all ${
      primary
        ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]'
        : 'bg-white/5 text-white hover:bg-white/10 border border-white/10 backdrop-blur-md'
    } ${className}`}
    {...props}
  >
    {children}
  </motion.button>
);

// --- BACKGROUND ANIMÉ ---
const AuroraBackground = () => (
  <div className="fixed inset-0 overflow-hidden -z-20 pointer-events-none bg-[#050505]">
    <motion.div
      animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-indigo-700/20 rounded-full blur-[120px]"
    />
    <motion.div
      animate={{ scale: [1.1, 1, 1.1], rotate: [-20, 20, -20], opacity: [0.3, 0.1, 0.3] }}
      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      className="absolute top-[40%] right-[0%] w-[50vw] h-[50vw] bg-purple-900/20 rounded-full blur-[150px]"
    />
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>
  </div>
);

// --- MAIN COMPONENT ---
const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAnnual, setIsAnnual] = useState(true);
  const [faqOpen, setFaqOpen] = useState(null);

  const toggleFaq = (index) => setFaqOpen(faqOpen === index ? null : index);

  return (
    <div className="min-h-screen text-white font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      <AuroraBackground />

      {/* --- NAVBAR & MOBILE MENU --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2 z-50">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">NEXUS</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 items-center text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#examples" className="hover:text-white transition">Exemples</a>
            <a href="#pricing" className="hover:text-white transition">Tarifs</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
            <Button className="px-5 py-2 text-xs">Connexion</Button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden z-50">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full h-screen bg-black/95 backdrop-blur-xl pt-24 px-6 flex flex-col space-y-6 md:hidden"
            >
              {['Features', 'Exemples', 'Tarifs', 'FAQ'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold text-gray-300 hover:text-white border-b border-white/10 pb-4">
                  {item}
                </a>
              ))}
              <Button primary className="w-full py-4 mt-8">Rejoindre la Beta</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="pt-40 pb-20 container mx-auto px-6 text-center relative">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-4xl mx-auto space-y-6">
          <motion.div variants={fadeInUp} className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-indigo-300 uppercase tracking-widest mb-4">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span>Beta Ouverte v1.0</span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
            L'ère du contenu <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-purple-300">Faceless & Viral</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Générez des vidéos TikTok et Reels complètes en 30 secondes. Script IA, voix clonées, animations Veo3 et montage dynamique. Sans montrer votre visage.
          </motion.p>

          <motion.div variants={fadeInUp} className="pt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button primary>Créer une vidéo gratuite</Button>
            <Button>Voir la démo</Button>
          </motion.div>
        </motion.div>
      </section>

      {/* --- EXAMPLES SECTION (HYPER REALISTIC) --- */}
      <section id="examples" className="py-20 container mx-auto px-6">
        <SectionHeader title="Résultats Cinématiques" subtitle="Généré à 100% par notre pipeline IA. Zéro montage manuel." />
        
        <motion.div 
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
        >
           {/* Example Card 1 */}
           <ExampleCard 
              image="https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1000&auto=format&fit=crop" 
              genre="Horreur" 
              title="L'ombre du grenier" 
              views="2.4M" 
           />
           {/* Example Card 2 */}
           <ExampleCard 
              image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop" 
              genre="Motivation" 
              title="Discipline de fer" 
              views="850K" 
           />
           {/* Example Card 3 */}
           <ExampleCard 
              image="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1000&auto=format&fit=crop" 
              genre="Faits" 
              title="Secrets de l'Histoire" 
              views="1.1M" 
           />
        </motion.div>
      </section>

      {/* --- FEATURES (BENTO GRID - SIMPLIFIÉ) --- */}
      <section id="features" className="py-20 container mx-auto px-6">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
            <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <h3 className="text-2xl font-bold mb-2">Assemblage Neural</h3>
                <p className="text-gray-400">Notre moteur "Assembler" combine ElevenLabs (Audio), Veo 3 (Vidéo) et GPT-4 (Script) en un seul flux continu.</p>
                <div className="mt-8 h-32 bg-black/40 rounded-xl border border-white/5 flex items-center justify-center text-xs text-gray-500 font-mono">
                    Processing: [Script] {"->"} [Voice] {"->"} [Video] {"->"} [Render]
                </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-center text-center hover:bg-white/10 transition">
                <div className="mx-auto bg-purple-500/20 p-4 rounded-full mb-4"><Mic className="text-purple-300" /></div>
                <h3 className="text-lg font-bold">Clonage Vocal</h3>
                <p className="text-gray-400 text-sm mt-2">Plus de voix robotiques. Intonations humaines.</p>
            </div>
         </div>
      </section>

      {/* --- PRICING SECTION --- */}
      <section id="pricing" className="py-24 container mx-auto px-6 relative">
        <SectionHeader title="Tarification Simple" subtitle="Commencez gratuitement, passez à l'échelle quand vous voulez." />
        
        {/* Toggle Switch */}
        <div className="flex justify-center items-center mt-8 mb-16 space-x-4">
          <span className={`text-sm ${!isAnnual ? 'text-white font-bold' : 'text-gray-500'}`}>Mensuel</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-16 h-8 bg-white/10 rounded-full p-1 relative transition-colors hover:bg-white/20"
          >
            <motion.div 
              layout 
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className={`w-6 h-6 bg-indigo-500 rounded-full shadow-lg ${isAnnual ? 'ml-8' : 'ml-0'}`}
            />
          </button>
          <span className={`text-sm ${isAnnual ? 'text-white font-bold' : 'text-gray-500'}`}>Annuel <span className="text-green-400 text-xs ml-1">(-20%)</span></span>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard 
              title="Découverte" 
              price="0" 
              period="pour toujours"
              features={["3 vidéos / mois", "Qualité 720p", "Watermark Nexus", "Voix Standards"]} 
            />
            <PricingCard 
              title="Créateur" 
              price={isAnnual ? "29" : "39"} 
              period="/ mois"
              recommended={true}
              features={["30 vidéos / mois", "Qualité 4K", "Sans Watermark", "Clonage de voix (1 slot)", "Export prioritaire"]} 
            />
            <PricingCard 
              title="Empire" 
              price={isAnnual ? "79" : "99"} 
              period="/ mois"
              features={["Vidéos illimitées", "API Access", "Clonage voix illimité", "Manager dédié", "Scripts multilingues"]} 
            />
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section id="faq" className="py-20 container mx-auto px-6 max-w-3xl">
        <SectionHeader title="Questions Fréquentes" />
        <div className="mt-12 space-y-4">
            <FaqItem 
              question="Puis-je utiliser les vidéos commercialement ?" 
              answer="Oui. Avec le plan Créateur et Empire, vous possédez 100% des droits commerciaux sur les vidéos générées (images et audio inclus)."
              isOpen={faqOpen === 0} toggle={() => toggleFaq(0)}
            />
            <FaqItem 
              question="Est-ce que je peux uploader mes propres scripts ?" 
              answer="Absolument. Vous pouvez soit laisser notre IA écrire le script à partir d'un sujet, soit coller votre propre texte."
              isOpen={faqOpen === 1} toggle={() => toggleFaq(1)}
            />
             <FaqItem 
              question="Quelles langues sont supportées ?" 
              answer="Actuellement : Français, Anglais, Espagnol, Allemand, Italien et Portugais. D'autres langues arrivent bientôt."
              isOpen={faqOpen === 2} toggle={() => toggleFaq(2)}
            />
        </div>
      </section>

      {/* --- CTA & FOOTER --- */}
      <footer className="bg-black/40 border-t border-white/5 pt-20 pb-10">
        <div className="container mx-auto px-6 text-center">
           <div className="max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-bold mb-6">Rejoignez la Beta Fermée</h2>
              <p className="text-gray-400 mb-8">Les places sont limitées. Inscrivez-vous pour sécuriser votre accès anticipé.</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input type="email" placeholder="votre@email.com" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 flex-grow focus:outline-none focus:border-indigo-500 text-white" />
                <Button primary>Rejoindre</Button>
              </div>
           </div>

           <div className="flex justify-between items-center border-t border-white/5 pt-8 text-sm text-gray-500">
              <div className="flex space-x-6">
                 <span className="font-bold text-white">NEXUS AI</span>
                 <span>© 2024</span>
              </div>
              <div className="flex space-x-6">
                 <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition"/>
                 <Github className="w-5 h-5 hover:text-white cursor-pointer transition"/>
                 <Mail className="w-5 h-5 hover:text-white cursor-pointer transition"/>
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
};


// --- SOUS-COMPOSANTS (Helpers) ---

const SectionHeader = ({ title, subtitle }) => (
  <div className="text-center mb-10">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
    {subtitle && <p className="text-gray-400 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

const ExampleCard = ({ image, genre, title, views }) => (
  <motion.div 
    variants={fadeInUp}
    className="group relative aspect-[9/16] rounded-2xl overflow-hidden border border-white/10 bg-gray-900 shadow-2xl cursor-pointer"
  >
    <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80" />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
    
    {/* Play Button Overlay */}
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
            <Play className="w-6 h-6 text-white fill-white" />
        </div>
    </div>

    {/* Info content */}
    <div className="absolute bottom-0 left-0 w-full p-6">
        <div className="flex justify-between items-end mb-2">
            <span className="bg-indigo-600/80 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold uppercase">{genre}</span>
            <span className="text-xs text-gray-300 flex items-center"><Video className="w-3 h-3 mr-1"/> {views}</span>
        </div>
        <h3 className="text-xl font-bold leading-tight">{title}</h3>
    </div>
  </motion.div>
);

const PricingCard = ({ title, price, period, recommended, features }) => (
  <motion.div 
    variants={fadeInUp}
    className={`relative p-8 rounded-3xl border flex flex-col ${
      recommended 
        ? 'bg-white/10 border-indigo-500/50 shadow-[0_0_40px_rgba(99,102,241,0.15)]' 
        : 'bg-white/5 border-white/5'
    }`}
  >
    {recommended && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
        Le plus populaire
      </div>
    )}
    <h3 className="text-xl font-bold text-gray-300 mb-2">{title}</h3>
    <div className="flex items-baseline mb-6">
       <span className="text-4xl font-extrabold text-white">{price}€</span>
       <span className="text-gray-500 ml-2">{period}</span>
    </div>
    <ul className="space-y-4 mb-8 flex-grow">
      {features.map((feat, i) => (
        <li key={i} className="flex items-start text-sm text-gray-300">
          <Check className="w-4 h-4 text-indigo-400 mr-2 mt-0.5 flex-shrink-0" />
          {feat}
        </li>
      ))}
    </ul>
    <Button primary={recommended} className="w-full">Choisir ce plan</Button>
  </motion.div>
);

const FaqItem = ({ question, answer, isOpen, toggle }) => (
  <motion.div 
    onClick={toggle}
    className={`border border-white/10 rounded-xl overflow-hidden cursor-pointer transition-colors ${isOpen ? 'bg-white/5' : 'bg-transparent hover:bg-white/5'}`}
  >
    <div className="p-6 flex justify-between items-center">
        <h4 className="font-bold text-lg pr-8">{question}</h4>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
    </div>
    <AnimatePresence>
        {isOpen && (
            <motion.div 
                initial={{ height: 0, opacity: 0 }} 
                animate={{ height: 'auto', opacity: 1 }} 
                exit={{ height: 0, opacity: 0 }}
            >
                <p className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                    {answer}
                </p>
            </motion.div>
        )}
    </AnimatePresence>
  </motion.div>
);

export default LandingPage;