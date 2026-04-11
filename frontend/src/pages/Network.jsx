import CytoscapeComponent from "react-cytoscapejs";

function Network({ graphElements, loading }) {
  const cyStylesheet = [
    {
      selector: "node",
      style: {
        label: "data(displayLabel)",
        "background-color": "mapData(isSuspicious, 0, 1, #22c55e, #f59e0b)",
        color: "#e5e7eb",
        "font-size": 8,
        width: "mapData(isSuspicious, 0, 1, 16, 28)",
        height: "mapData(isSuspicious, 0, 1, 16, 28)",
        "text-valign": "top",
        "text-halign": "center",
        "text-margin-y": -10,
      },
    },
    {
      selector: "edge",
      style: {
        width: 1.2,
        "line-color": "rgba(148,163,184,0.30)",
        opacity: 0.7,
        "curve-style": "bezier",
      },
    },
  ];

  return (
    <section className="page card">
      <div className="page-head">
        <div>
          <p className="panel-label">Graph exploration</p>
          <h2>Network View</h2>
          <p className="subtitle">Explore the full graph and zoom into suspicious nodes highlighted in amber.</p>
        </div>
        <span className="panel-badge">{graphElements.length} elements</span>
      </div>

      <div className="graph-shell graph-fullpage">
        {loading ? (
          <EmptyState title="Analyzing dataset..." text="Please wait while the graph is being prepared." />
        ) : graphElements.length > 0 ? (
          <CytoscapeComponent
            key={graphElements.length}
            elements={graphElements}
            style={{ width: "100%", height: "100%" }}
            layout={{
              name: "cose",
              animate: false,
              fit: true,
              padding: 60,
              nodeRepulsion: 16000,
              idealEdgeLength: 110,
              edgeElasticity: 120,
              gravity: 0.35,
            }}
            cy={(cy) => {
              setTimeout(() => {
                cy.resize();
                cy.fit(undefined, 40);
                cy.center();
              }, 100);
            }}
            stylesheet={cyStylesheet}
            wheelSensitivity={0.2}
            userZoomingEnabled={true}
            userPanningEnabled={true}
            boxSelectionEnabled={false}
          />
        ) : (
          <EmptyState title="No graph yet" text="Upload and analyze a CSV from the Dashboard page first." />
        )}
      </div>
    </section>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">⟡</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export default Network;
