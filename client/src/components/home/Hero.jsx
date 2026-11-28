import {
    ArrowRight,
    Sparkles,
    FileText,
    BriefcaseBusiness,
    Target,
    TrendingUp,
    CheckCircle2
} from "lucide-react";

const Hero = () => {

    return (
        <section className="overflow-hidden bg-white">

            <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:py-32">

                {/* Left Content */}
                <div>

                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                        <Sparkles size={16} />
                        Your Intelligent Career Companion
                    </div>

                    <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">

                        Your Next Career Move

                        <span className="block text-indigo-600">
                            Starts Here.
                        </span>

                    </h1>

                    <p className="mt-7 max-w-xl text-lg leading-8 text-slate-500">
                        Navigate your professional journey with AI-powered
                        resume insights, personalized job recommendations
                        and intelligent interview preparation.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">

                        <button className="flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700">

                            Explore CareerPilot

                            <ArrowRight size={19} />

                        </button>

                        <a
                            href="#how-it-works"
                            className="rounded-xl border border-slate-200 px-7 py-4 font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            See How It Works
                        </a>

                    </div>

                    <div className="mt-9 flex flex-wrap gap-6 text-sm text-slate-500">

                        <span className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-green-500" />
                            AI-Powered Insights
                        </span>

                        <span className="flex items-center gap-2">
                            <CheckCircle2 size={17} className="text-green-500" />
                            Career Management
                        </span>

                    </div>

                </div>

                {/* Right Dashboard Preview */}
                <div className="relative">

                    <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-indigo-200/40 blur-3xl" />

                    <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-indigo-100">

                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm text-slate-400">Your Workspace</p>
                                <h3 className="mt-1 text-xl font-bold text-slate-900">
                                    Career Overview
                                </h3>
                            </div>

                            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                                <TrendingUp size={23} />
                            </div>

                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4">

                            <div className="rounded-2xl bg-slate-50 p-5">
                                <FileText className="text-indigo-600" size={25} />
                                <h3 className="mt-4 text-3xl font-bold">--</h3>
                                <p className="mt-1 text-sm text-slate-500">Resume Score</p>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-5">
                                <BriefcaseBusiness className="text-violet-600" size={25} />
                                <h3 className="mt-4 text-3xl font-bold">--</h3>
                                <p className="mt-1 text-sm text-slate-500">Applications</p>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-5">
                                <Target className="text-orange-500" size={25} />
                                <h3 className="mt-4 text-3xl font-bold">--</h3>
                                <p className="mt-1 text-sm text-slate-500">Interviews</p>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-5">
                                <TrendingUp className="text-green-600" size={25} />
                                <h3 className="mt-4 text-3xl font-bold">--</h3>
                                <p className="mt-1 text-sm text-slate-500">Career Progress</p>
                            </div>

                        </div>

                        <div className="mt-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white">

                            <div className="flex items-center gap-2">
                                <Sparkles size={20} />
                                <h4 className="font-semibold">Your AI Career Assistant</h4>
                            </div>

                            <p className="mt-3 text-sm leading-6 text-indigo-100">
                                Discover your strengths, improve your skills
                                and take the next step in your career journey.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Hero;