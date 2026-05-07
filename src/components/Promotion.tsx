function Promotion() {
  return ( 
    <section className="w-full py-10 px-4  mt-255 sm:mt-50 
bg-gradient-to-r from-purple-900 via-fuchsia-800 to-purple-900">

  <div className="max-w-6xl mx-auto text-center text-white">

    <h2 className="text-2xl text-amber-300 md:text-4xl font-extrabold">
      🎉 10% OFF no primeiro pedido
    </h2>

    <p className="mt-2 text-gray-200">
      Use o cupom <span className="text-amber-300 font-bold">ACAI10</span>
    </p>

    <button className="mt-6 bg-amber-300 text-purple-800 px-6 py-3 rounded-xl font-bold hover:scale-105 transition">
      Pedir agora
    </button>

  </div>

</section>
       )

    }
    export default Promotion;