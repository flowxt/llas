import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Valeurs() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#1b1e3f]">
        {/* Hero Section */}
        <section className="relative bg-[#1b1e3f] text-white py-24 overflow-hidden hero-pattern">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-5 py-2.5 mb-8">
              <span className="text-primary-light text-sm font-semibold tracking-wide uppercase">Notre manifeste</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold mb-6">
              <span className="text-white">Nos </span>
              <span className="text-primary-light">Valeurs</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              LLAS Formation, c&apos;est avant tout une entreprise ancrée dans son environnement, 
              qui partage des <span className="text-primary-light font-semibold">valeurs qui ont du sens</span> !
            </p>
          </div>
        </section>

        {/* Qui sommes-nous - Manifeste */}
        <section className="py-20 bg-gradient-to-b from-[#1b1e3f] to-[#252952]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="bg-[#252952]/80 backdrop-blur-sm p-10 md:p-12 rounded-3xl border border-primary/20 relative overflow-hidden">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                <span className="text-primary-light text-sm font-semibold">Notre manifeste</span>
              </div>
              
              <h2 className="text-3xl font-extrabold text-white mb-6">
                Qui sommes-nous ?
              </h2>
              
              <p className="text-lg text-white/80 leading-relaxed mb-6">
                Nous sommes une entreprise spécialisée dans la <span className="text-primary-light font-bold">formation professionnelle</span> auprès 
                de particuliers et d&apos;entreprises. Notre but est de représenter l&apos;<span className="text-primary-light font-bold">excellence</span> en 
                matière de développement des compétences ainsi que d&apos;offrir des <span className="text-primary-light font-bold">perspectives d&apos;évolution</span> à 
                l&apos;ensemble de nos apprenants.
              </p>
              
              <p className="text-lg text-white/70 leading-relaxed">
                Toutefois en dehors de l&apos;activité même de LLAS Formation, nous souhaitons 
                <span className="text-white font-semibold"> transmettre et partager des valeurs</span> pour lesquelles nous nous battons 
                au quotidien et qui sont à nos yeux l&apos;ADN de notre entreprise.
              </p>
            </div>
          </div>
        </section>

        {/* Valeur 1 : Égalité */}
        <section className="py-20 bg-[#252952]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                  <span className="text-primary-light text-sm font-semibold">Valeur fondamentale</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6">
                  Égalité<span className="text-primary-light">.</span>
                </h2>
              </div>
              <div className="space-y-6">
                <div className="card-hover bg-[#1b1e3f]/80 p-6 rounded-2xl border border-primary/10 hover:border-primary/40">
                  <h3 className="text-xl font-bold text-primary-light mb-3">Réussite</h3>
                  <p className="text-white/70 leading-relaxed">
                    Nous souhaitons offrir l&apos;égalité des chances et de la réussite à tous nos 
                    apprenants qui rejoignent notre programme.
                  </p>
                </div>
                <div className="card-hover bg-[#1b1e3f]/80 p-6 rounded-2xl border border-primary/10 hover:border-primary/40">
                  <h3 className="text-xl font-bold text-primary-light mb-3">Droits</h3>
                  <p className="text-white/70 leading-relaxed">
                    Cela se traduit par les mêmes droits de formation, d&apos;accompagnement, 
                    de perspectives d&apos;évolution. En nous rejoignant, vous acquérez les mêmes 
                    opportunités et les mêmes outils pour atteindre le succès.
                  </p>
                </div>
                <div className="card-hover bg-[#1b1e3f]/80 p-6 rounded-2xl border border-primary/10 hover:border-primary/40">
                  <h3 className="text-xl font-bold text-primary-light mb-3">Ambition</h3>
                  <p className="text-white/70 leading-relaxed">
                    Peu importe votre expérience, votre diplôme, votre âge. Nous luttons jour 
                    après jour contre les discriminations, seule votre personnalité et votre 
                    envie sont prises en compte.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Valeur 2 : Éthique */}
        <section className="py-20 bg-gradient-to-b from-[#252952] to-[#1b1e3f]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="bg-[#252952]/80 backdrop-blur-sm p-8 rounded-3xl border border-primary/20 hover:border-primary/40 transition-all">
                  <p className="text-lg text-white/80 leading-relaxed mb-6">
                    L&apos;image de notre entreprise est essentielle pour se développer et perdurer dans le temps. 
                    C&apos;est pourquoi nous voulons mettre en avant l&apos;<span className="text-primary-light font-bold">éthique</span> et 
                    le <span className="text-primary-light font-bold">professionnalisme</span> de nos formations.
                  </p>
                  <p className="text-lg text-white/70 leading-relaxed mb-6">
                    Nous n&apos;avons pas de limites. Nous visons toujours plus haut et ferons de 
                    LLAS Formation la <span className="text-white font-semibold">référence de l&apos;excellence</span>.
                  </p>
                  <p className="text-lg text-white/70 leading-relaxed">
                    Nous souhaitons que nos apprenants deviennent des <span className="text-primary-light font-bold">ambassadeurs</span> de 
                    notre vision et de nos valeurs et qu&apos;ils puissent les partager au plus grand nombre.
                  </p>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                  <span className="text-primary-light text-sm font-semibold">Notre engagement</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6">
                  Éthique<span className="text-primary-light">.</span>
                </h2>
                <p className="text-white/60 text-lg">
                  Nous voulons grandir ensemble, s&apos;épanouir personnellement et professionnellement 
                  et atteindre le succès et la réussite par le travail.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Valeur 3 : Ambition */}
        <section className="py-20 bg-[#1b1e3f]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                  <span className="text-primary-light text-sm font-semibold">Notre moteur</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6">
                  Ambition<span className="text-primary-light">.</span>
                </h2>
                <p className="text-white/60 text-lg mb-6">
                  Chaque formation est conçue pour que vous puissiez atteindre vos objectifs 
                  et dépasser vos propres limites.
                </p>
              </div>
              <div>
                <div className="bg-gradient-to-br from-primary/20 to-primary/5 p-8 rounded-3xl border-l-4 border-primary-light">
                  <p className="text-lg text-white/80 leading-relaxed mb-6">
                    En effet, nous mettons tout en œuvre pour que la formation proposée 
                    <span className="text-primary-light font-bold"> respecte nos valeurs</span> et soit un réel 
                    <span className="text-primary-light font-bold"> gage de qualité</span> pour nos apprenants.
                  </p>
                  <p className="text-lg text-white/70 leading-relaxed">
                    C&apos;est pourquoi chaque formation est suivie et respecte une charte afin de 
                    rassurer nos apprenants et de développer notre expertise jour après jour.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Les 5 valeurs en résumé */}
        <section className="py-20 bg-gradient-to-b from-[#1b1e3f] to-[#252952]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                <span className="text-white">Nos </span>
                <span className="text-primary-light">5 piliers</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { title: "Excellence", desc: "Contenus de haute qualité" },
                { title: "Authenticité", desc: "Formation claire et vraie" },
                { title: "Engagement", desc: "Votre réussite prioritaire" },
                { title: "Partage", desc: "Transmission sincère" },
                { title: "Adaptabilité", desc: "Formations sur-mesure" }
              ].map((valeur, index) => (
                <div
                  key={index}
                  className="card-hover relative bg-[#252952]/80 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/40 text-center group"
                >
                  {/* Barre de couleur */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary-light rounded-t-2xl"></div>
                  
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-primary-light to-primary rounded-full flex items-center justify-center">
                    <span className="text-[#1b1e3f] font-bold text-lg">{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white mb-3 group-hover:text-primary-light transition-colors">
                    {valeur.title}
                  </h3>
                  <p className="text-white/60 text-sm">
                    {valeur.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Message important */}
        <section className="py-20 bg-[#252952]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 p-10 rounded-3xl border border-primary/30 text-center relative overflow-hidden">
              <div className="absolute top-4 left-8 text-8xl text-primary/10 font-serif">&quot;</div>
              <div className="absolute bottom-4 right-8 text-8xl text-primary/10 font-serif rotate-180">&quot;</div>
              
              <p className="text-2xl text-white font-bold mb-4 relative z-10">
                Peu importe votre expérience, votre diplôme, votre âge, votre sexe, votre religion, etc.
              </p>
              <p className="text-xl text-white/80 relative z-10 mb-4">
                Nous luttons jour après jour contre les discriminations.
              </p>
              <p className="text-lg text-primary-light font-semibold relative z-10">
                Seule votre <span className="text-white">personnalité</span> et votre <span className="text-white">envie</span> sont prises en compte.
              </p>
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
              Prêt à vivre l&apos;expérience <span className="text-primary-light">LLAS Formation</span> ?
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Rejoignez une communauté qui partage vos valeurs et vos ambitions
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
