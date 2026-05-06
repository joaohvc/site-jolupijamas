import Banner from "../Componente/banner/banner"
import Footer from "../Componente/footer/footer.jsx"
import Header from "../Componente/header/Header.jsx"
import PijamasDestaque from "../Componente/pijamasDestaque/pijamasDestaque"

function Home(){
    return(
        <div  className="overflow-x-hidden">
            <Header/>
            <Banner/>
            <h1 className="text-2xl ml-3 mt-7 mb-10 p-2 bg-green-400 w-70 rounded-lg text-white">PIJAMAS EM DESTAQUE</h1>
            <PijamasDestaque/>
            <Footer/>
        </div>
    )
}

export default Home