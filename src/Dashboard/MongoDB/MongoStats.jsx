import React, { useEffect, useState } from "react";
import axiosInstance from "../../AxiosApi/axiosInstance";

const TOTAL_STORAGE_MB = 512; // fixed total storage in MB for cluster 0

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
    const interval = setInterval(fetchStats, 60000);

    return () => clearInterval(interval);
  }, []);

  if (loading)
    return (
      <p className="text-center text-gray-600 dark:text-gray-300">
        Loading MongoDB stats...
      </p>
    );
  if (error)
    return <p className="text-center text-red-500 font-semibold">{error}</p>;

  const usedStorageMB = (stats.storageSize / 1024 / 1024).toFixed(2);
  const remainingStorageMB = (TOTAL_STORAGE_MB - usedStorageMB).toFixed(2);

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-6 text-center">
        MongoDB Storage Stats
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 dark:border-gray-600 rounded-lg">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="text-left py-3 px-4 border-b border-gray-300 dark:border-gray-600">
                Metric
              </th>
              <th className="text-left py-3 px-4 border-b border-gray-300 dark:border-gray-600">
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-700">
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                Total Storage
              </td>
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                {TOTAL_STORAGE_MB} MB
              </td>
            </tr>
            <tr className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-700">
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                Used Storage
              </td>
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600 text-green-600 font-semibold">
                {usedStorageMB} MB
              </td>
            </tr>
            <tr className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-700">
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                Remaining Storage
              </td>
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                {remainingStorageMB} MB
              </td>
            </tr>
            <tr className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-700">
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                Total Collections (Folders)
              </td>
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                {stats.collections}
              </td>
            </tr>
            <tr className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-700">
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                Total Objects (Object Data)
              </td>
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                {stats.objects}
              </td>
            </tr>
            <tr className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-700">
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                Data Size
              </td>
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                {(stats.dataSize / 1024 / 1024).toFixed(2)} MB
              </td>
            </tr>
            <tr className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-700">
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                Index Size | Disk
              </td>
              <td className="py-2 px-4 border-b border-gray-200 dark:border-gray-600">
                {(stats.indexSize / 1024 / 1024).toFixed(2)} MB
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MongoStats;
