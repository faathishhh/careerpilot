import { useEffect, useState } from "react";
import {
    BriefcaseBusiness,
    Search,
    Plus,
    MapPin,
    CalendarDays,
    Trash2,
    Pencil
} from "lucide-react";

import API from "../api/axios";
import toast from "react-hot-toast";

const JobTracker = () => {
    const initialFormData = {
        companyName: "",
        jobTitle: "",
        jobLocation: "",
        jobType: "Full-time",
        salary: "",
        status: "Saved",
        jobUrl: "",
        notes: ""
    };

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [statusFilter, setStatusFilter] = useState("All");
    const [formData, setFormData] = useState(initialFormData);

    const fetchApplications = async () => {
        try {
            const response = await API.get("/jobs");

            setApplications(response.data.applications);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load applications"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const filteredApplications = applications.filter((job) =>
        (job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()))
        && (statusFilter === "All" || job.status === statusFilter)
    );

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await API.put(`/jobs/${editingId}`, formData);
            } else {
                await API.post("/jobs", formData);
            }

            toast.success(
                editingId
                    ? "Application updated successfully!"
                    : "Application added successfully!"
            );

            setIsModalOpen(false);

            setFormData(initialFormData);

            fetchApplications();
            setEditingId(null);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to save application"
            );
        }
    };


    const handleDelete = async (id) => {


        try {
            await API.delete(`/jobs/${id}`)
            toast.success("Application deleted successfully!");
            fetchApplications();


        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete applications")

        }
    }

    const handleEdit = async (job) => {
        try {

            setEditingId(job._id);

            setFormData({
                companyName: job.companyName,
                jobTitle: job.jobTitle,
                jobLocation: job.jobLocation,
                jobType: job.jobType,
                salary: job.salary,
                status: job.status,
                jobUrl: job.jobUrl,
                notes: job.notes
            });

            setIsModalOpen(true);


        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to edit applications")

        }
    }



    return (
        <div className="min-h-screen bg-slate-50">

            <main className="p-6 lg:p-8">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <p className="text-sm font-semibold text-teal-600">
                            CAREER MANAGEMENT
                        </p>

                        <h1 className="mt-2 font-heading text-3xl font-bold text-slate-900">
                            Job Tracker
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Manage and track your job applications.
                        </p>
                    </div>

                    <button onClick={() => setIsModalOpen(true)} className="flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-5 py-3 font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:bg-teal-600">
                        <Plus size={19} />
                        Add Application
                    </button>

                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">

                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                                <BriefcaseBusiness size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Total Applications
                                </p>

                                <h2 className="text-2xl font-bold text-slate-900">
                                    {applications.length}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <p className="text-sm text-slate-500">
                            Active Applications
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-slate-900">
                            {
                                applications.filter(
                                    (job) => ["Applied", "Interview"].includes(job.status)
                                ).length
                            }
                        </h2>
                    </div>

                </div>

                <div className="mt-8 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">

                    <Search size={20} className="text-slate-400" />

                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search companies or job titles..."
                        className="w-full bg-transparent text-sm outline-none"
                    />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full sm:w-52 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm outline-none transition-all hover:border-teal-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 cursor-pointer"
                    >
                        <option value="All">All Applications</option>
                        <option value="Saved">Saved</option>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Withdrawn">Withdrawn</option>
                    </select>

                </div>

                <div className="mt-6">

                    <h2 className="mb-5 font-heading text-xl font-bold text-slate-900">
                        Your Applications
                    </h2>

                    {loading ? (

                        <p className="py-10 text-center text-slate-500">
                            Loading applications...
                        </p>

                    ) : applications.length === 0 ? (

                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">

                            <BriefcaseBusiness
                                size={40}
                                className="mx-auto text-slate-300"
                            />

                            <h3 className="mt-4 font-semibold text-slate-800">
                                No applications yet
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Start tracking your job applications here.
                            </p>

                        </div>

                    ) : (

                        <div className="grid gap-5 lg:grid-cols-2">

                            {filteredApplications.map((job) => (

                                <div
                                    key={job._id}
                                    className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                                >

                                    <div className="flex items-start justify-between">

                                        <div>
                                            <h3 className="font-heading text-lg font-bold text-slate-900">
                                                {job.jobTitle}
                                            </h3>

                                            <p className="mt-1 text-sm font-medium text-teal-600">
                                                {job.companyName}
                                            </p>
                                        </div>

                                        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                                            {job.status}
                                        </span>

                                    </div>

                                    <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-500">

                                        <span className="flex items-center gap-1">
                                            <MapPin size={15} />
                                            {job.jobLocation || "Location not specified"}
                                        </span>

                                        <span className="flex items-center gap-1">
                                            <CalendarDays size={15} />
                                            {job.createdAt
                                                ? new Date(job.createdAt).toLocaleDateString()
                                                : "Date unavailable"}
                                        </span>

                                    </div>

                                    <div className="mt-5 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">

                                        <button onClick={() => handleEdit(job)} className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100">
                                            <Pencil size={18} />
                                        </button>

                                        <button onClick={() => handleDelete(job._id)} className="rounded-lg p-2 text-red-500 transition hover:bg-red-50">
                                            <Trash2 size={18} />
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </main>
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4">

                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900">
                                Add Job Application
                            </h2>

                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="text-2xl text-slate-400 hover:text-slate-900"
                            >
                                &times;
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            {[
                                { name: "companyName", label: "Company Name" },
                                { name: "jobTitle", label: "Job Title" },
                                { name: "jobLocation", label: "Location" },
                                { name: "salary", label: "Salary" },
                                { name: "jobUrl", label: "Job URL" }
                            ].map((field) => (
                                <div key={field.name}>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                        {field.label}
                                    </label>

                                    <input
                                        type="text"
                                        name={field.name}
                                        value={formData[field.name]}
                                        onChange={handleChange}
                                        placeholder={`Enter ${field.label.toLowerCase()}`}
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
                                        required={["companyName", "jobTitle"].includes(field.name)}
                                    />
                                </div>
                            ))}

                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Job Type
                                </label>

                                <select
                                    name="jobType"
                                    value={formData.jobType}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none"
                                >
                                    {["Full-time", "Part-time", "Internship", "Contract", "Remote"].map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Application Status
                                </label>

                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none"
                                >
                                    {["Saved", "Applied", "Interview", "Offer", "Rejected", "Withdrawn"].map(status => (
                                        <option key={status} value={status}>{status}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Notes
                                </label>

                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    rows="3"
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-teal-500 py-3 font-semibold text-white transition hover:bg-teal-600"
                            >
                                Save Application
                            </button>

                        </form>
                    </div>
                </div>
            )}

        </div>
    );
};

export default JobTracker;