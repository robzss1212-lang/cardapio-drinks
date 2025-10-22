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
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&h=1200&fit=crop&crop=center&auto=format&q=85',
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
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&h=1200&fit=crop&crop=center&auto=format&q=85',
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
    image: 'https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=800&h=1200&fit=crop&crop=center&auto=format&q=85',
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
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&h=1200&fit=crop&crop=center&auto=format&q=85',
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
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&h=1200&fit=crop&crop=center&auto=format&q=85',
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
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&h=1200&fit=crop&crop=center&auto=format&q=85',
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
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&h=1200&fit=crop&crop=center&auto=format&q=85',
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
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      {/* Header */}
      <header className="relative z-10 text-center py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-light bg-gradient-to-r from-slate-200 via-blue-200 to-slate-300 bg-clip-text text-transparent mb-6 tracking-wide">
            Drinks & Doses
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-light tracking-wide">
            Cardápio Exclusivo de Bebidas Premium
          </p>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-slate-400 to-transparent mx-auto mt-8" />
        </div>
      </header>

      {/* Drinks Grid */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {drinks.map((drink, index) => (
            <div
              key={drink.id}
              className="group bg-slate-800/30 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl hover:shadow-slate-900/50 transform hover:scale-[1.02] transition-all duration-500 border border-slate-700/30 opacity-0 animate-fadeInUp hover:border-slate-500/50"
              style={{
                animationDelay: `${index * 150}ms`,
                animationFillMode: 'forwards'
              }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={drink.image}
                  alt={drink.name}
                  className="w-full h-80 sm:h-72 md:h-80 lg:h-72 xl:h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-slate-300" />
                  <span className="text-slate-200 text-sm font-medium tracking-wide">{drink.servings}</span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-light text-slate-100 mb-3 group-hover:text-slate-200 transition-colors tracking-wide">
                  {drink.name}
                </h3>
                <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {drink.description}
                </p>

                <button
                  onClick={() => openDrinkModal(drink)}
                  className="w-full bg-gradient-to-r from-slate-700/80 to-blue-800/80 hover:from-slate-600/90 hover:to-blue-700/90 text-slate-100 font-light py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-slate-900/40 border border-slate-600/30 hover:border-slate-500/50 tracking-wide"
                >
                  Ver Detalhes
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && selectedDrink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-700/50">
            {/* Modal Header */}
            <div className="relative">
              <img
                src={selectedDrink.image}
                alt={selectedDrink.name}
                className="w-full h-96 sm:h-80 md:h-96 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/50 to-transparent" />
              <button
                onClick={closeDrinkModal}
                className="absolute top-6 right-6 bg-slate-900/80 hover:bg-slate-800/90 text-slate-200 p-3 rounded-full transition-colors border border-slate-600/50 backdrop-blur-sm"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="absolute bottom-8 left-8">
                <h2 className="text-4xl md:text-5xl font-light text-slate-100 mb-3 tracking-wide">
                  {selectedDrink.name}
                </h2>
                <p className="text-slate-300 text-xl tracking-wide">{selectedDrink.description}</p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-12">
                {/* Ingredients */}
                <div>
                  <h3 className="text-3xl font-light text-slate-100 mb-6 tracking-wide">
                    Ingredientes
                  </h3>
                  <ul className="space-y-4">
                    {selectedDrink.ingredients.map((ingredient, index) => (
                      <li key={index} className="text-slate-300 flex items-center gap-4 text-lg">
                        <div className="w-2 h-2 bg-slate-400 rounded-full" />
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Serving Info */}
                <div className="flex flex-col justify-center">
                  <div className="bg-gradient-to-br from-slate-700/30 to-blue-800/30 p-8 rounded-2xl text-center border border-slate-600/30 backdrop-blur-sm">
                    <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-100 font-light text-2xl mb-2">{selectedDrink.servings}</p>
                    <p className="text-slate-400 text-lg tracking-wide">Porção</p>
                  </div>
                </div>
              </div>

              {/* History */}
              <div className="mt-12 p-8 bg-slate-800/40 rounded-2xl border border-slate-700/40 backdrop-blur-sm">
                <h3 className="text-3xl font-light text-slate-100 mb-6 tracking-wide">
                  História & Curiosidades
                </h3>
                <p className="text-slate-300 leading-relaxed text-lg">
                  {selectedDrink.history}
                </p>
              </div>

              {/* Back Button */}
              <div className="mt-12 text-center">
                <button
                  onClick={closeDrinkModal}
                  className="bg-gradient-to-r from-slate-700/80 to-blue-800/80 hover:from-slate-600/90 hover:to-blue-700/90 text-slate-100 font-light py-4 px-10 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3 mx-auto border border-slate-600/30 hover:border-slate-500/50 tracking-wide"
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
          animation: fadeInUp 0.8s ease-out;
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