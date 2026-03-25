import { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

function App() {
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [editingId, setEditingId] = useState(null);

  // 🔄 Load data from Firebase
  useEffect(() => {
    const fetchJobs = async () => {
      const data = await getDocs(collection(db, "jobs"));
      setJobs(
        data.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id
        }))
      );
    };

    fetchJobs();
  }, []);

  // ➕ Add or Update
  const addOrUpdateJob = async () => {
    if (!company || !role) return;

    if (editingId) {
      await updateDoc(doc(db, "jobs", editingId), {
        company,
        role
      });
      setEditingId(null);
    } else {
      await addDoc(collection(db, "jobs"), {
        company,
        role,
        status: "Applied"
      });
    }

    setCompany("");
    setRole("");

    // refresh data
    const data = await getDocs(collection(db, "jobs"));
    setJobs(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  // ❌ Delete
  const deleteJob = async (id) => {
    await deleteDoc(doc(db, "jobs", id));

    const data = await getDocs(collection(db, "jobs"));
    setJobs(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  // ✏️ Edit
  const editJob = (job) => {
    setCompany(job.company);
    setRole(job.role);
    setEditingId(job.id);
  };

  // 🔁 Update status
  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "jobs", id), { status });

    const data = await getDocs(collection(db, "jobs"));
    setJobs(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "auto",
        padding: "20px",
        fontFamily: "Arial"
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        Job Application Tracker
      </h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px"
        }}
      >
        <input
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          style={{ flex: 1, padding: "10px" }}
        />

        <input
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ flex: 1, padding: "10px" }}
        />

        <button
          onClick={addOrUpdateJob}
          style={{
            padding: "10px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none"
          }}
        >
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {jobs.map((job) => (
          <li
            key={job.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px"
            }}
          >
            <strong>{job.company}</strong> - {job.role}

            <div style={{ marginTop: "10px" }}>
              <select
                value={job.status}
                onChange={(e) =>
                  updateStatus(job.id, e.target.value)
                }
              >
                <option>Applied</option>
                <option>Interview</option>
                <option>Rejected</option>
              </select>

              <button
                onClick={() => editJob(job)}
                style={{
                  marginLeft: "10px",
                  backgroundColor: "#2196F3",
                  color: "white",
                  border: "none",
                  padding: "5px 10px"
                }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteJob(job.id)}
                style={{
                  marginLeft: "10px",
                  backgroundColor: "#f44336",
                  color: "white",
                  border: "none",
                  padding: "5px 10px"
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;