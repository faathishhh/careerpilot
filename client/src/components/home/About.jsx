import {
    ArrowRight,
    Sparkles,
    Target,
    TrendingUp,
    BrainCircuit,
    CheckCircle2,
    BriefcaseBusiness,
    Lightbulb,
} from "lucide-react";

const About = () => {

    const benefits = [
        {
            icon: BrainCircuit,
            title: "AI-Powered Guidance",
            description: "Get intelligent insights to make better career decisions.",
        },
        {
            icon: Target,
            title: "Personalized Goals",
            description: "Build a career path around your skills and ambitions.",
        },
        {
            icon: TrendingUp,
            title: "Continuous Growth",
            description: "Track your progress and discover opportunities to improve.",
        },
    ];

    return (
        <section
            id="about"
            className="relative overflow-hidden bg-slate-50 px-6 py-24 lg:px-20"
        >

            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

            <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet-200/30 blur-3xl" />


            <div className="relative mx-auto max-w-7xl">

                {/* Main About Content */}
                <div className="grid items-center gap-16 lg:grid-cols-2">


                    {/* LEFT CONTENT */}
                    <div>

                        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-600 shadow-sm">

                            <Sparkles size={16} />

                            ABOUT CAREERPILOT

                        </div>


                        <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">

                            Your Career Deserves

                            <span className="block text-indigo-600">
                                A Smarter Direction.
                            </span>

                        </h2>


                        <p className="mt-7 max-w-xl text-base leading-8 text-slate-500">

                            Building a successful career involves more than
                            finding a job. It requires the right preparation,
                            continuous learning and informed decisions.

                            <span className="mt-4 block">
                                CareerPilot brings your career tools together
                                in one intelligent platform, helping you
                                understand your strengths, explore opportunities
                                and move confidently towards your professional goals.
                            </span>

                        </p>


                        {/* Benefits */}
                        <div className="mt-9 space-y-5">

                            {[
                                "Personalized career recommendations",
                                "Intelligent resume and interview assistance",
                                "Organized job application management",
                            ].map((item, index) => (

                                <div
                                    key={index}
                                    className="flex items-center gap-3"
                                >

                                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">

                                        <CheckCircle2 size={16} />

                                    </div>

                                    <p className="text-sm font-medium text-slate-700">
                                        {item}
                                    </p>

                                </div>

                            ))}

                        </div>


                        {/* CTA */}
                        <button className="mt-10 inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition duration-300 hover:-translate-y-1 hover:bg-indigo-700">

                            Discover CareerPilot

                            <ArrowRight size={19} />

                        </button>

                    </div>


                    {/* RIGHT VISUAL */}
                    <div className="relative">

                        {/* Background Card */}
                        <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-200/50 to-violet-200/50 blur-2xl" />


                        <div className="relative rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-indigo-100/70 md:p-9">


                            {/* Card Header */}
                            <div className="flex items-center justify-between">

                                <div>

                                    <p className="text-sm font-medium text-slate-400">
                                        THE CAREERPILOT EXPERIENCE
                                    </p>

                                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                                        Grow With Purpose.
                                    </h3>

                                </div>


                                <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600">

                                    <BriefcaseBusiness size={26} />

                                </div>

                            </div>


                            {/* Central Illustration */}
                            <div className="my-10 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-8 text-white">

                                <div className="flex items-center justify-between">

                                    <div className="rounded-xl bg-white/20 p-3">

                                        <BrainCircuit size={30} />

                                    </div>

                                    <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium">

                                        AI INSIGHTS

                                    </span>

                                </div>


                                <h3 className="mt-8 text-3xl font-bold leading-tight">

                                    Unlock Your
                                    <span className="block text-indigo-200">
                                        Career Potential.
                                    </span>

                                </h3>


                                <p className="mt-4 text-sm leading-7 text-indigo-100">

                                    Turn your skills, ambitions and
                                    opportunities into a clear career direction.

                                </p>


                                <div className="mt-8 flex items-center gap-3">

                                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">

                                        <div className="h-full w-3/4 rounded-full bg-white" />

                                    </div>

                                    <span className="text-xs font-medium text-indigo-100">
                                        Your Journey
                                    </span>

                                </div>

                            </div>


                            {/* Benefit Cards */}
                            <div className="space-y-4">

                                {benefits.map((benefit, index) => {

                                    const Icon = benefit.icon;

                                    return (

                                        <div
                                            key={index}
                                            className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition duration-300 hover:border-indigo-100 hover:bg-indigo-50/50"
                                        >

                                            <div className="rounded-xl bg-white p-3 text-indigo-600 shadow-sm transition group-hover:bg-indigo-600 group-hover:text-white">

                                                <Icon size={22} />

                                            </div>


                                            <div>

                                                <h4 className="font-bold text-slate-800">

                                                    {benefit.title}

                                                </h4>

                                                <p className="mt-1 text-xs leading-6 text-slate-500">

                                                    {benefit.description}

                                                </p>

                                            </div>

                                        </div>

                                    );

                                })}

                            </div>


                            {/* Bottom Message */}
                            <div className="mt-6 flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4">

                                <Lightbulb className="shrink-0 text-indigo-600" size={22} />

                                <p className="text-sm font-medium text-indigo-700">

                                    Every great career begins with a clear direction.

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default About;