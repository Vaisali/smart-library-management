import { useEffect, useState } from "react";
import API from "../services/api";

function Requests() {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const res = await API.get("/requests/");
      setRequests(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const approveRequest = async (id) => {
    try {
      await API.post(`/requests/approve/${id}/`);
      alert("Request Approved ✅");
      fetchRequests();
    } catch (error) {
      alert("Approval Failed");
    }
  };

  const rejectRequest = async (id) => {
    try {
      await API.post(`/requests/reject/${id}/`);
      alert("Request Rejected ❌");
      fetchRequests();
    } catch (error) {
      alert("Reject Failed");
    }
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Book Requests (Admin Panel)
      </h1>

      {requests.length === 0 ? (
        <p>No requests found</p>
      ) : (
        <div className="space-y-4">

          {requests.map((req) => (
            <div
              key={req.id}
              className="border p-4 rounded-lg shadow bg-white"
            >

              <p>
                <b>Student ID:</b> {req.student}
              </p>

              <p>
                <b>Book ID:</b> {req.book}
              </p>

              <p>
                <b>Status:</b> {req.status}
              </p>

              <p>
                <b>Date:</b> {req.request_date}
              </p>

              {req.status === "pending" && (
                <div className="mt-3 space-x-2">

                  <button
                    onClick={() => approveRequest(req.id)}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => rejectRequest(req.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Reject
                  </button>

                </div>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Requests;