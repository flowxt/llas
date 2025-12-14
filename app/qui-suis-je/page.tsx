import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function QuiSuisJe() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#1b1e3f]">
        {/* Hero Section */}
        <section className="relative bg-[#1b1e3f] text-white py-20 overflow-hidden hero-pattern">
          <div className="absolute inset-0">
            <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-10 left-20 w-80 h-80 bg-accent-orange/10 rounded-full blur-[100px]"></div>
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 bg-primary-light rounded-full animate-pulse"></span>
                <span className="text-primary-light text-sm font-semibold">Votre formateur</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
                <span className="text-white">À propos de </span>
                <span className="text-primary-light">Serge Formation</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Contenu principal */}
        <section className="py-20 bg-gradient-to-b from-[#1b1e3f] to-[#252952]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <div className="flex justify-center order-2 lg:order-1">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 via-primary-light/20 to-transparent rounded-full blur-3xl"></div>
                  <Image
                    src="/serge-removebg-preview.png"
                    alt="Serge - Formateur professionnel"
                    width={400}
                    height={400}
                    className="relative drop-shadow-2xl"
                  />
                  {/* Badge */}
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-accent-orange to-accent-orange-dark text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                    15+ ans d&apos;expérience
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <p className="text-xl text-white mb-6 leading-relaxed">
                  Je suis <span className="font-bold text-primary-light">Serge</span>, formateur 
                  professionnel passionné par la transmission et le développement des compétences.
                </p>
                <p className="text-lg text-white/70 leading-relaxed mb-6">
                  Avec plusieurs années d&apos;expérience dans le digital, la vente, la communication 
                  et le coaching, j&apos;ai accompagné de nombreux profils : entrepreneurs, équipes 
                  commerciales, indépendants et personnes en reconversion.
                </p>
                <p className="text-lg text-white/70 leading-relaxed">
                  Mon approche est simple : des formations pratiques, directes et humaines, 
                  adaptées à chaque apprenant pour des résultats concrets et durables.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="mb-20 p-10 bg-[#252952]/80 backdrop-blur-sm rounded-2xl border border-primary/20">
              <h2 className="text-3xl font-extrabold text-white mb-8 flex items-center gap-3">
                <span className="text-4xl">🎯</span>
                <span>Ma mission</span>
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Vous aider à progresser rapidement grâce à :
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: "✨", title: "Des explications simples", desc: "Pas de jargon inutile, des concepts clairs et accessibles à tous" },
                  { icon: "💪", title: "Des exercices concrets", desc: "Des mises en pratique immédiatement applicables dans votre quotidien" },
                  { icon: "📊", title: "Des retours personnalisés", desc: "Un suivi adapté à votre progression et vos besoins spécifiques" },
                  { icon: "❤️", title: "Un accompagnement humain", desc: "Bienveillance, écoute et soutien tout au long de votre parcours" }
                ].map((item, index) => (
                  <div key={index} className="card-hover flex items-start gap-4 p-6 bg-[#1b1e3f]/50 rounded-xl border border-primary/10 hover:border-primary/30">
                    <div className="text-3xl">{item.icon}</div>
                    <div>
                      <h3 className="font-bold text-lg text-primary-light mb-2">
                        {item.title}
                      </h3>
                      <p className="text-white/60">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vision */}
            <div className="p-10 bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-sm rounded-2xl border-l-4 border-primary-light">
              <h2 className="text-3xl font-extrabold text-white mb-6 flex items-center gap-3">
                <span className="text-4xl">🌱</span>
                <span>Ma vision</span>
              </h2>
              <p className="text-xl text-white mb-4">
                La formation n&apos;est pas qu&apos;un transfert de compétences : c&apos;est une 
                <span className="font-bold text-primary-light"> transformation</span>.
              </p>
              <p className="text-lg text-white/70">
                Je crois qu&apos;avec la bonne méthode, tout le monde peut réussir. Mon rôle est de vous 
                donner les clés pour débloquer votre potentiel et atteindre vos objectifs professionnels.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-16 text-center">
              <Link
                href="/contact"
                className="btn-serge inline-flex items-center justify-center gap-2 text-lg"
              >
                <span>Travaillons ensemble</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
