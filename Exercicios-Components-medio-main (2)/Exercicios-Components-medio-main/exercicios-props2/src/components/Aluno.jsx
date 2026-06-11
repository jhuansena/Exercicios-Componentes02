import '../App.css'

function Aluno(props){
    return(
        <div className="container">
            <h2>Componente Aluno:</h2>
            <p>Nome: {props.nome}</p>
            <p>Nota: {props.nota}</p>
        </div>
    )
}

export default Aluno