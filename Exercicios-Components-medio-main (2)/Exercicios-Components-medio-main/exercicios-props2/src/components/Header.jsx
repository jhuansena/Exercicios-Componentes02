import '../App.css'

function Header(props){

    return(
        <header className="container">
            <nav>
            <ul className='links'>
                <li><a href="#">{props.link1}</a></li>
                <li><a href="#">{props.link2}</a></li>
                <li><a href="#">{props.link3}</a></li>
            </ul>
            <input className='pesquisa' type="text" placeholder='Pesquisar'/>
            </nav>
        </header>
    )
}

export default Header