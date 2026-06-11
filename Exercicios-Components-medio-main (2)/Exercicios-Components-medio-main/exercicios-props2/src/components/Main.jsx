import '../App.css'

function Main(props){

    return(
        <main className='cardNoticias'>
            <img  className='fotoNoticias' src={props.imagem} alt="" />
            <h3>{props.titulo}</h3>
            <p>{props.conteudo}</p>
        </main>
    )
}

export default Main