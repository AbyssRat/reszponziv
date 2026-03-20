import Navbar from "./Navbar";

const Kep = () => {
  return (
    <>
    <Navbar />
    <body>
    <div className="container">
      <h2>Képlink módosítása</h2>
      <form>
        <div className="mb-3">
          <label className="form-label">Autó kiválasztása</label>
          <select className="form-select">
            <option>Toyota Corolla</option>
            <option>Ford Focus</option>
            <option>Honda Civic</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Új kép link</label>
          <input
            type="text"
            className="form-control"
            placeholder="kepek/corolla.jpg"
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">Submit</button>
      </form>
    </div>
  </body>
    </>
  );
}

export default Kep;