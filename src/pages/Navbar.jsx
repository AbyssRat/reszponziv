import { NavLink } from "react-router-dom";


const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
            <NavLink className="navbar-brand" href="./index.html">Autókölcsönző</NavLink>
            <div className="navbar-nav">
                <NavLink className="nav-link" href="./autok_listaja.html">Lista</NavLink>
                <NavLink className="nav-link" href="./uj_auto.html">Új autó</NavLink>
                <NavLink className="nav-link" href="./kep_modositas.html">Képek</NavLink>
            </div>
        </div>
    </nav>
    );
    }

export default Navbar;