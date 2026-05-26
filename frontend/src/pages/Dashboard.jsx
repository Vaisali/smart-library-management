import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

  const [data, setData] = useState({
    total_books: 0,
    total_requests: 0,
    pending_requests: 0,
    issued_books: 0,
    returned_books: 0
  });

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/requests/dashboard/");
      setData(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load dashboard");
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Library Dashboard 📊
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="p-6 bg-blue-500 text-white rounded-lg shadow">
          <h2 className="text-xl">Total Books</h2>
          <p className="text-3xl font-bold">{data.total_books}</p>
        </div>

        <div className="p-6 bg-yellow-500 text-white rounded-lg shadow">
          <h2 className="text-xl">Total Requests</h2>
          <p className="text-3xl font-bold">{data.total_requests}</p>
        </div>

        <div className="p-6 bg-orange-500 text-white rounded-lg shadow">
          <h2 className="text-xl">Pending Requests</h2>
          <p className="text-3xl font-bold">{data.pending_requests}</p>
        </div>

        <div className="p-6 bg-green-500 text-white rounded-lg shadow">
          <h2 className="text-xl">Issued Books</h2>
          <p className="text-3xl font-bold">{data.issued_books}</p>
        </div>

        <div className="p-6 bg-purple-500 text-white rounded-lg shadow">
          <h2 className="text-xl">Returned Books</h2>
          <p className="text-3xl font-bold">{data.returned_books}</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;