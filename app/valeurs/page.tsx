import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Valeurs() {
  const valeurs = [
    {
      icon: "🏆",
      title: "Excellence",
      description: "Des contenus d'une grande qualité, pensés pour être directement utilisables.",
      color: "from-primary to-primary-light"
    },
    {
      icon: "💎",
      title: "Authenticité",
      description: "Pas de superflu, pas de jargon : une formation claire, humaine et vraie.",
      color: "from-accent-orange to-accent-orange-dark"
    },
    {
      icon: "🤝",
      title: "Engagement",
      description: "Votre réussite est ma priorité. Je m'investis réellement à chaque étape.",
      color: "from-primary to-primary-light"
    },
    {
      icon: "❤️",
      title: "Partage",
      description: "Je transmets mon expérience terrain avec sincérité et pédagogie.",
      color: "from-accent-orange to-accent-orange-dark"
    },
    {
      icon: "🔄",
      title: "Adaptabilité",
      description: "Formations individuelles, en groupe, en présentiel ou en ligne.",
      color: "from-primary to-primary-light"
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#1b1e3f]">
        {/* Hero Section */}
        <section className="relative bg-[#1b1e3f] text-white py-20 overflow-hidden hero-pattern">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-primary-light rounded-full animate-pulse"></span>
              <span className="text-primary-light text-sm font-semibold">Notre ADN</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="text-white">Ce qui nous </span>
              <span className="text-primary-light">différencie</span>
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Des valeurs fortes au service de votre réussite professionnelle
            </p>
          </div>
        </section>

        {/* Les valeurs */}
        <section className="py-20 bg-gradient-to-b from-[#1b1e3f] to-[#252952]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {valeurs.map((valeur, index) => (
                <div
                  key={index}
                  className={`card-hover relative bg-[#252952]/80 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/40 overflow-hidden ${index === 4 ? 'lg:col-start-2' : ''}`}
                >
                  {/* Barre de couleur */}
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${valeur.color}`}></div>
                  
                  <div className="text-5xl mb-6">{valeur.icon}</div>
                  <h2 className="text-2xl font-extrabold text-white mb-4">
                    {valeur.title}
                  </h2>
                  <p className="text-white/70 leading-relaxed">
                    {valeur.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Notre promesse */}
        <section className="py-20 bg-[#252952]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-sm p-10 md:p-12 rounded-2xl border-l-4 border-primary-light">
              <h2 className="text-3xl font-extrabold text-white mb-6 text-center">
                Notre promesse
              </h2>
              <p className="text-xl text-white mb-6 text-center leading-relaxed">
                Chez Serge Formation, nous nous engageons à vous offrir bien plus qu&apos;une 
                simple formation : une véritable <span className="font-bold text-primary-light">
                expérience de transformation professionnelle</span>.
              </p>
              <p className="text-lg text-white/70 text-center leading-relaxed">
                Chaque formation est pensée pour vous apporter des résultats concrets, 
                mesurables et durables. Votre succès est notre récompense.
              </p>
            </div>
          </div>
        </section>

        {/* Pourquoi ces valeurs */}
        <section className="py-20 bg-gradient-to-b from-[#252952] to-[#1b1e3f]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-white mb-12">
              Pourquoi ces <span className="text-primary-light">valeurs</span> sont importantes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card-hover bg-[#252952]/50 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30">
                <h3 className="text-xl font-bold text-primary-light mb-4">
                  Pour vous
                </h3>
                <p className="text-white/70 leading-relaxed">
                  Ces valeurs garantissent une expérience de formation de qualité, 
                  où vous êtes au centre de nos préoccupations. Vous bénéficiez 
                  d&apos;un accompagnement authentique et personnalisé.
                </p>
              </div>
              <div className="card-hover bg-[#252952]/50 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30">
                <h3 className="text-xl font-bold text-primary-light mb-4">
                  Pour votre réussite
                </h3>
                <p className="text-white/70 leading-relaxed">
                  L&apos;excellence et l&apos;engagement que nous mettons dans chaque formation 
                  maximisent vos chances de succès et accélèrent votre progression 
                  professionnelle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-[#1b1e3f] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-primary/20 via-primary-light/10 to-accent-orange/10 rounded-full blur-[100px]"></div>
          </div>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
              Prêt à vivre l&apos;expérience Serge Formation ?
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Découvrez comment nos valeurs se traduisent dans nos formations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/formations"
                className="btn-serge inline-flex items-center justify-center gap-2"
              >
                <span>Nos formations</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="bg-transparent border-2 border-primary text-primary-light px-8 py-4 rounded-xl font-bold text-center hover:bg-primary/10 transition-all duration-300"
              >
                Contactez-nous
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
