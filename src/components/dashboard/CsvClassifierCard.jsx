import { useCsvClassifier } from "../../hooks/useCsvClassifier";
import { useState } from "react";
import "./CsvClassifierCard.css";

export default function CsvClassifierCard() {
  const { rows, loading, error, classifyCsv } = useCsvClassifier();
  const [showPreview, setShowPreview] = useState(true);

  const downloadCsv = () => {
    if (!rows.length) return;

    const headers = Object.keys(rows[0]).join(",");
    const values = rows.map((row) =>
      Object.values(row)
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );

    const blob = new Blob([[headers, ...values].join("\n")], {
      type: "text/csv",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `classified_logs_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <section className="csv-classifier-card">
      <div className="card-header">
        <div className="header-content">
          <div className="title-section">
            <h3>CSV Log Classification</h3>
            {rows.length > 0 && (
              <span className="badge">{rows.length} rows</span>
            )}
          </div>
          {rows.length > 0 && (
            <div className="header-actions">
              <button
                className="btn-preview"
                onClick={() => setShowPreview(!showPreview)}
              >
                {showPreview ? "Hide" : "Show"} Preview
              </button>
              <button className="btn-download" onClick={downloadCsv}>
                Download CSV
              </button>
            </div>
          )}
        </div>
        <p className="card-subtitle">
          Upload CSV files to automatically classify log entries
        </p>
      </div>

      <div className="card-body">
        <div className="upload-section">
          <label className="file-upload-area">
            <input
              type="file"
              accept=".csv"
              onChange={(e) =>
                e.target.files?.[0] && classifyCsv(e.target.files[0])
              }
              className="file-input"
            />
            <div className="upload-content">
              <i className="upload-icon">📁</i>
              <div className="upload-text">
                <p className="upload-title">Drop CSV file here or click to browse</p>
                <p className="upload-subtitle">Supports .csv files up to 10MB</p>
              </div>
            </div>
          </label>
        </div>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Processing CSV file...</p>
            <p className="loading-subtitle">This may take a moment</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <i className="error-icon">⚠️</i>
            <div className="error-content">
              <p className="error-title">Processing Error</p>
              <p className="error-message">{error}</p>
            </div>
          </div>
        )}

        {rows.length > 0 && showPreview && (
          <>
            <div className="preview-section">
              <div className="preview-header">
                <h4>Preview (First 10 rows)</h4>
                <span className="preview-badge">Total: {rows.length} rows</span>
              </div>
              
              <div className="table-container">
                <div className="table-wrapper">
                  <table className="preview-table">
                    <thead>
                      <tr>
                        {Object.keys(rows[0]).map((key) => (
                          <th key={key}>
                            <div className="column-header">
                              <span>{key}</span>
                              <span className="column-type">string</span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.slice(0, 10).map((row, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'even-row' : 'odd-row'}>
                          {Object.values(row).map((val, i) => (
                            <td key={i} className="cell-truncate" title={String(val)}>
                              {String(val)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}