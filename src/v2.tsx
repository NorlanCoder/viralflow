import React, { useState } from 'react';
import { Play, Video, Mic, Layers, Zap, CheckCircle, ArrowRight } from 'lucide-react';

// --- COMPOSANTS UI SIMPLES ---
const Button = ({ children, primary, className = '', ...props }) => (
  <button
    className={`px-6 py-3 rounded-full font-bold transition-all duration-200 transform hover:scale-105 ${
      primary
        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-indigo-500/50'
        : 'bg-gray-800 text-white hover:bg-gray-700 border border-gray-700'
    } ${className}`}
    {...props}
  >
    {children}
  </button>
);

const SectionHeading = ({ title, subtitle }) => (
  <div className="text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
      {title}
    </h2>
    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
      {subtitle}
    </p>
  </div>
);

// --- LA LANDING PAGE ---
const LandingPage = () => {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden font-sans">
      {/* NAVBAR */}
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Zap className="w-8 h-8 text-indigo-500" />
          <span className="text-2xl font-extrabold tracking-tight">ViralFlow AI</span>
        </div>
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#features" className="text-gray-300 hover:text-white transition">Comment ça marche</a>
          <a href="#examples" className="text-gray-300 hover:text-white transition">Exemples</a>
          <a href="#pricing" className="text-gray-300 hover:text-white transition">Tarifs</a>
          <Button primary>Essayer Gratuitement</Button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="container mx-auto px-6 py-20 md:py-32 text-center relative">
        {/* Background Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px] -z-10"></div>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Créez des vidéos <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Faceless Virales</span> en 3 clics.
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
          Plus de scripts. Plus de montage. Plus de voix-off à enregistrer.
          Choisissez juste un genre (Horreur, Amour, Drame...), notre IA gère tout le reste.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-4 mb-16">
           <div className="flex w-full md:w-auto bg-gray-800 rounded-full p-1 pl-4 border border-gray-700 focus-within:border-indigo-500 transition">
              <input
                type="email"
                placeholder="Votre email professionnel..."
                className="bg-transparent outline-none flex-grow text-white placeholder-gray-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button primary className="ml-2 py-2">Rejoindre la Beta <ArrowRight className="inline ml-1 w-4 h-4"/></Button>
            </div>
          <p className="text-sm text-gray-500 mt-2">Déjà utilisé par +500 créateurs de contenu.</p>
        </div>

        {/* DEMO PLACEHOLDER - REMPLACER PAR UNE VRAIE VIDÉO/GIF */}
        <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-800 bg-gray-800/50 backdrop-blur-sm aspect-video flex items-center justify-center group cursor-pointer">
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition"></div>
          <Play className="w-20 h-20 text-white opacity-80 group-hover:scale-110 transition duration-300 z-10" fill="currentColor" />
          <p className="absolute bottom-4 text-gray-300 z-10">Voir la démo : De la sélection du genre à la vidéo finale</p>
          {/* ICI : Insérer une balise <video> ou <img> avec un GIF */}
          <img src="https://placehold.co/1920x1080/1f2937/4f46e5?text=Demo+Video+Placeholder" alt="Demo output" className="object-cover w-full h-full opacity-50"/>
        </div>
      </header>

      {/* HOW IT WORKS SECTION (Simplifying your complex workflow) */}
      <section id="how-it-works" className="py-20 bg-gray-800/50">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Le workflow le plus simple au monde"
            subtitle="Oubliez Premiere Pro et After Effects. Nous avons automatisé toute la chaîne de production."
          />

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-12">
            {/* Step 1 */}
            <div className="bg-gray-900/80 p-8 rounded-2xl border border-gray-700 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 text-9xl font-bold text-gray-800/50 z-0">1</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-indigo-600/20 text-indigo-400 rounded-lg flex items-center justify-center mb-6">
                    <Layers className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Choisissez votre Vibe</h3>
                <p className="text-gray-400">
                  Sélectionnez simplement le genre : Horreur, Romance, Faits Divers, Motivation, Drame... C'est votre seule action.
                </p>
              </div>
            </div>

             {/* Step 2 */}
             <div className="bg-gray-900/80 p-8 rounded-2xl border border-gray-700 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 text-9xl font-bold text-gray-800/50 z-0">2</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-purple-600/20 text-purple-400 rounded-lg flex items-center justify-center mb-6">
                    <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">L'IA prend le relais</h3>
                <p className="text-gray-400">
                  Notre moteur génère le script captivant, crée les images, anime les scènes et pose une voix-off ultra-réaliste (ElevenLabs quality).
                </p>
              </div>
            </div>

             {/* Step 3 */}
             <div className="bg-gray-900/80 p-8 rounded-2xl border border-gray-700 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 text-9xl font-bold text-gray-800/50 z-0">3</div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-green-600/20 text-green-400 rounded-lg flex items-center justify-center mb-6">
                    <Video className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Publiez et devenez viral</h3>
                <p className="text-gray-400">
                  La vidéo est assemblée automatiquement avec musique et sous-titres. Téléchargez le fichier MP4 prêt pour TikTok, Reels ou Shorts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION (Highlighting the tech stack benefits) */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-6">
          <SectionHeading
            title="Tout ce dont vous avez besoin pour percer"
            subtitle="Une suite complète d'outils IA de pointe, intégrés dans une seule interface."
          />

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mt-16">
             {/* Feature Text */}
             <div className="space-y-8">
                <FeatureItem
                    icon={<Mic className="w-6 h-6 text-indigo-400"/>}
                    title="Voix-off Ultra Réalistes"
                    description="Intégration des meilleures APIs du marché (type ElevenLabs) pour des voix indistinguables de l'humain. Plus de voix robotiques."
                />
                <FeatureItem
                    icon={<Layers className="w-6 h-6 text-purple-400"/>}
                    title="Génération Visuelle & Animation"
                    description="Nous créons des images cohérentes pour chaque scène et les animons subtilement pour captiver l'attention (fini les diaporamas ennuyeux)."
                />
                 <FeatureItem
                    icon={<Video className="w-6 h-6 text-pink-400"/>}
                    title="Montage Automatisé (Assembler)"
                    description="L'IA assemble les scènes, ajoute des transitions dynamiques, la musique de fond et les sous-titres synchronisés."
                />
             </div>
             {/* Feature Visual (Placeholder) */}
             <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-3xl p-2 border border-gray-800 rotate-2 hover:rotate-0 transition duration-500">
                <img src="https://placehold.co/600x700/1f2937/a5b4fc?text=Interface+Screenshot" alt="App Interface" className="rounded-2xl shadow-2xl" />
             </div>
          </div>
        </div>
      </section>

      {/* EXAMPLES / USE CASES */}
      <section id="examples" className="py-20 bg-gray-800/30">
           <div className="container mx-auto px-6">
            <SectionHeading title="Dominez n'importe quelle niche Faceless" subtitle="Quel que soit votre angle, l'IA s'adapte au ton." />
            <div className="grid md:grid-cols-4 gap-6 mt-12">
                <ExampleCard title="Histoires d'Horreur" emoji="👻" color="from-red-900 to-gray-900" />
                <ExampleCard title="Motivation & Business" emoji="🚀" color="from-blue-900 to-gray-900" />
                <ExampleCard title="Faits Historiques" emoji="🏛️" color="from-yellow-900 to-gray-900" />
                <ExampleCard title="Histoires d'Amour/Drame" emoji="💔" color="from-pink-900 to-gray-900" />
            </div>
           </div>
      </section>


      {/* FINAL CTA SECTION */}
      <section className="py-20 relative overflow-hidden">
         {/* Background glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px] -z-10"></div>

        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-4xl font-extrabold mb-8">Prêt à lancer votre empire de contenu automatisé ?</h2>
          <p className="text-xl text-gray-300 mb-10">
            Arrêtez de perdre du temps sur le montage. Concentrez-vous sur la croissance.
            Rejoignez la vague des créateurs "faceless".
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button primary className="text-lg px-8 py-4">Commencer à créer maintenant</Button>
              <p className="text-gray-400 text-sm">Essai gratuit disponible. Pas de carte requise.</p>
          </div>
        </div>
      </section>

      {/* FOOTER SIMPLE */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">
          <p>© 2024 ViralFlow AI. Tous droits réservés.</p>
      </footer>
    </div>
  );
};

// --- Sub-components for cleaner code ---
type FeatureItemProps = {
    icon: React.ReactNode;
    title: string;
    description: string;
};

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, title, description }) => (
    <div className="flex items-start">
        <div className="bg-gray-800 p-3 rounded-lg mr-4 border border-gray-700">
            {icon}
        </div>
        <div>
            <h4 className="text-xl font-bold mb-2">{title}</h4>
            <p className="text-gray-400">{description}</p>
        </div>
    </div>
);

type ExampleCardProps = {
    title: string;
    emoji: React.ReactNode;
    color?: string;
};

const ExampleCard: React.FC<ExampleCardProps> = ({ title, emoji, color = 'from-indigo-900 to-gray-900' }) => (
    <div className={`bg-gradient-to-br ${color} p-6 rounded-2xl border border-white/10 hover:scale-105 transition cursor-pointer`}>
        <div className="text-4xl mb-4">{emoji}</div>
        <h4 className="text-lg font-bold">{title}</h4>
    </div>
)

export default LandingPage;