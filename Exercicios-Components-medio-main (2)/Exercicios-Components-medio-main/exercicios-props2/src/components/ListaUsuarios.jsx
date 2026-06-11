import Usuarios from './Usuarios'
import FotoGio from '../assets/gio.png'
import FotoRoberto from '../assets/roberto.png'
import FotoBelishe from '../assets/belishe.png'
import '../App.css'
function ListaUsuarios() {

    return (
        <div className='container'>
            <h2>Componente Usuarios:</h2>
            <Usuarios id="user1" nome="Giovany Piveta" email="giovany@gmail.com"foto={FotoGio}/>
            <Usuarios id="user2" nome="Roberto Carlos" email="Carlinhos@gmail.com"foto={FotoRoberto}/>
            <Usuarios id="user3" nome="Billie Eilish" email="Belishe@gmail.com"foto={FotoBelishe}/>
        </div>
    )
}

export default ListaUsuarios