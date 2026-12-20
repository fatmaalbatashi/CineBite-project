import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import BookTicket from "./components/BookTicket";

import Login from './components/Login';
import Registration from './components/Registration';
import Admin from './components/Admin';
import AddMovie from './components/AddMovie';
import Home from './components/Home';
import Movies from "./components/Movies";

import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Bookings from "./components/Bookings";
import Location from "./components/Location";
import Profile from "./components/Profile";
import About from "./components/About";
import ChangePassword from "./components/ChangePassword";
import Refreshments from "./components/Refreshments";
import Cart from "./components/Cart";
import AddCinema from './components/AddCinema';

function App(){
    return(
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Login/>}/>
                <Route path="/register" element={<Registration/>}/>
                <Route path="/admin" element={<Admin/>}/>
                <Route path="/admin/add-movie" element={<AddMovie/>}/>
                <Route path="/home" element={<Home/>}/>
                <Route path="/movies" element={<Movies/>}/>
                <Route path="/book-ticket" element={<BookTicket/>}/>
                <Route path="/bookings" element={<Bookings/>}/>
                <Route path="/location" element={<Location/>}/>
                <Route path="/profile" element={<Profile/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/change-password" element={<ChangePassword/>}/>
                <Route path="/refreshments" element={<Refreshments/>}/>
                <Route path="/cart" element={<Cart/>}/>
                <Route path="/admin/add-cinema" element={<AddCinema/>}/>

            </Routes>
        </BrowserRouter>
    );
}

export default App;