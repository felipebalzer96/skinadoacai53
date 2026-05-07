import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="w-full  bg-purple-900 py-8 px-4 ">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* LOGO / NOME */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-extrabold text-white">
            Skina do Açaí 🍧
          </h2>

          <p className="text-gray-50 mt-2 text-sm">
            O verdadeiro sabor do açaí direto na sua casa.
          </p>
        </div>

        {/* REDES SOCIAIS */}
        <div className="flex items-center gap-4">

          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            className="bg-gradient-to-r from-pink-500 to-purple-600 p-3 rounded-full 
            hover:scale-110 transition shadow-lg"
          >
            <FaInstagram className="text-white" size={24} />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            className="bg-green-500 p-3 rounded-full 
            hover:scale-110 transition shadow-lg"
          >
            <FaWhatsapp className="text-white" size={24} />
          </a>

        </div>

      </div>

      {/* LINHA FINAL */}
      <div className="text-center text-green-50 text-sm mt-8">
        © 2026 Skina do Açaí — Todos os direitos reservados.
      </div>

    </footer>
  );
}