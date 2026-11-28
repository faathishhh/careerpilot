import {
    FileSearch,
    BriefcaseBusiness,
    Bot,
    MessagesSquare,
    ArrowUpRight
} from "lucide-react";

const Features = () => {

    const features = [
        {
            icon: FileSearch,
            title: "AI Resume Analyzer",
            description: "Analyze your resume, identify weaknesses and receive intelligent suggestions to improve it.",
            color: "bg-indigo-50 text-indigo-600"
        },
        {
            icon: BriefcaseBusiness,
            title: "Job Application Tracker",
            description: "Organize your applications and monitor your progress throughout your job search.",
            color: "bg-blue-50 text-blue-600"
        },
        {
            icon: Bot,
            title: "AI Career Assistant",
            description: "Get personalized career guidance and intelligent answers to your professional questions.",
            color: "bg-violet-50 text-violet-600"
        },
        {
            icon: MessagesSquare,
            title: "Interview Preparation",
            description: "Practice interview questions and improve your confidence before real interviews.",
            color: "bg-purple-50 text-purple-600"
        }
    ];

    return (
        <section id="features" className="bg-white px-6 py-24">

            <div className="mx-auto max-w-7xl">

                <div className="mx-auto max-w-2xl text-center">

                    <p className="font-bold uppercase tracking-widest text-indigo-600">
                        Powerful Features
                    </p>

                    <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
                        Everything You Need to Build Your Career
                    </h2>

                    <p className="mt-5 leading-8 text-slate-500">
                        Smart tools designed to help you prepare, apply,
                        improve and achieve your professional goals.
                    </p>

                </div>

                <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

                    {features.map((feature, index) => {

                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
                            >

                                <div className={`inline-flex rounded-xl p-4 ${feature.color}`}>
                                    <Icon size={27} />
                                </div>

                                <h3 className="mt-7 text-xl font-bold text-slate-900">
                                    {feature.title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-slate-500">
                                    {feature.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-indigo-600">
                                    Explore Feature
                                    <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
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