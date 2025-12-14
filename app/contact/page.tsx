"use client";

import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    objectif: "",
    modalite: "",
    message: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulaire soumis:", formData);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        nom: "",
        email: "",
        telephone: "",
        objectif: "",
        modalite: "",
        message: ""
      });
    }, 3000);
  };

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
              <span className="text-primary-light text-sm font-semibold">Réponse sous 24h</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="text-white">Contactez </span>
              <span className="text-primary-light">Serge Formation</span>
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Parlons de votre projet de formation et trouvons ensemble la solution adaptée
            </p>
          </div>
        </section>

        {/* Informations de contact */}
        <section className="py-12 bg-gradient-to-b from-[#1b1e3f] to-[#252952]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { icon: "📧", title: "Email", value: "contact@serge-formation.fr" },
                { icon: "📞", title: "Téléphone", value: "+33 X XX XX XX XX" },
                { icon: "📍", title: "Localisation", value: "France" },
                { icon: "⏱️", title: "Réponse", value: "Sous 24h" }
              ].map((item, index) => (
                <div key={index} className="card-hover p-6 bg-[#252952]/80 backdrop-blur-sm rounded-xl border border-primary/10 hover:border-primary/40 text-center">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-primary-light mb-2">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Formulaire de contact */}
        <section className="py-16 bg-[#252952]">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="bg-[#1b1e3f]/80 backdrop-blur-sm border border-primary/20 p-8 md:p-12 rounded-2xl shadow-2xl">
              <h2 className="text-3xl font-extrabold text-white mb-2 text-center">
                Envoyez-nous un message
              </h2>
              <p className="text-center text-white/60 mb-8">
                Vous souhaitez une formation, un accompagnement sur-mesure, 
                des renseignements ou un devis ? Je suis là pour vous.
              </p>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-primary/20 border border-primary text-primary-light rounded-lg flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <span>Message envoyé avec succès ! Nous vous répondrons sous 24h.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nom */}
                <div>
                  <label htmlFor="nom" className="block text-sm font-bold text-white mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    required
                    value={formData.nom}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#252952] border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-white placeholder-white/40"
                    placeholder="Votre nom"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-white mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#252952] border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-white placeholder-white/40"
                    placeholder="votre@email.com"
                  />
                </div>

                {/* Téléphone */}
                <div>
                  <label htmlFor="telephone" className="block text-sm font-bold text-white mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="telephone"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#252952] border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-white placeholder-white/40"
                    placeholder="+33 X XX XX XX XX"
                  />
                </div>

                {/* Objectif */}
                <div>
                  <label htmlFor="objectif" className="block text-sm font-bold text-white mb-2">
                    Votre objectif *
                  </label>
                  <select
                    id="objectif"
                    name="objectif"
                    required
                    value={formData.objectif}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#252952] border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-white"
                  >
                    <option value="" className="bg-[#1b1e3f]">Sélectionnez un objectif</option>
                    <option value="formation" className="bg-[#1b1e3f]">Suivre une formation</option>
                    <option value="accompagnement" className="bg-[#1b1e3f]">Accompagnement personnalisé</option>
                    <option value="renseignements" className="bg-[#1b1e3f]">Demande de renseignements</option>
                    <option value="devis" className="bg-[#1b1e3f]">Demande de devis</option>
                    <option value="autre" className="bg-[#1b1e3f]">Autre</option>
                  </select>
                </div>

                {/* Modalité */}
                <div>
                  <label htmlFor="modalite" className="block text-sm font-bold text-white mb-2">
                    Modalité préférée
                  </label>
                  <select
                    id="modalite"
                    name="modalite"
                    value={formData.modalite}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#252952] border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-white"
                  >
                    <option value="" className="bg-[#1b1e3f]">Sélectionnez une modalité</option>
                    <option value="presentiel" className="bg-[#1b1e3f]">Présentiel</option>
                    <option value="distanciel" className="bg-[#1b1e3f]">Distanciel</option>
                    <option value="entreprise" className="bg-[#1b1e3f]">En entreprise</option>
                    <option value="indifferent" className="bg-[#1b1e3f]">Indifférent</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-white mb-2">
                    Votre message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#252952] border border-primary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none text-white placeholder-white/40"
                    placeholder="Décrivez-nous votre projet, vos besoins, vos attentes..."
                  ></textarea>
                </div>

                {/* Bouton d'envoi */}
                <button
                  type="submit"
                  className="w-full btn-serge text-lg"
                >
                  Envoyer le message
                </button>
              </form>

              <p className="text-center text-sm text-white/40 mt-6">
                * Champs obligatoires
              </p>
            </div>
          </div>
        </section>

        {/* Modalités */}
        <section className="py-20 bg-gradient-to-b from-[#252952] to-[#1b1e3f]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-center text-white mb-12">
              <span className="text-primary-light">Modalités</span> de formation
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: "🏢", title: "Présentiel", desc: "Sessions en face à face pour un apprentissage optimal" },
                { icon: "💻", title: "Distanciel", desc: "Formations en ligne, où que vous soyez" },
                { icon: "🏭", title: "En entreprise", desc: "Interventions directement dans vos locaux" }
              ].map((item, index) => (
                <div key={index} className="card-hover text-center p-8 bg-[#252952]/50 backdrop-blur-sm rounded-2xl border border-primary/10 hover:border-primary/40">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-primary-light mb-3">{item.title}</h3>
                  <p className="text-white/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
