import { useEffect, useState } from "react";

import {
    BriefcaseBusiness,
    CalendarCheck,
    FileText,
    Target,
    TrendingUp,
    TrendingDown,
} from "lucide-react";

import API from "../../api/axios";

const Statistics = () => {
    const [stats, setStats] = useState([
        {
            title: "Total Applications",
            value: "0",
            change: "—",
            description: "applications submitted",
            icon: BriefcaseBusiness,
            trend: "up",
        },
        {
            title: "Scheduled Interviews",
            value: "0",
            change: "—",
            description: "interviews scheduled",
            icon: CalendarCheck,
            trend: "up",
        },
        {
            title: "AI Resume Score",
            value: "Not analyzed",
            change: "—",
            description: "analyze your resume",
            icon: FileText,
            trend: "up",
        },
        {
            title: "Job Match Score",
            value: "Not matched",
            change: "—",
            description: "match your job description",
            icon: Target,
            trend: "up",
        },
    ]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await API.get("/dashboard/stats");

                const data = response.data.stats;

                setStats((previousStats) =>
                    previousStats.map((stat) => {
                        if (stat.title === "Total Applications") {
                            return {
                                ...stat,
                                value: data.totalApplications,
                            };
                        }

                        if (stat.title === "Scheduled Interviews") {
                            return {
                                ...stat,
                                value: data.scheduledInterviews,
                            };
                        }

                        return stat;
                    })
                );
            } catch (error) {
                console.error("Failed to fetch dashboard statistics:", error);
            }
        };

        fetchStats();
    }, []);

    return (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.title}
                        className="rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-teal/40 hover:shadow-xl hover:shadow-slate-200/50"
                    >
                        <div className="flex items-center justify-between">

                            <p className="text-sm font-medium text-brand-muted">
                                {stat.title}
                            </p>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal">
                                <Icon size={21} />
                            </div>

                        </div>

                        <h3 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-brand-navy">
                            {stat.value}
                        </h3>

                        <div className="mt-3 flex items-center gap-2">

                            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
                                <TrendingUp size={13} />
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