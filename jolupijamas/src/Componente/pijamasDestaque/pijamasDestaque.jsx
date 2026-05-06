function PijamasDestaque() {
  let pijamasDestaque = [
    {
      nome: "PIJAMAS DO DINOSSAURO",
      tamanho: 12,
      tipo: "masculino",
      preco: "55,50",
    },
    {
      nome: "PIJAMAS DO DINOSSAURO",
      tamanho: 10,
      tipo: "masculino",
      preco: "55,50",
    },
    {
      nome: "PIJAMAS DO DINOSSAURO",
      tamanho: 8,
      tipo: "masculino",
      preco: "55,50",
    },
    {
      nome: "PIJAMAS DO DINOSSAURO",
      tamanhos: [8,5],
      tipo: "masculino",
      preco: "55,50",
    },
    {
      nome: "PIJAMAS DO DINOSSAURO",
      tamanho: 8,
      tipo: "masculino",
      preco: "55,50",
    },
    {
      nome: "PIJAMAS DO DINOSSAURO",
      tamanho: 8,
      tipo: "masculino",
      preco: "55,50",
    },
    {
      nome: "PIJAMAS DO DINOSSAURO",
      tamanho: 8,
      tipo: "masculino",
      preco: "55,50",
      imagem:'https://picsum.photos/200/300'
    },
  ];
  return (
    <div className="flex w-screen justify-center">
      <div className="">
        <div className=" mb-10 grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {pijamasDestaque.map((pijamas) => {
            return (
              <div className="bg-gray-200 w-80 h-100 rounded-xl shadow-xl mr-5 ml-5 mb-10 p-2 cursor-pointer">
                <h1 className="font-bold">{pijamas.nome}</h1>
                <h1 className="font-bold">tamanho:{pijamas.tamanhos}</h1>
                <h1 className="font-bold ">{pijamas.tipo}</h1>
                <h1 className="font-bold">{pijamas.preco}</h1>
                <img src={pijamas.imagem} alt="" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default PijamasDestaque;
