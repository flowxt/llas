import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function NosMetiers() {
  const metiers = [
    {
      level: "01",
      title: "Le Commercial",
      subtitle: "Débutez votre aventure",
      description: "Chaque nouvel apprenant débute par les fondamentaux pour faire ses preuves sur le terrain. Ils apprennent les bases des techniques de vente, améliorent leur négociation, leur aisance orale et leur présentation.",
      objectif: "Progresser jour après jour grâce à nos formations pour devenir autonome et professionnel.",
      skills: ["Techniques de vente", "Négociation", "Aisance orale", "Présentation"]
    },
    {
      level: "02",
      title: "Le Chef d'Équipe",
      subtitle: "Évoluez vers le leadership",
      description: "Vous avez acquis une certaine expérience et êtes entièrement autonome. Les ventes n'ont plus de secrets pour vous et votre réussite parle en votre faveur.",
      objectif: "Mettre à profit vos qualités de meneur pour conseiller les nouveaux. Construisez votre propre équipe, supervisez-les et motivez-les à donner le meilleur d'eux-mêmes.",
      skills: ["Management", "Coaching", "Motivation d'équipe", "Leadership"]
    },
    {
      level: "03",
      title: "Le Manager",
      subtitle: "Dirigez avec excellence",
      description: "Vous avez montré votre investissement et votre capacité à diriger avec brio une équipe. Vous êtes organisé, savez prendre des décisions et mettez tout en œuvre pour promouvoir l'excellence.",
      objectif: "Diriger votre propre département et être libre sur le recrutement des futurs talents. Votre objectif : intégrer les nouveaux à adopter l'état d'esprit de l'excellence par votre expérience.",
      skills: ["Direction", "Stratégie", "Recrutement", "Vision"]
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#1b1e3f]">
        {/* Hero Section */}
        <section className="relative bg-[#1b1e3f] text-white py-24 overflow-hidden hero-pattern">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-10 right-20 w-80 h-80 bg-primary-light/10 rounded-full blur-[100px]"></div>
          </div>
          
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-5 py-2.5 mb-8">
                <span className="text-primary-light text-sm font-semibold tracking-wide uppercase">Votre carrière</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold mb-6">
                <span className="text-white">Nos </span>
                <span className="text-primary-light">Métiers</span>
              </h1>
              <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
                Chez LLAS Formation, nous voulons que nos apprenants deviennent des 
                <span className="text-primary-light font-semibold"> ambassadeurs fiers</span> de leur réussite. 
                Nous souhaitons les engager dans une relation à long terme pour les voir 
                <span className="text-primary-light font-semibold"> grandir et s&apos;épanouir</span>.
              </p>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 bg-gradient-to-b from-[#1b1e3f] to-[#252952]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-primary/20 to-transparent p-8 rounded-2xl border-l-4 border-primary-light">
              <h2 className="text-2xl font-bold text-white mb-4">
                Faire carrière chez LLAS Formation
              </h2>
              <p className="text-lg text-white/80 leading-relaxed">
                C&apos;est pourquoi nous offrons de <span className="text-primary-light font-bold">réelles perspectives d&apos;évolution</span> à 
                nos apprenants s&apos;ils désirent progresser avec nous, <span className="text-primary-light font-bold">peu importe leurs compétences à leur arrivée</span>.
              </p>
            </div>
          </div>
        </section>

        {/* Les 3 niveaux de carrière */}
        <section className="py-20 bg-[#252952]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {metiers.map((metier, index) => (
                <div key={index} className="relative">
                  {/* Ligne de connexion */}
                  {index < metiers.length - 1 && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full h-16 w-1 bg-gradient-to-b from-primary to-primary-light hidden lg:block"></div>
                  )}
                  
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    {/* Carte principale */}
                    <div className={`card-hover bg-[#1b1e3f]/80 backdrop-blur-sm rounded-3xl p-8 lg:p-10 border border-primary/10 hover:border-primary/40 overflow-hidden relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      {/* Barre de couleur */}
                      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-primary-light"></div>
                      
                      <div className="flex items-start gap-6">
                        {/* Numéro */}
                        <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary-light to-primary rounded-2xl flex items-center justify-center text-[#1b1e3f] font-extrabold text-xl shadow-xl">
                          {metier.level}
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-2xl lg:text-3xl font-extrabold text-white mb-2">
                            {metier.title}
                          </h3>
                          <p className="text-primary-light font-semibold text-lg mb-4">
                            {metier.subtitle}
                          </p>
                          <p className="text-white/70 leading-relaxed mb-4">
                            {metier.description}
                          </p>
                          <p className="text-white/90 leading-relaxed">
                            <span className="font-bold text-primary-light">Objectif :</span> {metier.objectif}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Skills */}
                    <div className={`space-y-4 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <span className="w-8 h-8 bg-gradient-to-r from-primary-light to-primary rounded-full flex items-center justify-center text-[#1b1e3f] text-sm font-bold">✓</span>
                        Compétences développées
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        {metier.skills.map((skill, skillIndex) => (
                          <div 
                            key={skillIndex}
                            className="bg-[#1b1e3f]/50 border border-primary/20 rounded-xl p-4 text-center hover:border-primary/50 hover:bg-[#1b1e3f]/80 transition-all duration-300"
                          >
                            <span className="text-white/80 font-semibold">{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Avantages */}
        <section className="py-20 bg-gradient-to-b from-[#252952] to-[#1b1e3f]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                <span className="text-white">Pourquoi </span>
                <span className="text-primary-light">évoluer avec nous ?</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Formation continue", desc: "Des formations régulières pour rester à la pointe" },
                { title: "Évolution salariale", desc: "Une progression de revenus en fonction de vos résultats" },
                { title: "Objectifs clairs", desc: "Des paliers définis pour votre progression" },
                { title: "Reconnaissance", desc: "Votre travail et votre investissement valorisés" }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="card-hover p-8 bg-[#252952]/50 backdrop-blur-sm rounded-2xl border border-primary/10 hover:border-primary/40 text-center group"
                >
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-primary-light to-primary rounded-full flex items-center justify-center">
                    <span className="text-[#1b1e3f] font-bold text-lg">{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary-light transition-colors">{item.title}</h3>
                  <p className="text-white/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-[#1b1e3f] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary/20 via-primary-light/10 to-primary/20 rounded-full blur-[100px]"></div>
          </div>
          
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6">
              Prêt à construire <span className="text-primary-light">votre carrière</span> ?
            </h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              Rejoignez-nous et commencez votre ascension vers le succès
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-serge inline-flex items-center justify-center gap-2 text-lg pulse-green"
              >
                <span>Postuler maintenant</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/formations"
                className="bg-transparent border-2 border-primary text-primary-light px-8 py-4 rounded-xl font-bold text-center hover:bg-primary/10 transition-all duration-300"
              >
                Voir les formations
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
