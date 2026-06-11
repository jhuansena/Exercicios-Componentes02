import '../App.css'

function CardComImagem(props){

    return(
        <div className="container">
            <h2>Componente Card Com Imagem:</h2>
            <img src={props.imagem} alt=""/>
            <h3>{props.titulo}</h3>
            <p>{props.texto}</p>
        </div>
    )
}

export default CardComImagem