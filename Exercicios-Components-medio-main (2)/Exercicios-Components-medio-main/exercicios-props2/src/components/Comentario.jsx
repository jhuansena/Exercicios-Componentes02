import '../App.css'

function Comentario(props){

    return(
        <div className="container">
            <h3>-{props.autor}</h3>
            <em>"{props.conteudo}"</em>
        </div>
    )
}

export default Comentario