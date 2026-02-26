import { useState, useCallback } from "react";
import useWebSocket from "../hooks/useWebSocket";
import RecordsTable from "./RecordsTable";
import SuccessRate from "./SuccessRate";

export default function Dashboard() {
  const [records, setRecords] = useState([]);
  const [successRate, setSuccessRate] = useState(0);

  const handleMessage = useCallback((data) => {
    setRecords(prev => [data.record, ...prev].slice(0, 200));
    setSuccessRate(data.successRate);
  }, []);

  useWebSocket(handleMessage);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Encrypted Time-Series Dashboard</h2>
      <SuccessRate rate={successRate} />
      <RecordsTable records={records} />
    </div>
  );
}