
import React from 'react';
import { HomeIcon } from './icons';

interface IntroPageProps {
  onNavigateToAuth: () => void;
}

const AbstractArt: React.FC = () => (
  <div className="relative w-full h-full aspect-square max-w-md mx-auto scale-90 md:scale-100">
    {/* Base pattern */}
    <div className="absolute inset-0 transform -rotate-12">
      <div 
        className="absolute w-[80%] h-[80%] top-[10%] left-[10%] opacity-50"
        style={{ backgroundImage: 'repeating-linear-gradient(-45deg, #a259ff, #a259ff 10px, transparent 10px, transparent 20px)'}}
      />
      <div className="absolute w-full h-full bg-yellow-400/30"></div>
    </div>
    
    {/* Shapes */}
    <div className="absolute top-[20%] left-[15%] w-48 h-48 bg-purple-200 p-4">
      <div className="w-full h-full bg-slate-800"></div>
    </div>

    <div className="absolute top-[10%] right-[10%] w-24 h-24 grid grid-cols-2 grid-rows-2 gap-1">
        <div className="bg-red-500"></div>
        <div className="bg-green-500"></div>
        <div className="bg-slate-700"></div>
        <div className="bg-blue-400"></div>
    </div>

    <div className="absolute bottom-[25%] right-[20%] w-40 h-10 bg-sky-200"></div>
    <div className="absolute bottom-[calc(25%-5px)] right-[15%] w-10 h-20 bg-sky-200"></div>
    
    <div className="absolute bottom-[10%] left-[10%] w-20 h-20 bg-red-200 p-2">
        <div className="w-full h-full bg-pink-500"></div>
    </div>

    <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-yellow-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
     <div className="absolute top-[40%] right-[10%] w-8 h-8 bg-yellow-400"></div>
  </div>
);

const FakePropertyCard: React.FC<{ title: string, price: string, imageSeed: string }> = ({ title, price, imageSeed }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <img src={`https://picsum.photos/seed/${imageSeed}/400/200`} alt="Property" className="w-full h-24 object-cover" />
        <div className="p-4">
            <p className="font-bold text-lg">{price}</p>
            <p className="text-slate-600">{title}</p>
        </div>
    </div>
)


const IntroPage: React.FC<IntroPageProps> = ({ onNavigateToAuth }) => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-sm z-20">
          <div className="container mx-auto px-6 py-3 flex justify-between items-center border-b border-slate-200">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={onNavigateToAuth}>
                <div className="text-blue-700">
                    <HomeIcon />
                </div>
                <span className="text-2xl font-bold text-slate-800">Property Pulse</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8 text-slate-600 font-medium">
                <a href="#" className="hover:text-slate-900">Products</a>
                <a href="#" className="hover:text-slate-900">Solutions</a>
                <a href="#" className="hover:text-slate-900">Resources</a>
                <a href="#" className="hover:text-slate-900">Pricing</a>
            </nav>
            <div className="flex items-center space-x-4">
                <button onClick={onNavigateToAuth} className="text-slate-600 hover:text-slate-900 font-medium px-3 py-2">
                    Log in
                </button>
                <button onClick={onNavigateToAuth} className="bg-slate-900 text-white px-5 py-2 rounded-lg font-medium hover:bg-slate-700 transition-colors">
                    Get started for free
                </button>
            </div>
          </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-20 md:py-28 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left side */}
            <div className="text-center md:text-left animate-in fade-in slide-in-from-left-8 duration-700">
                <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-tight">
                    Find Your Future. Faster.
                </h1>
                <p className="mt-6 text-lg lg:text-xl text-slate-600 max-w-lg mx-auto md:mx-0">
                   Property Pulse helps you discover the perfect properties, seamlessly connecting buyers, sellers, and renters with a modern, intelligent platform.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <button onClick={onNavigateToAuth} className="bg-slate-900 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-slate-700 transition-colors transform active:scale-95">
                        Get started for free
                    </button>
                    <button onClick={onNavigateToAuth} className="bg-white text-slate-700 px-8 py-3 rounded-lg text-lg font-semibold border-2 border-slate-300 hover:bg-slate-100 transition-colors transform active:scale-95">
                        Contact Sales
                    </button>
                </div>
            </div>
            {/* Right side */}
            <div className="relative animate-in fade-in slide-in-from-right-8 duration-700">
                <AbstractArt />
            </div>
        </div>

        {/* Preview Section */}
        <div className="mt-24 md:mt-32 p-4 md:p-8 rounded-2xl" style={{background: '#d9f99d'}}>
           <div className="bg-white rounded-xl shadow-2xl p-4 border-2 border-slate-200/50">
                <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <FakePropertyCard title="Ocean View Villa" price="$3,500,000" imageSeed="intro1" />
                    <FakePropertyCard title="Urban Penthouse" price="$9,500 / mo" imageSeed="intro2" />
                    <FakePropertyCard title="Countryside Manor" price="$2,100,000" imageSeed="intro3" />
                </div>
           </div>
        </div>
      </main>
    </div>
  );
};

export default IntroPage;
