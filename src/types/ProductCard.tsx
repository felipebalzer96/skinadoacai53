  type Product = {
  id: number;
  name: string;
  description?: string;
  price: number;
  image: string;
  tag?: string;
};

 export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border-b-fuchsia-900 border-4 rounded-2xl 
    shadow-md hover:shadow-xl transition 
    p-2 sm:p-4 flex flex-col justify-between 
    w-full max-w-[170px] sm:max-w-[240px] md:max-w-[260px]">

      {/* TAG */}
      {product.tag && (
        <span className="self-start text-[10px] sm:text-xs font-bold px-2 py-1 rounded-full mb-2
          bg-purple-600 text-amber-300">
          {product.tag}
        </span>
      )}

      {/* IMAGEM */}
      <div className="flex justify-center">
        <img
          src={product.image}
          className="h-28 sm:h-40 object-contain drop-shadow-lg"
        />
      </div>

      {/* TEXTO */}
      <div className="mt-2 sm:mt-4">
        <h3 className="font-bold text-sm sm:text-lg">{product.name}</h3>
        <p className="text-gray-500 text-xs sm:text-sm">
          {product.description}
        </p>
      </div>

      {/* PREÇO + BOTÃO */}
      <div className="mt-2 sm:mt-4">
        <p className="text-purple-700 font-bold text-sm sm:text-lg">
          R$ {product.price.toFixed(2)}
        </p>

        <button className="mt-2 sm:mt-3 w-full border-2 bg-fuchsia-900 text-gray-50 border-violet-800 
        rounded-xl py-1.5 sm:py-2 text-xs sm:text-base font-semibold 
        hover:scale-105 transition">
          + Adicionar
        </button>
      </div>

    </div>
  );
}