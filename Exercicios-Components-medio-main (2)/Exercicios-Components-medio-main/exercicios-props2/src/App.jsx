import './index.css'
import FotoGio from './assets/gio.png'
import CardProduto from './components/CardProduto'
import Perfil from './components/Perfil'
import ListaUsuarios from './components/ListaUsuarios'
import Post from './components/Post'
import ListaComentarios from './components/ListaComentarios'
import CardComImagem from './components/CardComImagem'
import Fototenis from './assets/tenis.png'
import Tabela from './components/Tabela'
import Aluno from './components/Aluno'
import Menu from './components/Menu'
import Layout from './components/Layout'

function App() {

    return (
        <div className='main'>
            <Perfil nome="Giovany Piveta" email="giovany@gmail.com" foto={FotoGio} />
            <CardProduto nome="Camisa Azul" preco="119.99" descricao="Camisa Masculina Azul, super confortavel feita para o dia a dia"/>
            <ListaUsuarios/>
            <Post titulo="A humildade" autor="Paulo Freire" conteudo="A humildade exprime uma das raras certezas de que estou certo: a de que ninguém é superior a ninguém."/>
            <ListaComentarios/>
            <CardComImagem titulo="Tênis Nike Downshifter" texto="Quer esteja começando sua jornada de corrida ou seja um especialista ansioso para mudar seu ritmo, o Downshifter 13 está pronto para o passeio." imagem={Fototenis}/>
            <Tabela titulo1="Nome" titulo2="idade" titulo3="Curso"
            conteudo1="Giovany Piveta" conteudo2="24" conteudo3="GTI"/>
            <Aluno nome="Giovany Piveta" nota="Aprovado"/>
            <Menu link1="Inicio" link2="Sobre" link3="Contato"/>
            <Layout/>
        </div>
    )
}

export default App