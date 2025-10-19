import React, { useState } from 'react'
import MentorCard from './components/MentorCard'

const MENTORS = [
  { id: 'amina', name: 'Amina Diarra', role: "Entrepreneuriat & Leadership", desc: "Fondatrice experte en business durable." },
  { id: 'kofi', name: 'Kofi Mensah', role: "Trading & Crypto", desc: "Trader et analyste des marchés." },
  { id: 'sarah', name: 'Sarah Kouamé', role: "Immobilier & Finances", desc: "Investisseuse et spécialiste du cashflow." },
  { id: 'marcus', name: 'Marcus', role: "Vente de véhicules", desc: "Expert en import et vente automobile." },
  { id: 'diallo', name: 'Maître Diallo', role: "Juriste & Avocat", desc: "Conseil juridique en affaires." },
  { id: 'lea', name: 'Dr Léa Morel', role: "Médecin & Performance", desc: "Santé, récupération et productivité." },
  { id: 'nora', name: 'Nora', role: "Technologie & IA", desc: "Ingénieure IA et automatisation." },
  { id: 'lucas', name: 'Lucas', role: "Marketing & Influence", desc: "Branding et storytelling." },
]

export default function App(){
  const [active, setActive] = useState(null)

  return (
    <div className="min-h-screen p-8">
      <header className="max-w-6xl mx-auto mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-blue-700">Cercle de Réussite IA 🚀</h1>
          <p className="text-sm text-gray-600 mt-1">Ton réseau d'amis virtuels experts — francophone</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-orange-400 text-white rounded shadow">Se connecter</button>
          <button className="px-4 py-2 border rounded">Aide</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MENTORS.map(m => (
              <MentorCard key={m.id} mentor={m} onChat={() => setActive(m)} />
            ))}
          </div>
        </section>

        <aside className="col-span-1">
          <div className="p-4 bg-white rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Discussion</h3>
            {!active ? (
              <p className="text-sm text-gray-500">Sélectionne un ami pour commencer la discussion.</p>
            ) : (
              <div>
                <div className="mb-2 font-medium">Avec {active.name}</div>
                <p className="text-sm text-gray-600 mb-3">{active.role}</p>
                <div className="mb-3 p-2 bg-gray-50 rounded">{active.desc}</div>
                <textarea placeholder="Écris ta question..." className="w-full p-2 border rounded mb-2" rows="3"></textarea>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-blue-600 text-white rounded">Envoyer</button>
                  <button className="px-3 py-1 border rounded">Demander synthèse</button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 p-4 bg-white rounded-lg shadow">
            <h4 className="font-semibold">Guide rapide</h4>
            <ul className="text-sm text-gray-600 mt-2 space-y-2">
              <li>Choisis un ami</li>
              <li>Pose une question</li>
              <li>Demande une synthèse après le débat</li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  )
}
