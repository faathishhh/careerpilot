import { useEffect, useState } from "react";

import {
    Search,
    Bell,
    Sparkles,
    ChevronDown,
    UserRound,
    LogOut,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import API from "../../api/axios";

const TopNavBar = () => {
    const [user, setUser] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

    const navigate = useNavigate();

    const currentHour = new Date().getHours();

    const greeting =
        currentHour < 12
            ? "Good morning"
            : currentHour < 18
                ? "Good afternoon"
                : "Good evening";

    const currentDate = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await API.get("/me");

                const userData = response.data.user || response.data;

                setUser(userData);
            } catch (error) {
                console.error("Failed to fetch user:", error);
            }
        };

        fetchUser();
    }, []);

    const handleLogout = async () => {
        try {
            await API.post("/logout");

            toast.success("Logged out successfully!");

            navigate("/login");
        } catch (error) {
            toast.error("Logout failed. Please try again.");
        }
    };

    const getInitials = (name) => {
        if (!name) return "U";

        return name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
    };

    return (
        <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur-xl lg:px-8">

            <div>
                <h1 className="font-heading text-xl font-bold text-brand-navy">
                    {greeting}! 👋
                </h1>

                <p className="mt-1 text-sm text-brand-muted">
                    {currentDate}
                </p>
            </div>

            <div className="flex items-center gap-3 lg:gap-5">

                {/* Search */}
                <div className="relative hidden md:block">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="w-64 rounded-xl border border-slate-200 bg-brand-background py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-brand-teal focus:bg-white"
                    />
                </div>

                {/* AI Assistant */}
                <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal/10 text-teal-700 transition hover:bg-brand-teal/20"
                    title="AI Assistant"
                >
                    <Sparkles size={20} />
                </button>

                {/* Notifications */}
                <button
                    type="button"
                    className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
                    title="Notifications"
                >
                    <Bell size={20} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-teal ring-2 ring-white" />
                </button>

                {/* Profile Dropdown */}
                <div className="relative border-l border-slate-200 pl-4 lg:pl-5">

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="flex items-center gap-3"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy text-sm font-bold text-brand-teal">
                            {getInitials(user?.name)}
                        </div>

                        <div className="hidden text-left sm:block">
                            <p className="text-sm font-semibold text-brand-navy">
                                {user?.name || "Loading..."}
                            </p>

                            <p className="text-xs text-brand-muted">
                                Job Seeker
                            </p>
                        </div>

                        <ChevronDown
                            size={16}
                            className="hidden text-slate-400 sm:block"
                        />
                    </button>

                    {menuOpen && (
                        <div className="absolute right-0 top-14 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">

                            <Link
                                to="/profile"
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                            >
                                <UserRound size={18} />
                                My Profile
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>

                        </div>
                    )}

                </div>

            </div>
        </header>
    );
};

export default TopNavBar;