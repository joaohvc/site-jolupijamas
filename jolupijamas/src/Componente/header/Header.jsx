import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../logo/logo.png";

function Header() {
  const [masculino, setMasculino] = useState(false);
  const [feminino, setFeminino] = useState(false);
  const [fantasia, setFantasia] = useState(false);
  //funcão que mudam os valores das variaves
  function Masculino() {
    setMasculino((v) => !v);
    setFeminino(false);
    setFantasia(false);
  }
  function Feminino() {
    setMasculino(false);
    setFantasia(false);
    setFeminino((v) => !v);
  }
  function Fantasia() {
    setMasculino(false);
    setFantasia((v) => !v);
    setFeminino(false);
  }
  //validações para que não tenha mais de um dropdown menu aberto
  function MasculinoAtivado() {
    if (masculino === true) {
      return (
        <div className="bg-white w-40 flex items-center  rounded-xl shadow-2xl absolute">
          <div>
            <Link to="">
            <button className="p-1 w-20 hover:rounded-tl-xl hover:bg-gray-200 cursor-pointer">
              1
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              2
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              4
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              6
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer rounded-bl-xl">
              8
            </button>
          </Link>
          </div>
          <div>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer rounded-tr-xl">
              10
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              12
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              14
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              16
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:rounded-br-xl hover:bg-gray-200 cursor-pointer">
              18
            </button>
          </Link>
          </div>
         
        </div>
      );
    }
  }
  function FemininoAtivado() {
    if (feminino === true) {
      return (
        <div className="bg-white w-40 flex items-center  rounded-xl shadow-2xl absolute">
        <div>
          <Link to="">
          <button className="p-1 w-20 hover:rounded-tl-xl hover:bg-gray-200 cursor-pointer">
            1
          </button>
        </Link>
        <Link to="">
          <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
            2
          </button>
        </Link>
        <Link to="">
          <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
            4
          </button>
        </Link>
        <Link to="">
          <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
            6
          </button>
        </Link>
        <Link to="">
          <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer rounded-bl-xl">
            8
          </button>
        </Link>
        </div>
        <div>
        <Link to="">
          <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer rounded-tr-xl">
            10
          </button>
        </Link>
        <Link to="">
          <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
            12
          </button>
        </Link>
        <Link to="">
          <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
            14
          </button>
        </Link>
        <Link to="">
          <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
            16
          </button>
        </Link>
        <Link to="">
          <button className="p-1 w-20 hover:rounded-br-xl hover:bg-gray-200 cursor-pointer">
            18
          </button>
        </Link>
        </div>
       
      </div>
      );
    }
  }
  function FantasiaAtivado() {
    if (fantasia === true) {
      return (
        <div className="bg-white w-40 flex items-center  rounded-xl shadow-2xl absolute">
          <div>
            <Link to="">
            <button className="p-1 w-20 hover:rounded-tl-xl hover:bg-gray-200 cursor-pointer">
              1
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              2
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              4
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              6
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer rounded-bl-xl">
              8
            </button>
          </Link>
          </div>
          <div>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer rounded-tr-xl">
              10
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              12
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              14
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:bg-gray-200 cursor-pointer">
              16
            </button>
          </Link>
          <Link to="">
            <button className="p-1 w-20 hover:rounded-br-xl hover:bg-gray-200 cursor-pointer">
              18
            </button>
          </Link>
          </div> 
        </div>
      );
    }
  }
  //retorno principal
  return (
    //div principal
    <div className="bg-green-400 h-20 w-screen flex  ">
      {/*logo principal*/}
      <Link to="/" className="">
        <img className="flex h-25 w-30" src={logo} alt="logo" />
      </Link>
      {/*div que define a posiçao do input e dos botoes*/}
      <div className="flex flex-col h-20  items-center lg:flex-row ">
        {/*barra de pesquisar*/}
        <input
          className="bg-white border pl-2 rounded-md mt-1 w-60 sm:w-70 md:w-90 lg:w-100 lg:h-8 lg:mr-5 xl:w-110 xl:mr-5 2xl:w-110 2xl:mr-10 2xl:ml-10"
          type="text"
          placeholder="pesquise aqui"
        />
        {/*div que colocar a nav bar no centro*/}
        <div className="h-20 flex items-center ">
          {/*div do botao*/}
          <div>
            <button
              className="hover:bg-green-500 mr-4 h-10 text-sm cursor-pointer hover:rounded-xl p-2 text-white sm:text-lg md:text-xl "
              onClick={Masculino}
            >
              Masculino
            </button>
            {MasculinoAtivado()}
          </div>
          {/*div do botao*/}
          <div>
            <button
              className="hover:bg-green-500 h-10 mr-4 text-sm cursor-pointer hover:rounded-xl p-2 text-white sm:text-lg md:text-xl"
              onClick={Feminino}
            >
              Feminino
            </button>
            {FemininoAtivado()}
          </div>
          {/*div do botao*/}
          <div>
            <button
              className="hover:bg-green-500 h-10 cursor-pointer text-sm hover:rounded-xl p-2 mr-20 text-white sm:text-lg md:text-xl"
              onClick={Fantasia}
            >
              Fantasia
            </button>
            {FantasiaAtivado()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
