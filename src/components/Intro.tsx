import introImg from "../assets/acai.png";

export default function Intro() {
  return (
    <section className="relative  inset-0  w-auto h-100 flex items-center bg-purple-900 overflow-hidden md:h-full">

  {/* IMAGEM (fundo no mobile) */}
  <div className="absolute inset-0 z-10  md:relative md:w-1/2 h-full">
    <img
      src={introImg}
      alt="Açaí"
      className="w-full h-full object-cover mt-20"
    />
  </div>

  {/* Overlay (só mobile) */}
  <div className="absolute inset-0 bg-black/60 "></div>

  {/* TEXTO */}
  <div className="relative z-10 w-full md:w-1/2 px-6 text-white flex flex-col justify-center
                  md:order-1 order-2  md:mr-7">
    
    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
      O verdadeiro <br />
      <span className="text-amber-400">
        sabor do açaí
      </span>
    </h1>

    <p className="mt-4 text-lg text-gray-200  font-bold">
      Mais energia. Mais sabor. Feito pra você.
    </p>

    <button className="mt-6 bg-purple-600 px-6 py-3 rounded-xl font-bold hover:scale-105 transition">
      Pedir Agora
    </button>
  </div>

</section>
  );
}