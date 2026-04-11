import { NavLink, Route, Routes } from "react-router-dom";
import { useMemo, useState } from "react";
import axios from "axios";
import Dashboard from "./pages/Dashboard";
import Summary from "./pages/Summary";
import Network from "./pages/Network";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a CSV file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setError("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(response.data);
    } catch (err) {
      console.error("Upload error:", err);
      setError(err?.response?.data?.detail || "Analysis failed. Check backend and try again.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const stats = result?.metrics || {
    total_rows: 0,
    total_nodes: 0,
    total_edges: 0,
    suspicious_count: 0,
  };

  const suspicious = Array.isArray(result?.top_suspicious) ? result.top_suspicious : [];
  const labels = result?.labels && typeof result.labels === "object" ? result.labels : {};

  const suspiciousSet = useMemo(() => new Set(suspicious.map((item) => String(item.ip))), [suspicious]);

  const graphElements = useMemo(() => {
    if (!result?.graph) return [];

    const safeNodes = Array.isArray(result.graph.nodes)
      ? result.graph.nodes
          .filter((item) => item && item.data && item.data.id)
          .map((item) => {
            const isSuspicious = suspiciousSet.has(String(item.data.id)) ? 1 : 0;
            return {
              ...item,
              data: {
                ...item.data,
                isSuspicious,
                displayLabel: isSuspicious ? item.data.id : "",
              },
            };
          })
      : [];

    const safeEdges = Array.isArray(result.graph.edges)
      ? result.graph.edges.filter((item) => item && item.data && item.data.source && item.data.target)
      : [];

    return [...safeNodes, ...safeEdges];
  }, [result, suspiciousSet]);

  return (
    <div className="app-shell">
      <div className="bg-grid" />
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      <aside className="sidebar card">
        <div>
          <p className="eyebrow">Graph-based network attack detection</p>
          <h1 className="brand-title">Attack Detector</h1>
          <p className="sidebar-copy">Analyze traffic, inspect suspicious IPs, and explore the full graph.</p>
        </div>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Dashboard</NavLink>
          <NavLink to="/summary" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Detection Summary</NavLink>
          <NavLink to="/network" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Network View</NavLink>
        </nav>

        <div className="status-block">
          <div className="status-pill">
            <span className="dot" />
            API connected
          </div>
          <p className="muted small-text">Use the Dashboard page to upload a CSV before visiting the other pages.</p>
        </div>
      </aside>

      <main className="page-shell">
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                file={file}
                setFile={setFile}
                handleUpload={handleUpload}
                loading={loading}
                error={error}
                stats={stats}
              />
            }
          />
          <Route path="/summary" element={<Summary suspicious={suspicious} labels={labels} />} />
          <Route path="/network" element={<Network graphElements={graphElements} loading={loading} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
