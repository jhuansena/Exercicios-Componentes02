import '../App.css'

function Perfil(props){

    return(
        <div className="container">
            <h2>Componente Perfil:</h2>
            <p>Nome: {props.nome}</p>
            <p>Email: <a href="">{props.email}</a></p>
            <img src={props.foto} alt=""/>
        </div>
    )
}

export default Perfil