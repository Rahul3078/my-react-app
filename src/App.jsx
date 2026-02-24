import Home from './Components/pages/Home'
import Login from './Components/pages/Login'
import Header from './Components/pages/Header'
import './App.css'
import { Routes, Route, useLocation } from "react-router-dom"
import Contact from './Components/pages/Contact'
import Footer from './Components/pages/Footer'
import Signup from './Components/pages/Signup'
import Help from './Components/pages/Help'
import Services from './Components/pages/Services'
import Cart from './Components/pages/Cart'
import Productdetails from './Components/Productdetails'
import Wishlist from './Components/pages/Wishlist'
import ProfilePage from './Components/pages/Profile/ProfilePage'
// import Catogory from './Components/pages/Catogory'

function App() {
  let loction = useLocation()

  // List of routes where header/footer should be hidden
  const hideOnRoutes = ["/login", "/signup"];

  // Check if current path is in the hide list
  const shouldHide = hideOnRoutes.includes(loction.pathname);

  return (
    <>
      <div>
        {!shouldHide && <Header />}
        {/* <Header /> */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/contact' element={<Contact />} />
          {/* <Route path='/services' element={<Services />} /> */}
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/help' element={<Help />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/productdetails/:id' element={<Productdetails />} />
          <Route path='/wishlist' element={<Wishlist />} />

          <Route path='/cart' element={<Cart />} />
          <Route path='/profilePage' element={<ProfilePage />} />

        </Routes>

        {/* <Catogory /> */}
        {!shouldHide && <Footer />}
      </div>

    </>
  )
}

export default App
