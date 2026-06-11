import '../App.css'
import Header from './Header'
import Main from './Main'
import FotoCarro from '../assets/carroQuebrado.png'
import FotoAviao from '../assets/aviao.png'
import Footer from './Footer'

function Layout(props){

    return(
        <div className='container'>
            <h2>Componente Layout:</h2>
            <Header link1="Home" link2="Agora" link3="No mundo"/>
            <Main titulo="Acidente entre carro e bitrem" conteudo ="Segundo informações preliminares da Polícia Rodoviária Federal (PRF), uma delas ficou em estado grave e ambas foram encaminhadas para atendimento em um hospital na cidade de Santos Dumont."imagem={FotoCarro}/>
            <Main titulo="Segundo avião dos EUA foi derrubado perto do Estreito de Ormuz" conteudo ='Após ataque à caça, Exército do Irã disse ter derrubado uma segunda aeronave militar dos EUA, que sobrevoava próximo do Estreito de Ormuz nesta sexta-feira (3). Segundo informações do "New York Times", o piloto da aeronave era o único tripulante e foi resgatado.' imagem={FotoAviao}/>
            <Footer footer="&copy; 2026 NoticiasGio"/>
        </div>
    )
}

export default Layout