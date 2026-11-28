import {
    Search,
    Bell,
    Sparkles,
    ChevronDown,
} from "lucide-react";

const TopNavBar = () => {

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

    return (
        <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-slate-100 bg-white px-8">

            {/* Left Section */}
            <div>
                <h1 className="text-xl font-bold text-slate-900">
                    {greeting}! 👋
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    {currentDate}
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-5">

                {/* Search */}
                <div className="relative hidden md:block">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="w-64 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white"
                    />
                </div>

                {/* AI Assistant Button */}
                <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition hover:bg-indigo-100"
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

                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </button>

                {/* Profile */}
                <button
                    type="button"
                    className="flex items-center gap-3 border-l border-slate-200 pl-5"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                        FS
                    </div>

                    <div className="hidden text-left sm:block">
                        <p className="text-sm font-semibold text-slate-800">
                            Your Name
                        </p>

                        <p className="text-xs text-slate-500">
                            Job Seeker
                        </p>
                    </div>

                    <ChevronDown
                        size={16}
                        className="hidden text-slate-400 sm:block"
                    />
                </button>

            </div>
        </header>
    );
};

export default TopNavBar;