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

import { NavLink } from "react-router-dom";

const SideBar = () => {

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            name: "My Profile",
            path: "/profile",
            icon: UserRound,
        },
        {
            name: "Resume Builder",
            path: "/resume-builder",
            icon: FileText,
        },
        {
            name: "AI Resume Analyzer",
            path: "/resume-analyzer",
            icon: ScanSearch,
        },
        {
            name: "Find Jobs",
            path: "/jobs",
            icon: BriefcaseBusiness,
        },
        {
            name: "Job Tracker",
            path: "/job-tracker",
            icon: KanbanSquare,
        },
        {
            name: "Interview Preparation",
            path: "/interview-prep",
            icon: Mic,
        },
        {
            name: "AI Career Assistant",
            path: "/career-assistant",
            icon: Sparkles,
        },
    ];

    return (
        <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col justify-between border-r border-slate-100 bg-white">

            {/* Logo */}
            <div>

                <div className="flex h-16 items-center gap-3 px-6">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">

                        <BriefcaseBusiness size={21} />

                    </div>

                    <h2 className="text-xl font-bold tracking-tight text-slate-900">

                        Career<span className="text-indigo-600">Pilot</span>

                    </h2>

                </div>


                {/* Navigation */}
                <nav className="mt-6 space-y-1 px-3">

                    {menuItems.map((item) => {

                        const Icon = item.icon;

                        return (

                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                                            : "text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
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
            <div className="space-y-2 border-t border-slate-100 p-4">

                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                            isActive
                                ? "bg-indigo-50 text-indigo-600"
                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        }`
                    }
                >

                    <Settings size={19} />

                    Settings

                </NavLink>


                <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50"
                >

                    <LogOut size={19} />

                    Logout

                </button>

            </div>

        </aside>
    );
};

export default SideBar;