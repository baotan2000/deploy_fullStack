import { useState } from "react";
import AddUser from "./AddUser";
import ListUser from "./ListUser";

function App() {
  const [view, setView] = useState("list");

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setView("list")}>📋 Xem danh sách</button>
      <button onClick={() => setView("add")}>➕ Thêm mới</button>
      <hr />
      {view === "list" ? <ListUser /> : <AddUser />}
    </div>
  );
}

export default App;
