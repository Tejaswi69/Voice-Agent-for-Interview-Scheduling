


import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import api from "../services/api";

const Appointment = () => {
  const [appointments, setAppointments] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    candidate_id: "",
    job_id: "",
    date_time: "",
    status: "confirmed",
  });

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [appointmentsRes, candidatesRes, jobsRes] = await Promise.all([
          api.get("/appointments"),
          api.get("/candidates"),
          api.get("/jobs"),
        ]);
        setAppointments(appointmentsRes.data);
        setCandidates(candidatesRes.data);
        setJobs(jobsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load data.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const date = new Date(form.date_time);
      const parsedDatetime = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(
        date.getHours()
      ).padStart(2, "0")}:${String(date.getMinutes()).padStart(
        2,
        "0"
      )}:${String(date.getSeconds()).padStart(2, "0")}`;
      const updatedForm = { ...form, date_time: parsedDatetime };

      await api.post("/appointments", updatedForm);
      setForm({
        candidate_id: "",
        job_id: "",
        date_time: "",
        status: "confirmed",
      });

      const res = await api.get("/appointments");
      setAppointments(res.data);
      toast.success("Appointment scheduled successfully!");
    } catch (error) {
      console.error("Error scheduling:", error);
      toast.error("Failed to schedule.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCandidateName = (id) => {
    const candidate = candidates.find((c) => c.id === parseInt(id));
    return candidate ? candidate.name : `Candidate #${id}`;
  };

  const getJobTitle = (id) => {
    const job = jobs.find((j) => j.id === parseInt(id));
    return job ? job.title : `Job #${id}`;
  };

  const formatDateTime = (dateTimeStr) => {
    try {
      const date = new Date(dateTimeStr);
      return new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      }).format(date);
    } catch {
      return dateTimeStr;
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200";
      case "completed":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const deleteAppointment = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;
    setIsLoading(true);
    try {
      await api.delete(`/appointments/${id}`);
      setAppointments(appointments.filter((a) => a.id !== id));
      toast.success("Appointment deleted.");
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Delete failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const markAsCompleted = async (id) => {
    setIsLoading(true);
    try {
      await api.put(`/appointments/${id}`, { status: "completed" });
      setAppointments(
        appointments.map((a) =>
          a.id === id ? { ...a, status: "completed" } : a
        )
      );
      toast.success("Marked as completed!");
    } catch (error) {
      console.error("Status update error:", error);
      toast.error("Update failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Toaster />
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Appointment Management
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Form Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Schedule Interview
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Use this form to manually schedule an interview.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="candidate" className="block text-sm font-medium">
                Candidate
              </label>
              <select
                id="candidate"
                value={form.candidate_id}
                onChange={(e) =>
                  setForm({ ...form, candidate_id: e.target.value })
                }
                required
                disabled={isSubmitting}
                className="w-full mt-1 px-4 py-2 border rounded-md"
              >
                <option value="">Select candidate</option>
                {candidates.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.phone && `(${c.phone})`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="job" className="block text-sm font-medium">
                Position
              </label>
              <select
                id="job"
                value={form.job_id}
                onChange={(e) => setForm({ ...form, job_id: e.target.value })}
                required
                disabled={isSubmitting}
                className="w-full mt-1 px-4 py-2 border rounded-md"
              >
                <option value="">Select position</option>
                {jobs.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="datetime" className="block text-sm font-medium">
                Interview Date & Time
              </label>
              <input
                type="datetime-local"
                id="datetime"
                value={form.date_time}
                onChange={(e) =>
                  setForm({ ...form, date_time: e.target.value })
                }
                required
                disabled={isSubmitting}
                className="w-full mt-1 px-4 py-2 border rounded-md"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition ${
                isSubmitting ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? "Scheduling..." : "Schedule Interview"}
            </button>
          </form>
        </div>

        {/* Appointment List Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Scheduled Interviews
          </h3>
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin h-6 w-6 border-4 border-indigo-500 rounded-full border-t-transparent"></div>
            </div>
          ) : appointments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No appointments yet.
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
              {appointments.map((app) => (
                <div
                  key={app.id}
                  className="border rounded-lg p-4 bg-gray-50 flex justify-between items-start"
                >
                  <div>
                    <h4 className="font-medium text-gray-800">
                      {getCandidateName(app.candidate_id)}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {getJobTitle(app.job_id)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatDateTime(app.date_time)}
                    </p>
                    <span
                      className={`inline-block mt-2 px-2 py-1 text-xs rounded ${getStatusColor(
                        app.status
                      )} border`}
                    >
                      {app.status}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {app.status !== "completed" && (
                      <button
                        onClick={() => markAsCompleted(app.id)}
                        className="text-xs text-white bg-green-600 hover:bg-green-700 px-3 py-1 rounded"
                      >
                        Mark Completed
                      </button>
                    )}
                    <button
                      onClick={() => deleteAppointment(app.id)}
                      className="text-xs text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointment;
