import '../App.css'
import Comentario from './Comentario'
function ListaComentarios() {

    return (
        <div className='container'>
            <h2>Componente Comentarios:</h2>
           <Comentario autor="Luiz Tesser" conteudo="Tudo na vida depende, do quanto você quer conquistar algo"/>
           <Comentario autor="João Pedro" conteudo="Se quer guerra, terá guerra, se quer paz, quero em dobro"/>
        </div>
    )
}

export default ListaComentarios