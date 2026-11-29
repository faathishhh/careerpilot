import { useEffect, useState } from "react";

import {
    ArrowRight,
    Sparkles,
    Target,
    TrendingUp,
} from "lucide-react";

import API from "../../api/axios";

const WelcomeBanner = () => {
    const [userName, setUserName] = useState("");

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await API.get("/me");

                const user = response.data.user || response.data;

                setUserName(user.name || "User");
            } catch (error) {
                console.error("Failed to fetch user:", error);
            }
        };

        fetchUser();
    }, []);

    return (
        <section className="relative overflow-hidden rounded-3xl bg-brand-navy p-8 text-white shadow-xl shadow-slate-200 lg:p-10">

            <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-brand-teal/20 blur-[100px]" />
            <div className="absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-brand-sky/10 blur-[100px]" />

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

                <div className="max-w-xl">

                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-teal/30 bg-brand-teal/10 px-3 py-2 text-xs font-semibold tracking-wide text-brand-teal">
                        <Sparkles size={14} />
                        YOUR CAREER JOURNEY STARTS HERE
                    </div>

                    <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                        Welcome back{userName ? `, ${userName}` : ""}! 👋
                        <br />

                        <span className="text-brand-teal">
                            Build Your Future.
                        </span>
                    </h2>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                        Track your applications, improve your resume, and
                        prepare for interviews with your AI-powered career
                        companion.
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3">

                        <button className="inline-flex items-center gap-2 rounded-xl bg-brand-teal px-5 py-3 text-sm font-bold text-brand-navy transition hover:-translate-y-1 hover:bg-teal-300">
                            Explore Jobs
                            <ArrowRight size={17} />
                        </button>

                        <button className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                            <Target size={17} />
                            Check Career Progress
                        </button>

                    </div>
                </div>

                <div className="flex min-w-52 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-teal/15 text-brand-teal">
                        <TrendingUp size={26} />
                    </div>

                    <div>
                        <p className="text-sm text-slate-400">
                            Your career potential
                        </p>

                        <h3 className="mt-1 font-heading text-2xl font-bold">
                            Unlimited
                        </h3>

                        <p className="mt-1 text-xs text-brand-teal">
                            Keep moving forward!
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default WelcomeBanner;