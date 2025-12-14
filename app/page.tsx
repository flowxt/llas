import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#1b1e3f]">
        {/* Hero Section - Design spectaculaire centré */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden hero-pattern">
          {/* Effet de lumière verte animée */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary-light/15 rounded-full blur-[120px]"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-orange/5 rounded-full blur-[180px]"></div>
          </div>
          
          {/* Grille décorative */}
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: `linear-gradient(rgba(0,170,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,170,0,0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>

          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-5 py-2.5 mb-8">
              <span className="w-2 h-2 bg-primary-light rounded-full animate-pulse"></span>
              <span className="text-primary-light text-sm font-semibold">Formation professionnelle certifiée</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-[1.1]">
              <span className="text-white text-shadow block">Développez vos</span>
              <span className="animated-gradient-text block mt-2">compétences</span>
            </h1>
            
            <p className="text-xl sm:text-2xl md:text-3xl mb-6 font-semibold text-white/90 max-w-3xl mx-auto">
              Transformez votre avenir professionnel.
            </p>
            
            <p className="text-base sm:text-lg md:text-xl mb-10 text-white/60 leading-relaxed max-w-2xl mx-auto">
              Je vous accompagne pas à pas dans votre montée en compétences. 
              Des formations pratiques, directes et efficaces pour atteindre vos objectifs.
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
            <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-primary-light">500+</div>
                <div className="text-sm text-white/50 mt-1">Personnes formées</div>
              </div>
              <div className="text-center border-x border-white/10 px-4">
                <div className="text-3xl sm:text-4xl font-extrabold text-primary-light">98%</div>
                <div className="text-sm text-white/50 mt-1">Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-primary-light">15+</div>
                <div className="text-sm text-white/50 mt-1">Ans d&apos;expérience</div>
              </div>
            </div>
          </div>

        </section>

        {/* Pourquoi choisir section */}
        <section className="py-24 bg-gradient-to-b from-[#1b1e3f] via-[#252952] to-[#1b1e3f] relative overflow-hidden">
          {/* Décoration */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                <span className="text-white">Pourquoi choisir </span>
                <span className="text-primary-light">Serge Formation</span>
                <span className="text-white"> ?</span>
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Une approche unique centrée sur vos besoins réels et des résultats concrets
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "📚", title: "Pratique", desc: "Des formations basées sur des situations réelles et applicables immédiatement" },
                { icon: "👤", title: "Personnalisé", desc: "Un accompagnement adapté à votre niveau et vos objectifs spécifiques" },
                { icon: "🎯", title: "Résultats", desc: "Des méthodes éprouvées orientées performance et progression mesurable" },
                { icon: "💪", title: "Expérience", desc: "15+ ans d'expertise terrain pour vous transmettre le meilleur" }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="card-hover p-8 bg-[#252952]/50 backdrop-blur-sm rounded-2xl border border-primary/10 hover:border-primary/40 group"
                >
                  <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary-light transition-colors">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Domaines de formation */}
        <section className="py-24 bg-[#1b1e3f] relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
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
                { title: "Marketing digital", icon: "🚀", color: "from-primary to-primary-light" },
                { title: "Vente & prospection", icon: "💼", color: "from-accent-orange to-accent-orange-dark" },
                { title: "Leadership & management", icon: "👑", color: "from-primary to-primary-light" },
                { title: "Communication & prise de parole", icon: "🎤", color: "from-accent-orange to-accent-orange-dark" },
                { title: "Stratégie & entrepreneuriat", icon: "📈", color: "from-primary to-primary-light" },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="card-hover group relative p-6 bg-gradient-to-br from-[#252952] to-[#1b1e3f] rounded-2xl border border-white/5 hover:border-primary/30 overflow-hidden"
                >
                  <div className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${item.color}`}></div>
                  <div className="flex items-center gap-4">
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                    <h3 className="text-lg font-bold text-white group-hover:text-primary-light transition-colors">{item.title}</h3>
                  </div>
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

        {/* Témoignages */}
        <section className="py-24 bg-gradient-to-b from-[#1b1e3f] to-[#252952] relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 right-20 text-[200px] font-bold text-primary">&quot;</div>
          </div>
          
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                <span className="text-white">Ce que disent </span>
                <span className="text-primary-light">nos apprenants</span>
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Des témoignages authentiques de professionnels transformés
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { quote: "Une formation claire, efficace et appliquée. J'ai enfin compris comment structurer mon marketing et les résultats sont au rendez-vous !", author: "Marie", role: "Entrepreneure", rating: 5 },
                { quote: "Serge sait transmettre avec simplicité. J'ai gagné en confiance et en compétences. Je recommande à 100% !", author: "Julien", role: "Commercial", rating: 5 }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="card-hover p-8 bg-[#252952]/80 backdrop-blur-sm rounded-2xl border border-primary/20 hover:border-primary/50"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(item.rating)].map((_, i) => (
                      <span key={i} className="text-accent-orange text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-lg text-white/90 mb-6 italic leading-relaxed">
                    &quot;{item.quote}&quot;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-light to-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {item.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white">{item.author}</p>
                      <p className="text-primary-light text-sm">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link
                href="/temoignages"
                className="inline-flex items-center gap-2 text-primary-light font-semibold hover:text-white transition-colors group"
              >
                <span>Voir tous les témoignages</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-24 bg-[#1b1e3f] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary/20 via-primary-light/10 to-accent-orange/10 rounded-full blur-[100px]"></div>
          </div>
          
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-white">
              Prêt à développer vos compétences ?
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Contactez-moi dès maintenant pour discuter de votre projet de formation et trouver la solution adaptée à vos besoins.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-serge inline-flex items-center justify-center gap-2 text-lg pulse-green"
              >
                <span>Prendre rendez-vous</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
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
