import {
    BriefcaseBusiness,
    CalendarCheck,
    FileText,
    Target,
    TrendingUp,
    TrendingDown,
} from "lucide-react";

const Statistics = () => {

    const stats = [
        {
            title: "Total Applications",
            value: "24",
            change: "+12%",
            description: "from last month",
            icon: BriefcaseBusiness,
            iconBg: "bg-blue-50",
            iconColor: "text-blue-600",
            trend: "up",
        },
        {
            title: "Scheduled Interviews",
            value: "08",
            change: "+18%",
            description: "from last month",
            icon: CalendarCheck,
            iconBg: "bg-purple-50",
            iconColor: "text-purple-600",
            trend: "up",
        },
        {
            title: "AI Resume Score",
            value: "86/100",
            change: "+8%",
            description: "improvement",
            icon: FileText,
            iconBg: "bg-emerald-50",
            iconColor: "text-emerald-600",
            trend: "up",
        },
        {
            title: "Job Match Score",
            value: "92%",
            change: "-2%",
            description: "from last month",
            icon: Target,
            iconBg: "bg-orange-50",
            iconColor: "text-orange-600",
            trend: "down",
        },
    ];

    return (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => {

                const Icon = stat.icon;

                return (
                    <div
                        key={stat.title}
                        className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >

                        {/* Card Header */}
                        <div className="flex items-center justify-between">

                            <p className="text-sm font-medium text-slate-500">
                                {stat.title}
                            </p>

                            <div
                                className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBg}`}
                            >
                                <Icon size={21} className={stat.iconColor} />
                            </div>

                        </div>

                        {/* Main Value */}
                        <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
                            {stat.value}
                        </h3>

                        {/* Trend */}
                        <div className="mt-3 flex items-center gap-2">

                            <span
                                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold ${
                                    stat.trend === "up"
                                        ? "bg-emerald-50 text-emerald-600"
                                        : "bg-red-50 text-red-500"
                                }`}
                            >
                                {stat.trend === "up" ? (
                                    <TrendingUp size={13} />
                                ) : (
                                    <TrendingDown size={13} />
                                )}

                                {stat.change}
                            </span>

                            <span className="text-xs text-slate-400">
                                {stat.description}
                            </span>

                        </div>

                    </div>
                );
            })}

        </section>
    );
};

export default Statistics;