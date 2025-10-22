'use client'

import { useState } from 'react'
import { X, ArrowLeft, Users } from 'lucide-react'

interface Drink {
  id: string
  name: string
  description: string
  image: string
  ingredients: string[]
  history: string
  servings: string
}

const drinks: Drink[] = [
  {
    id: 'caipirinha',
    name: 'Caipirinha',
    description: 'Cachaça, limão e açúcar',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&h=1200&fit=crop&q=85',
    ingredients: [
      '60ml de cachaça',
      '1/2 limão cortado em pedaços',
      '2 colheres de chá de açúcar cristal',
      'Gelo a gosto'
    ],
    history: 'A caipirinha nasceu no interior de São Paulo no século XIX como remédio para gripe. Os fazendeiros misturavam cachaça com limão, alho e mel. Com o tempo, o alho e mel foram substituídos pelo açúcar, criando nossa bebida nacional.',
    servings: '1 pessoa'
  },
  {
    id: 'caipiroska',
    name: 'Caipiroska',
    description: 'Vodka, limão e açúcar',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&h=1200&fit=crop&q=85',
    ingredients: [
      '60ml de vodka',
      '1/2 limão cortado em pedaços',
      '2 colheres de chá de açúcar cristal',
      'Gelo a gosto'
    ],
    history: 'A caipiroska surgiu nos anos 1990 no Brasil como uma variação da caipirinha, substituindo a cachaça pela vodka. Foi criada para atrair o público que preferia bebidas mais suaves, mantendo o sabor cítrico característico.',
    servings: '1 pessoa'
  },
  {
    id: 'mojito',
    name: 'Mojito',
    description: 'Rum, hortelã, limão e água com gás',
    image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=800&h=1200&fit=crop&q=85',
    ingredients: [
      '60ml de rum branco',
      '8-10 folhas de hortelã fresca',
      '1/2 limão em pedaços',
      '2 colheres de chá de açúcar',
      'Água com gás',
      'Gelo'
    ],
    history: 'O mojito tem origem em Cuba, no século XVI. Inicialmente chamado de "El Draque", foi criado como remédio contra o escorbuto. A receita moderna foi popularizada em Havana e se tornou o drink favorito do escritor Ernest Hemingway.',
    servings: '1 pessoa'
  },
  {
    id: 'cuba-libre',
    name: 'Cuba Libre',
    description: 'Rum, coca-cola e limão',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&h=1200&fit=crop&q=85',
    ingredients: [
      '60ml de rum branco',
      '120ml de coca-cola',
      '1/2 limão',
      'Gelo a gosto'
    ],
    history: 'O Cuba Libre nasceu em 1900 em Havana, durante a Guerra Hispano-Americana. Um soldado americano pediu rum com coca-cola e limão, brindando "Por Cuba Libre!" (Por Cuba Livre!). O drink simbolizava a independência cubana.',
    servings: '1 pessoa'
  },
  {
    id: 'tequila-collins',
    name: 'Tequila Collins',
    description: 'Tequila, limão, açúcar e refrigerante',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&h=1200&fit=crop&q=85',
    ingredients: [
      '60ml de tequila silver',
      '30ml de suco de limão fresco',
      '15ml de xarope simples',
      'Água com gás',
      'Gelo',
      'Fatia de limão para decorar'
    ],
    history: 'O Tequila Collins é uma variação mexicana do clássico Tom Collins inglês. Criado nos anos 1960, substitui o gin pela tequila, mantendo a refrescância cítrica. É perfeito para o clima tropical do México.',
    servings: '1 pessoa'
  },
  {
    id: 'verao-43',
    name: 'Verão 43',
    description: 'Licor 43, Sprite e limão',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&h=1200&fit=crop&q=85',
    ingredients: [
      '50ml de Licor 43',
      '150ml de Sprite gelado',
      '1/2 limão',
      'Gelo a gosto',
      'Folhas de hortelã (opcional)'
    ],
    history: 'O Verão 43 é uma criação brasileira dos anos 2000, inspirada no calor tropical. Combina o licor espanhol Licor 43 (com 43 ingredientes secretos) com a refrescância do Sprite, criando um drink doce e refrescante.',
    servings: '1 pessoa'
  },
  {
    id: 'doses-whisky',
    name: 'Doses - Uísque',
    description: 'Uísque puro ou com gelo',
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&h=1200&fit=crop&q=85',
    ingredients: [
      '60ml de uísque (bourbon, scotch ou nacional)',
      'Gelo (opcional)',
      'Água mineral (opcional)'
    ],
    history: 'O uísque tem origem na Escócia e Irlanda no século XV. A palavra vem do gaélico "uisce beatha" (água da vida). Cada região desenvolveu seu estilo único: Scotch (Escócia), Bourbon (EUA), Irish (Irlanda). É uma bebida de contemplação e tradição.',
    servings: '1 pessoa'
  }
]

export default function DrinksMenu() {
  const [selectedDrink, setSelectedDrink] = useState<Drink | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openDrinkModal = (drink: Drink) => {
    setSelectedDrink(drink)
    setIsModalOpen(true)
  }

  const closeDrinkModal = () => {
    setIsModalOpen(false)
    setSelectedDrink(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      {/* Header */}
      <header className="relative z-10 text-center py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-slate-300 to-blue-500 bg-clip-text text-transparent mb-4">
            Drinks & Doses
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light">
            Cardápio interativo de bebidas especiais
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-slate-400 mx-auto mt-6 rounded-full" />
        </div>
      </header>

      {/* Drinks Grid */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {drinks.map((drink, index) => (
            <div
              key={drink.id}
              className="group bg-slate-800/40 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl hover:shadow-blue-900/20 transform hover:scale-105 transition-all duration-300 border border-slate-700/50 opacity-0 animate-fadeInUp hover:border-blue-500/30"
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: 'forwards'
              }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={drink.image}
                  alt={drink.name}
                  className="w-full h-64 md:h-72 lg:h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-slate-900/70 px-2 py-1 rounded-full">
                  <Users className="w-4 h-4 text-blue-300" />
                  <span className="text-blue-100 text-sm font-medium">{drink.servings}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-blue-300 transition-colors">
                  {drink.name}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {drink.description}
                </p>

                <button
                  onClick={() => openDrinkModal(drink)}
                  className="w-full bg-gradient-to-r from-blue-600 to-slate-700 hover:from-blue-700 hover:to-slate-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-900/30"
                >
                  Ver Receita Completa
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && selectedDrink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-700/50">
            {/* Modal Header */}
            <div className="relative">
              <img
                src={selectedDrink.image}
                alt={selectedDrink.name}
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
              <button
                onClick={closeDrinkModal}
                className="absolute top-4 right-4 bg-slate-900/70 hover:bg-slate-800/90 text-slate-200 p-2 rounded-full transition-colors border border-slate-600/50"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="absolute bottom-6 left-6">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-2">
                  {selectedDrink.name}
                </h2>
                <p className="text-slate-300 text-lg">{selectedDrink.description}</p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              {/* Ingredients */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                  🥃 Ingredientes
                </h3>
                <ul className="space-y-2">
                  {selectedDrink.ingredients.map((ingredient, index) => (
                    <li key={index} className="text-slate-300 flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              {/* History */}
              <div className="mb-8 p-6 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <h3 className="text-2xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                  📚 História & Curiosidades
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {selectedDrink.history}
                </p>
              </div>

              {/* Servings Info */}
              <div className="mb-8">
                <div className="bg-gradient-to-br from-blue-600/20 to-slate-700/20 p-6 rounded-xl text-center border border-blue-500/30">
                  <Users className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                  <p className="text-slate-100 font-semibold text-lg">{selectedDrink.servings}</p>
                  <p className="text-slate-400">Porção</p>
                </div>
              </div>

              {/* Back Button */}
              <div className="text-center">
                <button
                  onClick={closeDrinkModal}
                  className="bg-gradient-to-r from-slate-700 to-blue-800 hover:from-slate-800 hover:to-blue-900 text-slate-100 font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2 mx-auto border border-slate-600/50"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Voltar ao Cardápio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}