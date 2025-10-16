import { useEffect, useState } from "react";
import { API_BASE } from "./config";
import "./App.css"; // Thêm dòng này

export default function ListUser() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/User`)
      .then((res) => res.json())
      .then(setUsers);
  }, []);

  return (
    <div className="container">
      <h2 className="title">📋 Danh sách người dùng</h2>
      <div className="table-wrapper">
        <table className="user-table">
          <thead>
            <tr>
              <th>Họ</th>
              <th>Tên</th>
              <th>Email</th>
              <th>Tuổi</th>
              <th>Giới tính</th>
              <th>Đã kết hôn</th>
              <th>Địa chỉ</th>
              <th>Quê quán</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.ho}</td>
                <td>{u.ten}</td>
                <td>{u.email}</td>
                <td>{u.tuoi}</td>
                <td>{u.gioiTinh}</td>
                <td>{u.daKetHon ? "✅" : "❌"}</td>
                <td>{u.diaChi}</td>
                <td>{u.queQuan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
