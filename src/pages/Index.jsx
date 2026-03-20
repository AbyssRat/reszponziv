import { NavLink } from "react-router-dom";
const Index = () => {
  return (
    <>
    <header>
    <div className="index-nav">
      <h2>Autókölcsönző nyílvántartó rendszer</h2>
      <p>Reszponzív weboldal (Bootstrap + saját CSS)</p>
      <NavLink href="./autok_listaja.html" className="btn btn-light">Autók listája</NavLink>
      <NavLink href="./uj_auto.html" className="btn btn-transparent">Új autó felvétele</NavLink>
    </div>
  </header>
  <body>
    <div className="container mt-5 pr-5 pl-5">
      <div className="row">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Lista</h5>
              <p className="card-text">Kölcsönözhető autók listája</p>
              <NavLink href="./autok_listaja.html" className="btn btn-primary"
                >Megnyitás</NavLink>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Új autó</h5>
              <p className="card-text">Új autó rögzítése</p>
              <NavLink href="./uj_auto.html" className="btn btn-primary">Megnyitás</NavLink>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Képek</h5>
              <p className="card-text">Autók képeinek módosítása</p>
              <NavLink href="./kep_modositas.html" className="btn btn-primary"
                >Megnyitás</NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
    </>
  );
}

export default Index;