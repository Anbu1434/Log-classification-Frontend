import { useState } from "react";
import { useApi } from "./api";

export const useCsvClassifier = () => {
  const api = useApi();
  const [rows, setRows] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const classifyCsv = async (file) => {
    if (!file) {
      setError('No file provided');
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setError(null);

    try {
      const res = await api.post("/classify/csv", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });


      setRows(Array.isArray(res.data) ? res.data : []);
    } finally {
      setLoading(false);
    }
  };

  return { rows, loading, error, classifyCsv };
};
