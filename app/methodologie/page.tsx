import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Methodologie() {
  const steps = [
    {
      number: "01",
      title: "Analyse de vos besoins",
      description: "On échange pour identifier vos objectifs, votre niveau actuel et vos attentes."
    },
    {
      number: "02",
      title: "Un programme sur-mesure",
      description: "Chaque formation est adaptée à votre rythme et à votre profil."
    },
    {
      number: "03",
      title: "Apprentissage actif",
      description: "Alternance de théorie simple + d'exercices concrets."
    },
    {
      number: "04",
      title: "Accompagnement continu",
      description: "Je reste disponible pendant et après la formation pour vous guider."
    },
    {
      number: "05",
      title: "Évaluation & Attestation",
      description: "Vous repartez avec une attestation et surtout des compétences réelles."
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#1b1e3f]">
        {/* Hero Section */}
        <section className="relative bg-[#1b1e3f] text-white py-20 overflow-hidden hero-pattern">
          <div className="absolute inset-0">
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-primary-light rounded-full animate-pulse"></span>
              <span className="text-primary-light text-sm font-semibold">Processus éprouvé</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="text-white">Notre </span>
              <span className="text-primary-light">méthode pédagogique</span>
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Un processus en 5 étapes pour garantir votre réussite et votre progression
            </p>
          </div>
        </section>

        {/* Les 5 étapes */}
        <section className="py-20 bg-gradient-to-b from-[#1b1e3f] to-[#252952]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="relative">
              {/* Ligne verticale */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary-light to-primary hidden md:block"></div>
              
              <div className="space-y-8">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className="card-hover relative flex items-start gap-6 md:gap-8"
                  >
                    {/* Numéro */}
                    <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary-light to-primary rounded-2xl flex items-center justify-center text-[#1b1e3f] font-extrabold text-xl shadow-lg">
                      {step.number}
                    </div>
                    
                    {/* Contenu */}
                    <div className="flex-1 bg-[#252952]/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all">
                      <h2 className="text-xl md:text-2xl font-extrabold text-white mb-3">
                        {step.title}
                      </h2>
                      <p className="text-base md:text-lg text-white/70 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Principes pédagogiques */}
        <section className="py-20 bg-[#252952]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-white mb-12">
              Nos <span className="text-primary-light">principes</span> pédagogiques
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Orienté résultat", desc: "Chaque module est conçu pour vous apporter des compétences directement utilisables" },
                { title: "Approche pragmatique", desc: "Moins de théorie, plus de pratique. Apprenez en faisant" },
                { title: "Suivi personnalisé", desc: "Parce que chaque apprenant est différent, j'adapte ma pédagogie à vos besoins" }
              ].map((item, index) => (
                <div key={index} className="card-hover text-center p-8 bg-[#1b1e3f]/50 backdrop-blur-sm rounded-2xl border border-primary/10 hover:border-primary/40">
                  <div className="w-14 h-14 mx-auto mb-6 bg-gradient-to-br from-primary-light to-primary rounded-full flex items-center justify-center">
                    <span className="text-[#1b1e3f] font-bold text-xl">{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary-light mb-4">{item.title}</h3>
                  <p className="text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-gradient-to-b from-[#252952] to-[#1b1e3f] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-primary/20 via-primary-light/10 to-primary/20 rounded-full blur-[100px]"></div>
          </div>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
              Prêt à commencer votre formation ?
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Découvrez nos formations et choisissez celle qui correspond à vos objectifs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/formations"
                className="btn-serge inline-flex items-center justify-center gap-2"
              >
                <span>Voir les formations</span>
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
