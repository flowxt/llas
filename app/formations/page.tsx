import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Formations() {
  const formations = [
    {
      icon: "💻",
      title: "Formation Marketing Digital",
      subtitle: "Devenez autonome",
      description: "Apprenez à :",
      points: [
        "Construire une stratégie digitale efficace",
        "Utiliser les réseaux sociaux pour attirer des clients",
        "Comprendre le SEO et les bases de Google",
        "Créer du contenu impactant"
      ],
      badges: ["Accessible débutants", "Présentiel / Distanciel"],
      color: "from-primary to-primary-light"
    },
    {
      icon: "🤝",
      title: "Formation Vente & Prospection",
      subtitle: "Devenez performant",
      description: "Vous apprendrez à :",
      points: [
        "Approcher un client avec assurance",
        "Structurer un argumentaire convaincant",
        "Gérer les objections",
        "Transformer plus de prospects en clients"
      ],
      badges: ["Idéal pour commerciaux, entrepreneurs, freelances"],
      color: "from-accent-orange to-accent-orange-dark"
    },
    {
      icon: "🎤",
      title: "Formation Communication & Prise de parole",
      subtitle: "Gagnez en assurance",
      description: "Objectifs :",
      points: [
        "Gagner en aisance",
        "Structurer une intervention",
        "Parler devant un groupe",
        "Développer sa présence"
      ],
      badges: ["Présentiel recommandé", "Tous niveaux"],
      color: "from-primary to-primary-light"
    },
    {
      icon: "👥",
      title: "Formation Leadership & Management",
      subtitle: "Dirigez avec efficacité",
      description: "Pour ceux qui veulent :",
      points: [
        "Diriger une équipe",
        "Motiver et responsabiliser",
        "Déléguer efficacement",
        "Gérer les situations difficiles"
      ],
      badges: ["Managers et dirigeants", "Cas pratiques"],
      color: "from-accent-orange to-accent-orange-dark"
    },
    {
      icon: "🚀",
      title: "Formation Entrepreneur / Indépendant",
      subtitle: "Lancez votre activité",
      description: "Apprenez à :",
      points: [
        "Construire votre offre",
        "Trouver vos premiers clients",
        "Structurer votre activité",
        "Mettre en place un plan d'action clair"
      ],
      badges: ["Idéal en début d'activité", "Accompagnement personnalisé"],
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
            <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-10 right-20 w-80 h-80 bg-accent-orange/10 rounded-full blur-[100px]"></div>
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-primary-light rounded-full animate-pulse"></span>
              <span className="text-primary-light text-sm font-semibold">Catalogue complet</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="text-white">Nos </span>
              <span className="animated-gradient-text">formations</span>
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Des formations concrètes et pratiques pour booster vos compétences et transformer votre carrière
            </p>
          </div>
        </section>

        {/* Liste des formations */}
        <section className="py-20 bg-gradient-to-b from-[#1b1e3f] to-[#252952]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {formations.map((formation, index) => (
                <div
                  key={index}
                  className="card-hover bg-[#252952]/80 backdrop-blur-sm rounded-2xl border border-primary/10 hover:border-primary/40 p-8 overflow-hidden relative group"
                >
                  {/* Barre de couleur */}
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${formation.color}`}></div>
                  
                  <div className="flex flex-col lg:flex-row items-start gap-6">
                    <div className="text-6xl group-hover:scale-110 transition-transform duration-300">{formation.icon}</div>
                    <div className="flex-1">
                      <h2 className="text-2xl lg:text-3xl font-extrabold text-white mb-2 group-hover:text-primary-light transition-colors">
                        {formation.title}
                      </h2>
                      <p className="text-lg text-primary-light font-semibold mb-4">
                        {formation.subtitle}
                      </p>
                      <p className="text-base font-semibold text-white/90 mb-4">
                        {formation.description}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {formation.points.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-primary-light font-bold mt-0.5">✓</span>
                            <span className="text-white/70">{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {formation.badges.map((badge, idx) => (
                          <span
                            key={idx}
                            className="bg-primary/10 text-primary-light border border-primary/30 px-4 py-2 rounded-full text-sm font-semibold"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="lg:self-center">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-light to-primary text-[#1b1e3f] px-6 py-3 rounded-lg font-bold text-sm hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 group/btn"
                      >
                        <span>En savoir plus</span>
                        <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-[#1b1e3f] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-primary/20 via-primary-light/10 to-accent-orange/10 rounded-full blur-[100px]"></div>
          </div>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
              Prêt à vous lancer ?
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Contactez-moi pour discuter de vos besoins et trouver la formation qui vous correspond
            </p>
            <Link
              href="/contact"
              className="btn-serge inline-flex items-center justify-center gap-2 text-lg pulse-green"
            >
              <span>Envoyer une demande de formation</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
