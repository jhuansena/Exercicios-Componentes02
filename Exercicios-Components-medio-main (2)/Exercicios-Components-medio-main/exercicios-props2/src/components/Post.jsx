import '../App.css'

function Post(props){

    return(
        <div className="container">
            <h2>Componente Post:</h2>
            <h3>{props.titulo}</h3>
            <em>"{props.conteudo}" <h4>-{props.autor}</h4></em>
        </div>
    )
}

export default Post