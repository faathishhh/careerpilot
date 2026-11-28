import { ArrowRight, Sparkles, Target, TrendingUp } from "lucide-react";

const WelcomeBanner = () => {
    return (
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-8 text-white shadow-lg shadow-indigo-100">

            {/* Background Decoration */}
            <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
            <div className="absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-violet-300/20 blur-3xl"></div>

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

                {/* Left Content */}
                <div className="max-w-xl">

                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm">
                        <Sparkles size={14} />
                        YOUR CAREER JOURNEY STARTS HERE
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Build Your Future.
                        <br />
                        One Step at a Time.
                    </h2>

                    <p className="mt-4 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
                        Track your applications, improve your resume, and
                        prepare for interviews with your AI-powered career
                        companion.
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap gap-3">

                        <button className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50">
                            Explore Jobs
                            <ArrowRight size={17} />
                        </button>

                        <button className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                            <Target size={17} />
                            Check Career Progress
                        </button>

                    </div>
                </div>

                {/* Right Content */}
                <div className="flex min-w-52 items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                        <TrendingUp size={26} />
                    </div>

                    <div>
                        <p className="text-sm text-indigo-100">
                            Your career potential
                        </p>

                        <h3 className="mt-1 text-2xl font-bold">
                            Unlimited
                        </h3>

                        <p className="mt-1 text-xs text-indigo-100">
                            Keep moving forward!
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default WelcomeBanner;