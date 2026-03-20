import Navbar from "./Navbar";

const Uj = () => {
    return (
        <>
        <Navbar />
        <body>
    <div className="container">
      <h2>Új autó felvétele</h2>
      <form>
        <div className="mb-3">
          <label className="form-label">Márka</label>
          <input type="text" className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Modell</label>
          <input type="text" className="form-control" />
        </div>
        <div className="row">
          <div className="col-6 mb-3">
            <label className="form-label">Évjárat</label>
            <input type="number" className="form-control" />
          </div>
          <div className="col-6 mb-3">
            <label className="form-label">Napi díj (ft)</label>
            <input type="number" className="form-control" />
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label">Kép linkje</label>
          <input
            type="text"
            className="form-control"
            placeholder="kepek/auto.jpg"
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">Submit</button>
      </form>
    </div>
  </body>
        </>
    );
}

export default Uj;