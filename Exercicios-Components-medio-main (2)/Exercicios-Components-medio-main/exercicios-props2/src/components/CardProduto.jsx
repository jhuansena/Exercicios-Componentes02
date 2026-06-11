import '../App.css'

function CardProduto(props){

    return(
        <div className="container">
            <h2>Componente Card Produto:</h2>
            <h2>{props.nome}</h2>
            <h2 className='preco'>R${props.preco}</h2>
            <p>{props.descricao}</p>
        </div>
    )
}

export default CardProduto