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
        <section id="about" className="relative overflow-hidden bg-white px-6 py-24 lg:px-20">

            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-brand-teal/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

                <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-teal/20 bg-brand-teal/10 px-4 py-2 text-sm font-semibold text-teal-700">
                        <Sparkles size={16} />
                        ABOUT CAREERPILOT
                    </div>

                    <h2 className="mt-7 font-heading text-4xl font-extrabold leading-tight tracking-tight text-brand-navy md:text-5xl">
                        Your Career Deserves
                        <span className="block text-brand-teal">
                            A Smarter Direction.
                        </span>
                    </h2>

                    <p className="mt-7 max-w-xl text-base leading-8 text-brand-muted">
                        Building a successful career involves more than finding
                        a job. It requires the right preparation, continuous
                        learning and informed decisions.

                        <span className="mt-4 block">
                            CareerPilot brings your career tools together in
                            one intelligent platform, helping you understand
                            your strengths, explore opportunities and move
                            confidently towards your professional goals.
                        </span>
                    </p>

                    <div className="mt-9 space-y-5">
                        {[
                            "Personalized career recommendations",
                            "Intelligent resume and interview assistance",
                            "Organized job application management",
                        ].map((item, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <CheckCircle2 className="shrink-0 text-brand-teal" size={21} />
                                <p className="text-sm font-medium text-slate-700">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>

                    <a
                        href="#features"
                        className="mt-10 inline-flex items-center gap-3 rounded-xl bg-brand-navy px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-brand-teal hover:text-brand-navy"
                    >
                        Discover CareerPilot
                        <ArrowRight size={19} />
                    </a>
                </div>

                <div className="relative">
                    <div className="absolute -inset-5 rounded-[2rem] bg-brand-teal/10 blur-2xl" />

                    <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/60 md:p-9">

                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-brand-muted">
                                    THE CAREERPILOT EXPERIENCE
                                </p>
                                <h3 className="mt-2 font-heading text-2xl font-bold text-brand-navy">
                                    Grow With Purpose.
                                </h3>
                            </div>

                            <div className="rounded-2xl bg-brand-teal/10 p-3 text-brand-teal">
                                <BriefcaseBusiness size={26} />
                            </div>
                        </div>

                        <div className="my-10 rounded-3xl bg-brand-navy p-8 text-white">

                            <div className="flex items-center justify-between">
                                <div className="rounded-xl bg-brand-teal/15 p-3 text-brand-teal">
                                    <BrainCircuit size={30} />
                                </div>

                                <span className="rounded-full border border-brand-teal/30 bg-brand-teal/10 px-3 py-1 text-xs font-semibold text-brand-teal">
                                    AI INSIGHTS
                                </span>
                            </div>

                            <h3 className="mt-8 font-heading text-3xl font-bold leading-tight">
                                Unlock Your
                                <span className="block text-brand-teal">
                                    Career Potential.
                                </span>
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-slate-300">
                                Turn your skills, ambitions and opportunities
                                into a clear career direction.
                            </p>

                            <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-white/10">
                                <div className="h-full w-3/4 rounded-full bg-brand-teal" />
                            </div>

                        </div>

                        <div className="space-y-4">
                            {benefits.map((benefit, index) => {
                                const Icon = benefit.icon;

                                return (
                                    <div
                                        key={index}
                                        className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-brand-background p-4 transition hover:border-brand-teal/40"
                                    >
                                        <div className="rounded-xl bg-brand-teal/10 p-3 text-brand-teal transition group-hover:bg-brand-teal group-hover:text-brand-navy">
                                            <Icon size={22} />
                                        </div>

                                        <div>
                                            <h4 className="font-bold text-brand-navy">
                                                {benefit.title}
                                            </h4>
                                            <p className="mt-1 text-xs leading-6 text-brand-muted">
                                                {benefit.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-6 flex items-center gap-3 rounded-xl border border-brand-teal/20 bg-brand-teal/5 p-4">
                            <Lightbulb className="shrink-0 text-brand-teal" size={22} />
                            <p className="text-sm font-medium text-teal-800">
                                Every great career begins with a clear direction.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;