//import { Link } from "react-router-dom" importamos el link para crear los enlaces a las rutas
import { Link } from "react-router-dom"
function Navbar() {
    return (
    <div>
        <h1>Navbar</h1>
        <nav>
            <ul>
                //creamos los enlaces a las rutas con el componente Link y el atributo to con la ruta a la que queremos ir
                <li>
                    <Link to="/homecito">Home</Link>
                </li>
                <li>
                    <Link to="/about">About</Link>
                </li>
                <li>
                    <Link to="/contact">Contact</Link>
                </li>
            </ul>
        </nav>
    </div>
    )
}
export default Navbar