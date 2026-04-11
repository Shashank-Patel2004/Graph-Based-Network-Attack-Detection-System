function Dashboard({ file, setFile, handleUpload, loading, error, stats }) {
  return (
    <section className="page card">
      <div className="page-head">
        <div>
          <p className="panel-label">Overview</p>
          <h2>Dashboard</h2>
          <p className="subtitle">Upload your CSV and review the top-level metrics before diving deeper.</p>
        </div>
      </div>

      <div className="upload-card">
        <div>
          <p className="upload-title">Dataset upload</p>
          <p className="upload-copy">Choose the CSV file and run the detector.</p>
        </div>

        <div className="upload-actions">
          <label className="file-btn">
            Choose file
            <input type="file" accept=".csv" onChange={(e) => setFile(e.target.files[0])} />
          </label>
          <button className="primary-btn" onClick={handleUpload} disabled={loading}>
            {loading ? "Analyzing..." : "Upload & Analyze"}
          </button>
        </div>

        <div className="file-meta">
          <span>{file ? file.name : "No file selected"}</span>
          <span>CSV only</span>
        </div>
      </div>

      {error && <div className="error-banner">{String(error)}</div>}

      <div className="metrics-grid">
        <MetricCard label="Total rows" value={Number(stats.total_rows || 0).toLocaleString()} tone="blue" />
        <MetricCard label="Total nodes" value={Number(stats.total_nodes || 0).toLocaleString()} tone="teal" />
        <MetricCard label="Total edges" value={Number(stats.total_edges || 0).toLocaleString()} tone="violet" />
        <MetricCard label="Suspicious IPs" value={Number(stats.suspicious_count || 0).toLocaleString()} tone="amber" />
      </div>
    </section>
  );
}

function MetricCard({ label, value, tone }) {
  return (
    <div className={`metric-card tone-${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default Dashboard;
