import '../App.css'

function Tabela(props){

    return(
        <div className="container">
            <h2>Componente Tabela:</h2>
            <table>
                <tr>
                    <th>{props.titulo1}</th>
                    <th>{props.titulo2}</th>
                    <th>{props.titulo3}</th>
                </tr>
                <tr>
                    <td>{props.conteudo1}</td>
                    <td>{props.conteudo2}</td>
                    <td>{props.conteudo3}</td>
                </tr>
            </table>
        </div>
    )
}

export default Tabela