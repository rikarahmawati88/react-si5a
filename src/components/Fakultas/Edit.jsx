// Import useState & useEffect
import { useState, useEffect } from "react";
// Import axios
import axios from "axios";
// Import react-router
import { useNavigate, useParams } from "react-router-dom";

export default function EditFakultas() {
	const navigate = useNavigate();
	const { id } = useParams();

	const [formData, setFormData] = useState({
		nama: "",
		singkatan: "",
	});

	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	// Handle input change
	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((s) => ({ ...s, [name]: value }));
	};

	// Handle submit
	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!formData.nama || !formData.singkatan) {
			setError("Semua field harus diisi!");
			return;
		}

		setLoading(true);
		try {
			const payload = {
				nama: formData.nama.trim(),
				singkatan: formData.singkatan.trim(),
			};

			await axios.patch(
				`https://newexpresssi5a-weld.vercel.app/api/fakultas/${id}`,
				payload
			);

			navigate("/fakultas");
		} catch (err) {
			console.error(err);
			setError(
				err.response?.data?.message ||
					err.message ||
					"Terjadi kesalahan saat menyimpan data"
			);
		} finally {
			setLoading(false);
		}
	};

	// Ambil data fakultas (GET ALL → cari by ID)
	useEffect(() => {
		const fetch = async () => {
			try {
				setLoading(true);

				const res = await axios.get(
					"https://newexpresssi5a-weld.vercel.app/api/fakultas"
				);

				const list = Array.isArray(res.data) ? res.data : [];

				const f = list.find(
					(item) => String(item._id ?? item.id) === String(id)
				);

				if (!f) {
					throw new Error("Data fakultas tidak ditemukan");
				}

				setFormData({
					nama: f.nama ?? f.namafakultas ?? "",
					singkatan: f.singkatan ?? f.namasingkatan ?? "",
				});

				setError(null);
			} catch (err) {
				console.error(err);
				setError(err.message || String(err));
			} finally {
				setLoading(false);
			}
		};

		if (id) fetch();
	}, [id]);

	return (
		<div className="container mt-5">
			<h2 className="mb-4">Edit Fakultas</h2>

			{error && (
				<div className="alert alert-danger" role="alert">
					{error}
				</div>
			)}

			<form onSubmit={handleSubmit}>
				<div className="mb-3">
					<label htmlFor="nama" className="form-label">
						Nama Fakultas
					</label>
					<input
						type="text"
						className="form-control"
						id="nama"
						name="nama"
						value={formData.nama}
						onChange={handleChange}
						disabled={loading}
					/>
				</div>

				<div className="mb-3">
					<label htmlFor="singkatan" className="form-label">
						Singkatan
					</label>
					<input
						type="text"
						className="form-control"
						id="singkatan"
						name="singkatan"
						value={formData.singkatan}
						onChange={handleChange}
						disabled={loading}
					/>
				</div>

				<div className="d-flex gap-2">
					<button
						type="submit"
						className="btn btn-primary"
						disabled={loading}
					>
						{loading ? "Menyimpan..." : "Simpan"}
					</button>
					<button
						type="button"
						className="btn btn-secondary"
						onClick={() => navigate("/fakultas")}
						disabled={loading}
					>
						Batal
					</button>
				</div>
			</form>
		</div>
	);
}
