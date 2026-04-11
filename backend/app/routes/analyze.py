from fastapi import APIRouter, UploadFile, File, HTTPException
import pandas as pd
import networkx as nx
from io import StringIO

router = APIRouter()

@router.post("/analyze")
async def analyze_file(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed")

    try:
        content = await file.read()
        df = pd.read_csv(StringIO(content.decode("utf-8", errors="ignore")))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Could not read CSV: {str(e)}")

    required_cols = ["Src IP", "Dst IP", "Label"]
    missing = [col for col in required_cols if col not in df.columns]
    if missing:
        raise HTTPException(status_code=400, detail=f"Missing columns: {missing}")

    sample_df = df[required_cols].dropna().head(1500)

    G = nx.DiGraph()
    for _, row in sample_df.iterrows():
        src = str(row["Src IP"])
        dst = str(row["Dst IP"])
        label = str(row["Label"])
        G.add_edge(src, dst, label=label)

    degrees = dict(G.degree())
    suspicious = sorted(
        [{"ip": ip, "degree": deg} for ip, deg in degrees.items() if deg > 8],
        key=lambda x: x["degree"],
        reverse=True,
    )[:20]

    labels = df["Label"].astype(str).value_counts().to_dict()

    nodes = [{"data": {"id": node, "label": node}} for node in list(G.nodes())[:250]]
    edges = []
    allowed_nodes = {node["data"]["id"] for node in nodes}

    for u, v in list(G.edges())[:350]:
      if u in allowed_nodes and v in allowed_nodes:
        edges.append({"data": {"source": u, "target": v}})

    return {
        "metrics": {
            "total_rows": int(len(df)),
            "total_nodes": int(G.number_of_nodes()),
            "total_edges": int(G.number_of_edges()),
            "suspicious_count": int(len(suspicious)),
        },
        "top_suspicious": suspicious,
        "labels": labels,
        "graph": {
            "nodes": nodes,
            "edges": edges,
        },
    }