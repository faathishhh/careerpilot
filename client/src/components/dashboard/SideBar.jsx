import {
    LayoutDashboard,
    UserRound,
    FileText,
    ScanSearch,
    BriefcaseBusiness,
    KanbanSquare,
    Mic,
    Sparkles,
    Settings,
    LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import API from "../../api/axios";

const SideBar = () => {
    const navigate = useNavigate();

    const menuItems = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "My Profile", path: "/profile", icon: UserRound },
        { name: "Resume Builder", path: "/resume-builder", icon: FileText },
        { name: "AI Resume Analyzer", path: "/resume-analyzer", icon: ScanSearch },
        { name: "Find Jobs", path: "/jobs", icon: BriefcaseBusiness },
        { name: "Job Tracker", path: "/job-tracker", icon: KanbanSquare },
        { name: "Interview Preparation", path: "/interview-prep", icon: Mic },
        { name: "AI Career Assistant", path: "/career-assistant", icon: Sparkles },
    ];

    const handleLogout = async () => {
        try {
            await API.post("/logout");

            toast.success("Logged out successfully!");

            navigate("/login");
        } catch (error) {
            toast.error("Logout failed. Please try again.");
        }
    };

    return (
        <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col justify-between border-r border-white/10 bg-brand-navy text-white">

            <div>
                {/* Logo */}
                <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal text-brand-navy">
                        <BriefcaseBusiness size={22} />
                    </div>

                    <h2 className="font-heading text-xl font-extrabold">
                        Career<span className="text-brand-teal">Pilot</span>
                    </h2>
                </div>

                <p className="px-6 pb-3 pt-8 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
                    Workspace
                </p>

                {/* Navigation */}
                <nav className="space-y-1 px-3">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
                                        ? "bg-brand-teal font-semibold text-brand-navy shadow-lg shadow-teal-900/20"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`
                                }
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            {/* Bottom Navigation */}
            <div className="space-y-2 border-t border-white/10 p-4">

                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive
                            ? "bg-white/10 text-brand-teal"
                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }`
                    }
                >
                    <Settings size={19} />
                    Settings
                </NavLink>

                {/* Logout */}
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                >
                    <LogOut size={19} />
                    Logout
                </button>

            </div>
        </aside>
    );
};

export default SideBar;