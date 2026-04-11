function Summary({ suspicious, labels }) {
  const labelEntries = Object.entries(labels).slice(0, 10);

  return (
    <section className="page card">
      <div className="page-head">
        <div>
          <p className="panel-label">Investigation</p>
          <h2>Detection Summary</h2>
          <p className="subtitle">Review suspicious IPs and traffic label distribution.</p>
        </div>
      </div>

      <div className="two-column-layout">
        <article className="section-card">
          <div className="panel-head">
            <div>
              <p className="panel-label">Suspicious nodes</p>
              <h3>Top suspicious IPs</h3>
            </div>
            <span className="panel-badge">Top {suspicious.length}</span>
          </div>

          {suspicious.length > 0 ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>IP</th>
                    <th>Degree</th>
                  </tr>
                </thead>
                <tbody>
                  {suspicious.map((item, idx) => (
                    <tr key={`${item.ip}-${idx}`}>
                      <td>{item.ip}</td>
                      <td>{item.degree}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState title="No data yet" text="Upload a CSV from the Dashboard page first." />
          )}
        </article>

        <article className="section-card">
          <div className="panel-head">
            <div>
              <p className="panel-label">Classification</p>
              <h3>Label distribution</h3>
            </div>
            <span className="panel-badge">{Object.keys(labels).length} classes</span>
          </div>

          <div className="label-list">
            {labelEntries.length > 0 ? (
              labelEntries.map(([label, count]) => (
                <div key={label} className="label-row">
                  <span>{label}</span>
                  <strong>{Number(count).toLocaleString()}</strong>
                </div>
              ))
            ) : (
              <EmptyState title="No labels yet" text="Run the analysis from the Dashboard page first." />
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="empty-state compact-empty">
      <div className="empty-icon">⟡</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default Summary;
