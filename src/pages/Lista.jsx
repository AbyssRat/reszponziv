import Navbar from "./Navbar";

const Lista = () => {
    return (
        <>
        <Navbar />
        <body>
    <div className="container">
      <h2>Autók listája</h2>
      <p>Minta adatok</p>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Márka</th>
            <th>Modell</th>
            <th>Évjárat</th>
            <th>Napi díj</th>
            <th>Kép</th>
            <th>Művelet</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Toyota</td>
            <td>Corolla</td>
            <td>2022</td>
            <td>12 000 Ft</td>
            <td>kepek/corolla.jpg</td>
            <td>
              <button className="btn btn-sm btn-outline-danger">Törlés</button>
            </td>
          </tr>
          <tr>
            <td>2</td>
            <td>Ford</td>
            <td>Focus</td>
            <td>2021</td>
            <td>10 000 Ft</td>
            <td>Nincs kép</td>
            <td>
              <button className="btn btn-sm btn-outline-danger">Törlés</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </body>
        </>
    );
    }

export default Lista;