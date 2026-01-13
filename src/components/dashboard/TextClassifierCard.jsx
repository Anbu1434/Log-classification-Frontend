import { useState } from "react";
import { useTextClassifier } from "../../hooks/useTextClassifier";
import "./TextClassifierCard.css";
export default function TextClassifierCard() {
  const [log, setLog] = useState("");
  const { result, loading, classifyText } = useTextClassifier();

  return (
    <section className="text-classifier-card">
      <div className="card-header">
        <h3>Classify Log Message</h3>
      </div>

      <div className="card-body">
        <textarea
          placeholder="Paste log message..."
          value={log}
          onChange={(e) => setLog(e.target.value)}
          className="log-textarea"
        />

        <button
          className="classify-button"
          disabled={!log.trim() || loading}
          onClick={() => classifyText(log)}
        >
          {loading ? "Classifying..." : "Classify"}
        </button>

        {result && (
          <div className="result-display">
            <p className="result">
              <strong>Label:</strong> {result.target_label}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}