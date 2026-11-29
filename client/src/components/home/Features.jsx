import {
    FileSearch,
    BriefcaseBusiness,
    Bot,
    MessagesSquare,
    ArrowUpRight,
    Sparkles,
} from "lucide-react";

const Features = () => {
    const features = [
        {
            icon: FileSearch,
            title: "AI Resume Analyzer",
            description: "Analyze your resume, identify weaknesses and receive intelligent suggestions to improve it.",
        },
        {
            icon: BriefcaseBusiness,
            title: "Job Application Tracker",
            description: "Organize your applications and monitor your progress throughout your job search.",
        },
        {
            icon: Bot,
            title: "AI Career Assistant",
            description: "Get personalized career guidance and intelligent answers to your professional questions.",
        },
        {
            icon: MessagesSquare,
            title: "Interview Preparation",
            description: "Practice interview questions and improve your confidence before real interviews.",
        },
    ];

    return (
        <section id="features" className="bg-brand-background px-6 py-24 lg:px-20">
            <div className="mx-auto max-w-7xl">

                <div className="mx-auto max-w-2xl text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-teal/20 bg-brand-teal/10 px-4 py-2 text-sm font-semibold text-teal-700">
                        <Sparkles size={16} />
                        Powerful Features
                    </div>

                    <h2 className="mt-6 font-heading text-3xl font-extrabold tracking-tight text-brand-navy md:text-5xl">
                        Everything You Need to Build Your Career
                    </h2>

                    <p className="mt-5 leading-8 text-brand-muted">
                        Smart tools designed to help you prepare, apply,
                        improve and achieve your professional goals.
                    </p>
                </div>

                <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-brand-teal/50 hover:shadow-xl hover:shadow-teal-900/5"
                            >
                                <div className="inline-flex rounded-xl bg-brand-teal/10 p-4 text-brand-teal transition group-hover:bg-brand-teal group-hover:text-brand-navy">
                                    <Icon size={27} />
                                </div>

                                <h3 className="mt-7 text-xl font-bold text-brand-navy">
                                    {feature.title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-brand-muted">
                                    {feature.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-teal-700">
                                    Explore Feature
                                    <ArrowUpRight
                                        size={17}
                                        className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Features;