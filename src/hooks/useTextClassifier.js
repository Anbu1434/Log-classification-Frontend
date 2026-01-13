import { useState } from "react";
import { useApi } from "./api";

export const useTextClassifier = () => {
  const api = useApi();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const classifyText = async (logMessage, source = "manual") => {
    if (!logMessage) return;

    setLoading(true);
    setError(null);

    try {
      const res = await api.post("/classify/text", {
        source,
        log_message: logMessage,
      });
      setResult(res.data);
    } finally {
      setLoading(false);
    }
  };

  return {
    result,
    loading,
    error,
    classifyText,
  };
};
