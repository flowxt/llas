import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#1b1e3f]">
        {/* Hero Section - Design centré pleine largeur */}
        <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden hero-pattern">
          {/* Effet de lumière animée */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary-light/15 rounded-full blur-[120px]"></div>
          </div>
          
          {/* Grille décorative */}
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: `linear-gradient(rgba(0,170,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,170,0,0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-5 py-2.5 mb-8">
              <span className="w-2 h-2 bg-primary-light rounded-full animate-pulse"></span>
              <span className="text-primary-light text-sm font-semibold tracking-wide uppercase">Le levier de votre réussite</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-[1.1]">
              <span className="text-white text-shadow block">Osez atteindre</span>
              <span className="text-white text-shadow block">de nouveaux</span>
              <span className="animated-gradient-text block mt-2">sommets.</span>
            </h1>
            
            <p className="text-xl sm:text-2xl mb-8 text-white/80 max-w-3xl mx-auto leading-relaxed">
              Rejoignez-nous et découvrez un <span className="text-primary-light font-semibold">univers de possibilités</span>. 
              Gravissez les échelons du succès avec des formations d&apos;excellence.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                href="/formations"
                className="btn-serge inline-flex items-center justify-center gap-2 group text-lg px-10 py-5"
              >
                <span>Découvrir les formations</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="bg-transparent border-2 border-primary text-primary-light px-10 py-5 rounded-xl font-bold text-lg text-center hover:bg-primary/10 transition-all duration-300 hover:border-primary-light"
              >
                Me contacter
              </Link>
            </div>

            {/* Stats rapides */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-primary-light">500+</div>
                <div className="text-sm text-white/50 mt-1">Formés</div>
              </div>
              <div className="text-center border-x border-white/10 px-4">
                <div className="text-3xl sm:text-4xl font-extrabold text-primary-light">98%</div>
                <div className="text-sm text-white/50 mt-1">Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-primary-light">15+</div>
                <div className="text-sm text-white/50 mt-1">Ans exp.</div>
              </div>
            </div>
          </div>

        </section>

        {/* Ton parcours chez LLAS Formation - Timeline */}
        <section className="py-24 bg-gradient-to-b from-[#1b1e3f] via-[#252952] to-[#1b1e3f] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                <span className="text-primary-light text-sm font-semibold">Votre transformation</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                <span className="text-white">Ton parcours chez </span>
                <span className="text-primary-light">LLAS Formation</span>
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Un accompagnement complet pour vous mener vers l&apos;excellence
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Ligne de connexion */}
              <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-1 bg-gradient-to-r from-primary via-primary-light to-primary rounded-full"></div>
              
              {[
                { 
                  step: "01", 
                  title: "Formation", 
                  desc: "Une formation complète aux meilleures techniques pour commencer votre aventure du bon pied."
                },
                { 
                  step: "02", 
                  title: "Accompagnement", 
                  desc: "Un suivi personnalisé pour atteindre vos objectifs tout en garantissant votre progression."
                },
                { 
                  step: "03", 
                  title: "Réussite", 
                  desc: "Évoluez et réalisez vos ambitions sans limite. Votre succès est notre mission."
                }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="card-hover relative p-8 bg-[#252952]/80 backdrop-blur-sm rounded-2xl border border-primary/10 hover:border-primary/40 text-center group"
                >
                  {/* Numéro */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-primary-light to-primary rounded-full flex items-center justify-center text-[#1b1e3f] font-extrabold text-lg shadow-lg z-10">
                    {item.step}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 mt-4 text-white group-hover:text-primary-light transition-colors">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* L'esprit LLAS Formation */}
        <section className="py-24 bg-[#1b1e3f] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]"></div>
          </div>
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Texte gauche */}
              <div className="relative">
                <div className="relative bg-gradient-to-br from-[#252952] to-[#1b1e3f] rounded-3xl p-8 border border-primary/20">
                  <h3 className="text-2xl font-bold text-white mb-4">Être un apprenant LLAS Formation</h3>
                  <p className="text-white/70 leading-relaxed mb-6">
                    C&apos;est avant tout un état d&apos;esprit, un mode de vie à adopter à chaque instant. 
                    C&apos;est un sentiment d&apos;appartenance à une communauté avec des valeurs communes qui font sens.
                  </p>
                  <p className="text-white/70 leading-relaxed">
                    C&apos;est vouloir réussir aussi bien personnellement que professionnellement, 
                    en se donnant les moyens et en ne reculant devant aucun obstacle.
                  </p>
                </div>
                
                {/* Citation */}
                <div className="mt-8 bg-gradient-to-r from-primary/20 to-transparent p-6 rounded-xl border-l-4 border-primary-light">
                  <p className="text-lg text-white italic">
                    &quot;Chacun d&apos;entre nous possède un potentiel et une envie de réussir. 
                    Mon objectif est de vous <span className="text-primary-light font-bold">FORMER</span> et 
                    vous <span className="text-primary-light font-bold">ACCOMPAGNER</span> vers le succès.&quot;
                  </p>
                  <p className="text-primary-light font-semibold mt-3">— LLAS Formation</p>
                </div>
              </div>

              {/* Texte droite */}
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                  <span className="text-primary-light text-sm font-semibold">Notre ADN</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6">
                  <span className="text-white">L&apos;esprit </span>
                  <span className="text-primary-light">LLAS Formation</span>
                </h2>
                <p className="text-xl text-white/80 mb-8 leading-relaxed">
                  LLAS Formation, c&apos;est plus qu&apos;une simple formation. C&apos;est une <span className="text-primary-light font-semibold">transformation complète</span>.
                </p>
                <p className="text-lg text-white/60 mb-8 leading-relaxed">
                  En échange de votre engagement, nous vous proposons d&apos;acquérir des compétences 
                  concrètes pour développer vos connaissances et devenir une meilleure version de vous-même.
                </p>
                
                {/* Points clés */}
                <div className="space-y-4">
                  {[
                    "Vous FORMER aux meilleures techniques",
                    "Vous ACCOMPAGNER au quotidien",
                    "Vous permettre de PROGRESSER",
                    "Vous aider à VOUS ÉPANOUIR"
                  ].map((point, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="w-6 h-6 bg-gradient-to-r from-primary-light to-primary rounded-full flex items-center justify-center text-[#1b1e3f] text-sm font-bold">✓</span>
                      <span className="text-white/80">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Profil idéal - Pour qui ? */}
        <section className="py-24 bg-gradient-to-b from-[#1b1e3f] to-[#252952] relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                <span className="text-primary-light text-sm font-semibold">Pour qui ?</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                <span className="text-white">Quel est le profil de </span>
                <span className="text-primary-light">nos apprenants ?</span>
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Des qualités essentielles pour réussir votre transformation
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                { title: "Ambitieux", desc: "Le goût du challenge" },
                { title: "Déterminé", desc: "100% focus objectifs" },
                { title: "Épanoui", desc: "Prend du plaisir" },
                { title: "Réfléchi", desc: "Analyse et progresse" },
                { title: "Investi", desc: "Se donne à fond" },
                { title: "Expert", desc: "Maîtrise son domaine" }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="card-hover p-6 bg-[#252952]/50 backdrop-blur-sm rounded-2xl border border-primary/10 hover:border-primary/40 text-center group"
                >
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-primary-light to-primary rounded-full flex items-center justify-center">
                    <span className="text-[#1b1e3f] font-bold text-lg">{index + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-white group-hover:text-primary-light transition-colors">{item.title}</h3>
                  <p className="text-white/50 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Message important */}
            <div className="mt-16 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 p-8 rounded-2xl border border-primary/30 text-center">
              <p className="text-xl text-white font-semibold mb-2">
                « Peu importe votre expérience, votre diplôme ou votre âge. »
              </p>
              <p className="text-white/70">
                Seule votre <span className="text-primary-light font-bold">personnalité</span> et votre <span className="text-primary-light font-bold">envie</span> sont prises en compte.
              </p>
            </div>
          </div>
        </section>

        {/* Nos domaines de formation */}
        <section className="py-24 bg-[#252952] relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                <span className="text-primary-light text-sm font-semibold">Nos expertises</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                <span className="text-white">Nos domaines de </span>
                <span className="text-primary-light">formation</span>
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Des compétences essentielles pour réussir dans le monde professionnel d&apos;aujourd&apos;hui
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                { title: "Marketing digital", desc: "Stratégie digitale & réseaux sociaux" },
                { title: "Vente & prospection", desc: "Techniques de vente & négociation" },
                { title: "Leadership & management", desc: "Diriger et motiver une équipe" },
                { title: "Communication", desc: "Prise de parole & présentation" },
                { title: "Entrepreneuriat", desc: "Lancer et structurer son activité" },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="card-hover group relative p-8 bg-[#1b1e3f]/80 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-primary/30 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary-light"></div>
                  <h3 className="text-xl font-bold text-white group-hover:text-primary-light transition-colors mb-2">{item.title}</h3>
                  <p className="text-white/50">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <Link
                href="/formations"
                className="btn-serge inline-flex items-center justify-center gap-2 group"
              >
                <span>Voir toutes les formations</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Comment nous rejoindre */}
        <section className="py-24 bg-gradient-to-b from-[#252952] to-[#1b1e3f] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-primary/10 via-transparent to-transparent rounded-full blur-[100px]"></div>
          </div>
          
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                <span className="text-primary-light text-sm font-semibold">Rejoignez-nous</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                <span className="text-white">Comment </span>
                <span className="text-primary-light">nous rejoindre ?</span>
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Vous partagez la même vision et souhaitez transformer votre carrière ?
              </p>
            </div>

            <div className="bg-[#252952]/80 backdrop-blur-sm rounded-3xl p-10 border border-primary/20">
              <div className="text-center mb-10">
                <p className="text-xl text-white mb-4">
                  Notre sélection est basée sur deux critères primordiaux :
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <span className="bg-gradient-to-r from-primary-light to-primary text-[#1b1e3f] px-6 py-3 rounded-full font-bold text-lg">
                    Votre AMBITION
                  </span>
                  <span className="bg-gradient-to-r from-primary to-primary-light text-[#1b1e3f] px-6 py-3 rounded-full font-bold text-lg">
                    Votre MOTIVATION
                  </span>
                </div>
              </div>

              <p className="text-center text-white/70 mb-8 max-w-2xl mx-auto">
                Chez LLAS Formation, c&apos;est avant tout une <span className="text-white font-semibold">personnalité</span> et 
                une <span className="text-white font-semibold">envie de se dépasser</span> jour après jour que nous recherchons, 
                peu importe votre diplôme ou votre expérience.
              </p>

              <p className="text-center text-white/70 mb-10 max-w-2xl mx-auto">
                Nous voulons avant tout quelqu&apos;un qui veut <span className="text-primary-light font-bold">prendre sa vie en main</span> pour 
                le former et l&apos;accompagner vers la réussite.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="btn-serge inline-flex items-center justify-center gap-2 text-lg pulse-green"
                >
                  <span>Candidater maintenant</span>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/formations"
                  className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold text-center hover:bg-white/10 hover:border-white/50 transition-all duration-300"
                >
                  Voir les formations
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section Témoignages - À activer quand on aura des avis
        <section className="py-24 bg-[#1b1e3f] relative overflow-hidden">
          ...
        </section>
        */}

        {/* CTA Final */}
        <section className="py-24 bg-gradient-to-b from-[#1b1e3f] to-[#252952] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary/20 via-primary-light/10 to-primary/20 rounded-full blur-[100px]"></div>
          </div>
          
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-white">
              Prêt à atteindre de <span className="text-primary-light">nouveaux sommets</span> ?
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Rejoignez-nous dès maintenant et transformez votre avenir professionnel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-serge inline-flex items-center justify-center gap-2 text-lg pulse-green"
              >
                <span>Commencer maintenant</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/formations"
                className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold text-center hover:bg-white/10 hover:border-white/50 transition-all duration-300"
              >
                Explorer les formations
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
