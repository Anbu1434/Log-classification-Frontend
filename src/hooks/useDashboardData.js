import { useMemo } from "react";

export const useDashboardData = (rows = []) => {
  return useMemo(() => {
    if (!rows.length) return null;

    const counts = rows.reduce((acc, row) => {
      acc[row.target_label] = (acc[row.target_label] || 0) + 1;
      return acc;
    }, {});

    return {
      labels: Object.keys(counts),
      values: Object.values(counts),
    };
  }, [rows]);
};
