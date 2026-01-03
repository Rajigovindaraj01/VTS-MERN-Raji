import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    department: "",
    marks: ""
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      fetchStudents();
    }
  }, []);

  const fetchStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  const addStudent = async () => {
    await API.post("/students", form);
    setForm({ name: "", rollNo: "", department: "", marks: "" });
    fetchStudents();
  };

  const editStudent = (s) => {
    setEditId(s._id);
    setForm(s);
  };

  const updateStudent = async () => {
    await API.put(`/students/${editId}`, form);
    setEditId(null);
    setForm({ name: "", rollNo: "", department: "", marks: "" });
    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await API.delete(`/students/${id}`);
    fetchStudents();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome "{user?.name}"</h2>
      <button onClick={logout}>Logout</button>

      {user?.role === "teacher" && (
        <>
          <h3>{editId ? "Edit Student" : "Add Student"}</h3>

          <input placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} />

          <input placeholder="Roll No"
            value={form.rollNo}
            onChange={e => setForm({ ...form, rollNo: e.target.value })} />

          <input placeholder="Department"
            value={form.department}
            onChange={e => setForm({ ...form, department: e.target.value })} />

          <input placeholder="Marks" type="number"
            value={form.marks}
            onChange={e => setForm({ ...form, marks: e.target.value })} />

          {editId ? (
            <>
              <button onClick={updateStudent}>Update</button>
              <button onClick={() => setEditId(null)}>Cancel</button>
            </>
          ) : (
            <button onClick={addStudent}>Add</button>
          )}
        </>
      )}

      <h3>Students List</h3>

      {students.map(s => (
        <div key={s._id} className="student-list">
          <div>{s.name}</div>
          <div>{s.rollNo}</div>
          <div>{s.department}</div>
          <div>{s.marks}</div>

          {user?.role === "teacher" && (
            <>
              <button onClick={() => editStudent(s)}>Edit</button>
              <button onClick={() => deleteStudent(s._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
