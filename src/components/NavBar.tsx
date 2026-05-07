import { useState } from "react";
import logo from "../assets/logo.png";
import carrinho from "../assets/carrinho.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className=" fixed top-0 w-full z-50 bg-fuchsia-800 text-white px-6 py-3 flex items-center justify-between ">
      
      {/* Logo */}
      <div className="w-12 h-12 md:w-16 md:h-16 ">
      <img src={logo} alt="Logo" className="w-full h-full object-contain" />
      </div>

      {/* Nome da loja (SÓ MOBILE) */}
  <h1 className="text-lg font-bold md:hidden">
    Skina do Açaí
  </h1>

      {/* Menu Desktop */}
      <ul className="hidden md:flex gap-15 items-center font-semibold block-inline">
        <li>
          <a href="#inicio" className="inline-block hover:text-purple-950 hover:scale-150 transition-all duration-200">
            Início
          </a>
        </li>
        <li>
          <a href="#sobre" className="inline-block hover:text-purple-950 hover:scale-150 transition-all duration-200">
            Cardápio
          </a>
        </li>
        <li>
          <a href="#cadastro" className="inline-block hover:text-purple-950 hover:scale-150 transition-all duration-200">
            Cadastro
          </a>
        </li>
      </ul>

      {/* Carrinho */}
      <button className="hidden md:flex h-10 w-10 items-center justify-center border-2 border-white rounded-xl hover:scale-110 transition-all">
        <img src={carrinho} alt="Carrinho" className="w-6 h-6" />
      </button>

      {/* Botão Mobile */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* Menu Mobile */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-fuchsia-800 flex flex-col items-center gap-6 py-6 md:hidden">
          <a href="#inicio" onClick={() => setOpen(false)}>Início</a>
          <a href="#sobre" onClick={() => setOpen(false)}>Cardápio</a>
          <a href="#cadastro" onClick={() => setOpen(false)}>Cadastro</a>

          <button className="h-10 w-10 flex items-center justify-center border-2 border-white rounded-xl">
            <img src={carrinho} alt="Carrinho" className="w-6 h-6" />
          </button>
        </div>
      )}
    </nav>
    
  );
}