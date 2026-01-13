import Navbar from "../components/Navbar";
import TextClassifierCard from "../components/dashboard/TextClassifierCard";
import CsvClassifierCard from "../components/dashboard/CsvClassifierCard";
import "../styles/DashboardPage.css"

export default function DashboardPage() {
  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1 className="dashboard-title">Log Classification Dashboard</h1>

        <div className="dashboard-description">
          <p>
            Upload CSV files or paste log messages to automatically classify log
            entries using AI.
          </p>
        </div>

        <div className="dashboard-grid">
          <TextClassifierCard />
          <CsvClassifierCard />
        </div>
      </div>
    </>
  );
}
