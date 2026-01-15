// Import hooks dari React
import { useState, useEffect } from "react";
// Import axios untuk HTTP request
import axios from "axios";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";

export default function FakultasList() {
  // State untuk menyimpan data Fakultas
  const [fakultas, setFakultas] = useState([]);
  // State loading
  const [loading, setLoading] = useState(true);
  // State error
  const [error, setError] = useState(null);

  // Ambil data Fakultas saat komponen di-mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "https://newexpresssi5a-weld.vercel.app/api/fakultas"
        );
        setFakultas(res.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching Fakultas:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Loading state
  if (loading) return <div>Loading...</div>;
  // Error state
  if (error) return <div>Error: {error}</div>;

  // Handle delete Fakultas
  const handleDelete = (id, nama) => {
    Swal.fire({
      title: "Apakah kamu yakin?",
      text: `Data Fakultas "${nama}" akan dihapus permanen!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, Hapus!",
    }).then((result) => {
      if (result.isConfirmed) {
        const fid = id != null ? String(id) : id;
        axios
          .delete(
            `https://newexpresssi5a-weld.vercel.app/api/fakultas/${fid}`
          )
          .then(() => {
            setFakultas((prev) =>
              prev.filter((f) => {
                const fId = f._id ?? f.id ?? null;
                return String(fId) !== fid;
              })
            );
            Swal.fire("Hapus!", "Data fakultas berhasil dihapus.", "success");
          })
          .catch((error) => {
            console.error("Error menghapus fakultas:", error);
            Swal.fire(
              "Error",
              "Terjadi kesalahan saat menghapus data.",
              "error"
            );
          });
      }
    });
  };

  return (
    <div>
      <h1>Fakultas List</h1>

      <NavLink to="/fakultas/create" className="btn btn-primary mb-3">
        Tambah Fakultas
      </NavLink>

      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Nama Fakultas</th>
            <th>Singkatan</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {fakultas.map((fak) => {
            const fakultasId = fak._id ?? fak.id;

            return (
              <tr key={fakultasId}>
                <td>{fak.nama ?? fak.namafakultas}</td>
                <td>{fak.singkatan ?? fak.namasingkatan}</td>
                <td>
                  <NavLink
                    to={`/fakultas/${fakultasId}`}
                    className="btn btn-warning me-2"
                  >
                    Edit
                  </NavLink>
                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      handleDelete(
                        fakultasId,
                        fak.nama ?? fak.namafakultas
                      )
                    }
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
