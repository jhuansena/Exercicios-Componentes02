import '../App.css'

function Menu(props){

    return(
        <div className="container">
            <h2>Componente Menu:</h2>
            <ul className='menu'>
                <li><a href="#">{props.link1}</a></li>
                <li><a href="#">{props.link2}</a></li>
                <li><a href="#">{props.link3}</a></li>
            </ul>
        </div>
    )
}

export default Menu