import { useState } from "react";
import { API_BASE } from "./config";
import "./App.css";

export default function AddUser() {
  const [form, setForm] = useState({
    ho: "",
    ten: "",
    email: "",
    tuoi: "",
    gioiTinh: "",
    daKetHon: false,
    diaChi: "",
    queQuan: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}/api/User`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      alert("✅ Thêm thành công!");
      setForm({
        ho: "",
        ten: "",
        email: "",
        tuoi: "",
        gioiTinh: "",
        daKetHon: false,
        diaChi: "",
        queQuan: "",
      });
    } else {
      alert("❌ Lỗi khi thêm người dùng!");
    }
  };

  return (
    <div className="container">
      <h2 className="title">🧍‍♂️ Nhập thông tin người dùng</h2>
      <form className="form-card" onSubmit={handleSubmit}>
        <input name="ho" placeholder="Họ" value={form.ho} onChange={handleChange} />
        <input name="ten" placeholder="Tên" value={form.ten} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="tuoi" type="number" placeholder="Tuổi" value={form.tuoi} onChange={handleChange} />

        <select name="gioiTinh" value={form.gioiTinh} onChange={handleChange}>
          <option value="">-- Chọn giới tính --</option>
          <option value="Nam">Nam</option>
          <option value="Nữ">Nữ</option>
          <option value="Khác">Khác</option>
        </select>

        <label className="checkbox">
          <input type="checkbox" name="daKetHon" checked={form.daKetHon} onChange={handleChange} />
          Đã kết hôn
        </label>

        <input name="diaChi" placeholder="Địa chỉ" value={form.diaChi} onChange={handleChange} />
        <input name="queQuan" placeholder="Quê quán" value={form.queQuan} onChange={handleChange} />

        <button type="submit" className="btn-save">💾 Lưu</button>
      </form>
    </div>
  );
}
