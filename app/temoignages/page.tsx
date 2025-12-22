import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Temoignages() {
  const temoignages = [
    {
      nom: "Sophie",
      role: "Entrepreneure",
      texte: "LLAS m'a redonné confiance dans mes capacités. Sa méthode est simple et efficace. Je recommande à 100% !",
      note: 5
    },
    {
      nom: "Marc",
      role: "Manager",
      texte: "Un formateur humain et très pédagogue. J'ai aimé chaque session et j'ai pu appliquer immédiatement ce que j'ai appris.",
      note: 5
    },
    {
      nom: "Dalila",
      role: "Commerciale",
      texte: "J'ai appliqué ce qu'il m'a appris dès le lendemain. Les résultats ont été immédiats !",
      note: 5
    },
    {
      nom: "Marie",
      role: "Entrepreneure",
      texte: "Une formation claire, efficace et appliquée. J'ai enfin compris comment structurer mon marketing.",
      note: 5
    },
    {
      nom: "Julien",
      role: "Commercial",
      texte: "LLAS sait transmettre avec simplicité. J'ai gagné en confiance et en compétences.",
      note: 5
    },
    {
      nom: "Laura",
      role: "Freelance",
      texte: "Des outils concrets et un accompagnement personnalisé. Je recommande vivement !",
      note: 5
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#1b1e3f]">
        {/* Hero Section */}
        <section className="relative bg-[#1b1e3f] text-white py-20 overflow-hidden hero-pattern">
          <div className="absolute inset-0">
            <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-primary-light rounded-full animate-pulse"></span>
              <span className="text-primary-light text-sm font-semibold">Avis vérifiés</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="text-white">Ce que disent </span>
              <span className="text-primary-light">nos apprenants</span>
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Des témoignages authentiques de professionnels qui ont transformé leur carrière
            </p>
          </div>
        </section>

        {/* Statistiques */}
        <section className="py-12 bg-gradient-to-b from-[#1b1e3f] to-[#252952]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { value: "98%", label: "Satisfaction", sublabel: "Taux de satisfaction moyen" },
                { value: "500+", label: "Apprenants", sublabel: "Professionnels formés" },
                { value: "5★", label: "Note moyenne", sublabel: "Évaluation des formations" }
              ].map((stat, index) => (
                <div key={index} className="card-hover p-8 text-center bg-[#252952]/80 backdrop-blur-sm rounded-2xl border border-primary/10 hover:border-primary/40">
                  <div className="text-5xl font-extrabold text-primary-light mb-2">{stat.value}</div>
                  <p className="text-xl text-white font-semibold">{stat.label}</p>
                  <p className="text-white/50 text-sm">{stat.sublabel}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Témoignages */}
        <section className="py-20 bg-[#252952]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {temoignages.map((temoignage, index) => (
                <div
                  key={index}
                  className="card-hover bg-[#1b1e3f]/80 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/40"
                >
                  {/* Étoiles */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(temoignage.note)].map((_, i) => (
                      <span key={i} className="text-accent-orange text-xl">★</span>
                    ))}
                  </div>
                  
                  {/* Texte */}
                  <p className="text-white/90 text-lg mb-6 italic leading-relaxed">
                    &quot;{temoignage.texte}&quot;
                  </p>
                  
                  {/* Auteur */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-light to-primary rounded-full flex items-center justify-center text-[#1b1e3f] font-bold text-lg">
                      {temoignage.nom.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-white">{temoignage.nom}</p>
                      <p className="text-primary-light text-sm">{temoignage.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Citation inspirante */}
        <section className="py-20 bg-gradient-to-b from-[#252952] to-[#1b1e3f]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-sm p-10 md:p-12 rounded-2xl text-center border-l-4 border-primary-light relative overflow-hidden">
              <div className="absolute top-4 left-8 text-8xl text-primary/20 font-serif">&quot;</div>
              <p className="text-2xl md:text-3xl text-white font-bold italic mb-4 relative z-10">
                La meilleure publicité, c&apos;est la satisfaction de nos apprenants
              </p>
              <p className="text-lg text-primary-light relative z-10">
                — LLAS Formation
              </p>
            </div>
          </div>
        </section>

        {/* Pourquoi nous faire confiance */}
        <section className="py-20 bg-[#1b1e3f]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-white mb-12">
              Pourquoi nous <span className="text-primary-light">faire confiance</span> ?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Résultats concrets", desc: "Nos apprenants appliquent immédiatement ce qu'ils apprennent et voient des résultats tangibles" },
                { title: "Approche personnalisée", desc: "Chaque formation est adaptée aux besoins spécifiques de chaque apprenant" },
                { title: "Expérience terrain", desc: "Des formations basées sur une vraie expérience professionnelle, pas seulement de la théorie" },
                { title: "Suivi post-formation", desc: "L'accompagnement ne s'arrête pas à la fin de la formation, je reste disponible pour vous guider" }
              ].map((item, index) => (
                <div key={index} className="card-hover flex items-start gap-4 bg-[#252952]/50 backdrop-blur-sm p-6 rounded-xl border border-primary/10 hover:border-primary/30">
                  <div className="w-10 h-10 flex-shrink-0 bg-gradient-to-br from-primary-light to-primary rounded-full flex items-center justify-center text-[#1b1e3f] font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary-light mb-2">{item.title}</h3>
                    <p className="text-white/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-gradient-to-b from-[#1b1e3f] to-[#252952] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-primary/20 via-primary-light/10 to-primary/20 rounded-full blur-[100px]"></div>
          </div>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
              À votre tour de réussir !
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Rejoignez nos apprenants satisfaits et transformez votre carrière
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/formations"
                className="btn-serge inline-flex items-center justify-center gap-2"
              >
                <span>Découvrir les formations</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="bg-transparent border-2 border-primary text-primary-light px-8 py-4 rounded-xl font-bold text-center hover:bg-primary/10 transition-all duration-300"
              >
                Me contacter
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
