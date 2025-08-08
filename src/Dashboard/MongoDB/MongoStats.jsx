import React, { useEffect, useState } from "react";
import axiosInstance from "../../AxiosApi/axiosInstance";

const MongoStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axiosInstance.get("/api/mongo-stats");
        setStats(data.stats);
      } catch (err) {
        setError("Failed to load MongoDB stats");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 60000); // refresh every 60s

    return () => clearInterval(interval);
  }, []);

  if (loading) return <p>Loading MongoDB stats...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>MongoDB Storage Stats</h2>
      <ul>
        <li>
          <strong>Database Name:</strong> {stats.db}
        </li>
        <li>
          <strong>Collections:</strong> {stats.collections}
        </li>
        <li>
          <strong>Objects:</strong> {stats.objects}
        </li>
        <li>
          <strong>Storage Size:</strong>{" "}
          {(stats.storageSize / 1024 / 1024).toFixed(2)} MB
        </li>
        <li>
          <strong>Data Size:</strong>{" "}
          {(stats.dataSize / 1024 / 1024).toFixed(2)} MB
        </li>
        <li>
          <strong>Index Size:</strong>{" "}
          {(stats.indexSize / 1024 / 1024).toFixed(2)} MB
        </li>
      </ul>
    </div>
  );
};

export default MongoStats;
