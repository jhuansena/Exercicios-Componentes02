import '../App.css'

function Usuarios(props){

    return(
        <div className="Usuarios">
            <div className="card">
            <div className="info">
            <p>IdUsuario: {props.id}</p>
            <p>Nome: {props.nome}</p>
            <p>Email: <a href="">{props.email}</a></p>
            </div>
            <div className="imagem">
            <img src={props.foto} alt=""/>
            </div>
            </div>
           
        </div>
    )
}

export default Usuarios