"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

type DemoDoc = {
  id: string;
  source: string;
  text: string;
  keywords: string[];
};

const CORPUS: DemoDoc[] = [
  {
    id: "doc-1",
    source: "hnsw-index.ts",
    text: "HNSW builds a multi-layer navigable small-world graph so approximate nearest-neighbor lookup finishes in logarithmic hops instead of scanning every vector.",
    keywords: ["hnsw", "graph", "vector", "nearest", "neighbor", "search", "index", "latency", "ann", "layers"],
  },
  {
    id: "doc-2",
    source: "bm25.ts",
    text: "BM25 scores exact term matches with inverse document frequency and length normalization, catching identifiers, flags, and error codes dense embeddings can blur.",
    keywords: ["bm25", "keyword", "exact", "term", "idf", "lexical", "error", "code", "match", "search"],
  },
  {
    id: "doc-3",
    source: "fusion.ts",
    text: "Reciprocal Rank Fusion (RRF) merges HNSW vector rankings and BM25 keyword rankings via 1 / (k + rank), avoiding fragile score-scale calibration.",
    keywords: ["rrf", "reciprocal", "rank", "fusion", "hybrid", "merge", "vector", "bm25", "ranking", "search"],
  },
  {
    id: "doc-4",
    source: "agent-graph.py",
    text: "The LangGraph retrieval agent evaluates passage relevance, reformulates weak queries, and enforces a bounded retry cap before emitting source-cited answers.",
    keywords: ["langgraph", "agent", "citation", "source", "relevance", "retry", "query", "rag", "llm", "answer"],
  },
  {
    id: "doc-5",
    source: "ingestion.ts",
    text: "Documents are chunked with sliding overlap, normalized into embeddings, persisted in PostgreSQL, and indexed for instant semantic and keyword recall.",
    keywords: ["chunk", "embedding", "postgres", "postgresql", "ingest", "document", "semantic", "vector", "recall"],
  },
];

const SAMPLE_QUERIES = [
  "hybrid RRF ranking",
  "exact error codes",
  "bounded agent retries",
];

type Mode = "hybrid" | "vector" | "bm25";

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((t) => t.length > 1);
}

function scoreBm25(queryTokens: string[], doc: DemoDoc): number {
  if (!queryTokens.length) return 0;
  const hay = tokenize(doc.text + " " + doc.source);
  let score = 0;
  for (const qt of queryTokens) {
    const tf = hay.filter((t) => t === qt).length;
    if (tf > 0) score += (tf * 2.2) / (tf + 1.2);
  }
  return score;
}

function scoreVector(queryTokens: string[], doc: DemoDoc): number {
  if (!queryTokens.length) return 0;
  const docSet = new Set([...doc.keywords, ...tokenize(doc.text)]);
  let hits = 0;
  for (const qt of queryTokens) {
    if (docSet.has(qt)) {
      hits += 1;
    } else if (
      doc.keywords.some((kw) => kw.includes(qt) || qt.includes(kw))
    ) {
      hits += 0.6;
    }
  }
  return hits / Math.sqrt(queryTokens.length * Math.max(1, doc.keywords.length * 0.4));
}

export function HnswDemo() {
  const [query, setQuery] = useState("hybrid RRF ranking");
  const [mode, setMode] = useState<Mode>("hybrid");

  const results = useMemo(() => {
    const qTokens = tokenize(query);
    const vecRanked = [...CORPUS]
      .map((doc) => ({ doc, score: scoreVector(qTokens, doc) }))
      .sort((a, b) => b.score - a.score);
    const bm25Ranked = [...CORPUS]
      .map((doc) => ({ doc, score: scoreBm25(qTokens, doc) }))
      .sort((a, b) => b.score - a.score);

    const k = 60;
    const vecRankMap = new Map(vecRanked.map((r, i) => [r.doc.id, i + 1]));
    const bm25RankMap = new Map(bm25Ranked.map((r, i) => [r.doc.id, i + 1]));
    const vecScoreMap = new Map(vecRanked.map((r) => [r.doc.id, r.score]));
    const bm25ScoreMap = new Map(bm25Ranked.map((r) => [r.doc.id, r.score]));

    return CORPUS.map((doc) => {
      const vScore = vecScoreMap.get(doc.id) ?? 0;
      const bScore = bm25ScoreMap.get(doc.id) ?? 0;
      const rrfScore =
        1 / (k + (vecRankMap.get(doc.id) ?? 99)) +
        1 / (k + (bm25RankMap.get(doc.id) ?? 99));
      const finalScore =
        mode === "vector" ? vScore : mode === "bm25" ? bScore : rrfScore;
      return { doc, vScore, bScore, rrfScore, finalScore };
    })
      .sort((a, b) => b.finalScore - a.finalScore)
      .slice(0, 3);
  }, [query, mode]);

  return (
    <div className="hnsw-demo" aria-label="Interactive hybrid search preview">
      <div className="hnsw-demo-head">
        <span>Try hybrid search (in-browser simulation)</span>
        <div className="hnsw-demo-modes" role="group" aria-label="Retrieval mode">
          {(["hybrid", "vector", "bm25"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              className={mode === m ? "is-active" : ""}
              onClick={() => setMode(m)}
            >
              {m === "hybrid" ? "Hybrid (RRF)" : m === "vector" ? "Vector" : "BM25"}
            </button>
          ))}
        </div>
      </div>
      <div className="hnsw-demo-input-wrap">
        <Search size={14} aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search passages..."
          aria-label="Search query"
        />
      </div>
      <div className="hnsw-demo-samples">
        {SAMPLE_QUERIES.map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => setQuery(sample)}
          >
            {sample}
          </button>
        ))}
      </div>
      <ul className="hnsw-demo-results">
        {results.map(({ doc, finalScore }) => (
          <li key={doc.id}>
            <div className="hnsw-demo-result-top">
              <span className="hnsw-demo-source">{doc.source}</span>
              <span className="hnsw-demo-score">
                {mode === "hybrid"
                  ? `rrf ${finalScore.toFixed(4)}`
                  : finalScore.toFixed(2)}
              </span>
            </div>
            <p>{doc.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
