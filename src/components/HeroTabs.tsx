

function HeroTabs() {
  return (
   <section className="w-auto text h-auto flex items-center justify-center flex-direction-col relative">
    
    <div className="p-4 sm:p-6 mt-10 md:gap-30 font-bold text-white rounded-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-row gap-2 sm:gap-6">
      <button className="rounded-2xl w-24 h-8 sm:w-30 sm:h-10 bg-purple-700 cursor-pointer hover:scale-105 sm:hover:scale-110 transition-all text-sm sm:text-base hover:text-amber-300">Açaí</button>
    <button className="rounded-2xl w-24 h-8 sm:w-30 sm:h-10 bg-purple-700 cursor-pointer hover:scale-105 sm:hover:scale-110 transition-all text-sm sm:text-base hover:text-amber-300">Sorvete</button>
    <button className="rounded-2xl w-24 h-8 sm:w-30 sm:h-10 bg-purple-700 cursor-pointer hover:scale-105 sm:hover:scale-110 transition-all text-sm sm:text-base hover:text-amber-300">Combos</button>
    </div>

   

   </section>
  );
} 
export default HeroTabs;