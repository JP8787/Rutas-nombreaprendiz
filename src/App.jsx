//import {BrowserRouterRouter, Route, Routes} from 'react-router-dom' para importar los componentes necesarios para crear las rutas
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css'
import About from './About'
import Contact from './Contact'
import Home from './Home'
import Navbar from './Navbar'

function App() {
  return (
    <div>
      //creamos el componente BrowserRouter para envolver toda la aplicación y poder usar las rutas
      <BrowserRouter>
      //creamos el componente Navbar para mostrar el menú de navegación en todas las páginas
      <Navbar></Navbar>
      <Routes>
        //creamos las rutas con el componente Route y el atributo path para definir la ruta y el atributo element para definir el componente que se mostrará en esa ruta
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/homecito' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/contact' element={<Contact></Contact>}></Route>
      </Routes>
      </BrowserRouter>

    </div>
    
    
  )
}

export default App
