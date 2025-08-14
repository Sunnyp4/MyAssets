import React, { useEffect, useState } from 'react';

type HistoryEntry = {
  created_at: string;
  action: string;
  performed_by: string;
  details: string;
};

type ViewHistoryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  assetId: string;
};

const ViewHistoryModal: React.FC<ViewHistoryModalProps> = ({ isOpen, onClose, assetId }) => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
   const baseUrl = 'http://localhost:4000/api';

  useEffect(() => {
    if (!isOpen) return;

    setLoading(true);
    fetch(`${baseUrl}/assets/${assetId}/history`)
      .then((res) => res.json())
      .then((data) => setHistory(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [assetId, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">Asset History</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-red-600 text-lg">&times;</button>
        </div>

        <div className="max-h-[400px] overflow-y-auto px-6 py-4">
          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : history.length === 0 ? (
            <p className="text-center text-gray-500">No history found for this asset.</p>
          ) : (
            <table className="w-full text-sm text-left border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Date</th>
                  <th className="p-2 border">Action</th>
                  <th className="p-2 border">Performed By</th>
                  <th className="p-2 border">Details</th>
                </tr>
              </thead>
              <tbody>
                {history.map((entry, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="p-2 border">{new Date(entry.created_at).toLocaleString()}</td>
                    <td className="p-2 border">{entry.action}</td>
                    <td className="p-2 border">{entry.performed_by}</td>
                    <td className="p-2 border">{entry.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="flex justify-end p-4 border-t">
          <button
            onClick={onClose}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewHistoryModal;
