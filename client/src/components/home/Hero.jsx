import {
    ArrowRight,
    Sparkles,
    CheckCircle2,
    FileText,
    TrendingUp,
    Target,
} from "lucide-react";

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-brand-navy px-6 pb-24 pt-32 text-white lg:px-20">

            {/* Background Effects */}
            <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-teal/20 blur-[120px]" />

            <div className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-brand-sky/10 blur-[100px]" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

                {/* Left Content */}
                <div>

                    {/* Badge */}
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-teal/30 bg-brand-teal/10 px-4 py-2 text-sm font-medium text-brand-teal">
                        <Sparkles size={16} />
                        AI-Powered Career Platform
                    </div>

                    {/* Heading */}
                    <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

                        Your Career.
                        <br />

                        <span className="bg-gradient-to-r from-brand-teal to-brand-sky bg-clip-text text-transparent">
                            Your Next Level.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
                        Build a stronger resume, discover the right opportunities,
                        and prepare for interviews with your personal AI career
                        assistant.
                    </p>

                    {/* Buttons */}
                    <div className="mt-10 flex flex-wrap gap-4">

                        <a
                            href="#features"
                            className="group inline-flex items-center gap-3 rounded-xl bg-brand-teal px-7 py-4 font-semibold text-brand-navy transition duration-300 hover:-translate-y-1 hover:bg-teal-300"
                        >
                            Explore CareerPilot

                            <ArrowRight
                                size={20}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </a>

                        <a
                            href="#how-it-works"
                            className="rounded-xl border border-white/15 px-7 py-4 font-semibold text-white transition duration-300 hover:border-brand-teal hover:bg-white/5"
                        >
                            How It Works
                        </a>

                    </div>

                    {/* Benefits */}
                    <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">

                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-brand-teal" />
                            AI Resume Analysis
                        </div>

                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-brand-teal" />
                            Smart Job Matching
                        </div>

                    </div>

                </div>

                {/* Right Dashboard Preview */}
                <div className="relative">

                    {/* Glow */}
                    <div className="absolute inset-0 rounded-3xl bg-brand-teal/20 blur-3xl" />

                    {/* Main Card */}
                    <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl sm:p-8">

                        {/* Card Header */}
                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm text-slate-400">
                                    Career Overview
                                </p>

                                <h3 className="mt-1 text-xl font-bold">
                                    Your Progress
                                </h3>
                            </div>

                            <div className="rounded-xl bg-brand-teal/10 p-3 text-brand-teal">
                                <TrendingUp size={24} />
                            </div>

                        </div>

                        {/* Progress Card */}
                        <div className="mt-8 rounded-2xl border border-white/10 bg-brand-navy/70 p-5">

                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-sm text-slate-400">
                                        Career Readiness
                                    </p>

                                    <p className="mt-2 text-4xl font-bold">
                                        78%
                                    </p>
                                </div>

                                <div className="flex h-20 w-20 items-center justify-center rounded-full border-[6px] border-brand-teal text-xl font-bold text-brand-teal">
                                    78
                                </div>

                            </div>

                            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">

                                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-brand-teal to-brand-sky" />

                            </div>

                            <p className="mt-3 text-sm text-slate-400">
                                Keep improving your skills to reach your goals.
                            </p>

                        </div>

                        {/* Feature Cards */}
                        <div className="mt-5 grid grid-cols-2 gap-4">

                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">

                                <div className="mb-4 inline-flex rounded-lg bg-brand-teal/10 p-2 text-brand-teal">
                                    <FileText size={20} />
                                </div>

                                <p className="text-sm text-slate-400">
                                    Resume Score
                                </p>

                                <p className="mt-1 text-2xl font-bold">
                                    85<span className="text-sm text-slate-400">/100</span>
                                </p>

                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">

                                <div className="mb-4 inline-flex rounded-lg bg-brand-sky/10 p-2 text-brand-sky">
                                    <Target size={20} />
                                </div>

                                <p className="text-sm text-slate-400">
                                    Job Matches
                                </p>

                                <p className="mt-1 text-2xl font-bold">
                                    24
                                </p>

                            </div>

                        </div>

                        {/* AI Insight */}
                        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-brand-teal/20 bg-brand-teal/5 p-4">

                            <Sparkles
                                size={20}
                                className="mt-1 shrink-0 text-brand-teal"
                            />

                            <div>
                                <p className="font-semibold text-brand-teal">
                                    AI Career Insight
                                </p>

                                <p className="mt-1 text-sm leading-6 text-slate-300">
                                    Strengthen your technical skills and
                                    optimize your resume to improve your
                                    career opportunities.
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Floating Badge */}
                    <div className="absolute -left-5 top-20 hidden rounded-2xl border border-white/10 bg-slate-900 p-4 shadow-xl sm:block">

                        <div className="flex items-center gap-3">

                            <div className="rounded-xl bg-brand-teal/10 p-3 text-brand-teal">
                                <Sparkles size={22} />
                            </div>

                            <div>
                                <p className="text-sm font-semibold">
                                    AI Career Assistant
                                </p>

                                <p className="text-xs text-slate-400">
                                    Your career, simplified
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Hero;