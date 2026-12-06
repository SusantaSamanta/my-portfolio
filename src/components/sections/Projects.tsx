
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Globe, Layers3 } from "lucide-react";


const projects = [
    {
        slug: "connecthub",
        title: "ConnectHub",
        category: "PERSONAL PROJECT",
        description:
            "A community feedback and messaging platform where users can receive anonymous messages through their unique profile links.",
        technologies: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
        featured: true,
        accent: "from-blue-500/20 via-indigo-500/10 to-transparent",
    },
    {
        slug: "grossify",
        title: "Grossify",
        category: "INTERNSHIP PROJECT",
        description:
            "Contributed to an e-commerce platform, working with frontend features, backend APIs, and database-driven functionality.",
        technologies: ["Next.js", "TypeScript", "Node.js", "Prisma", "PostgreSQL"],
        accent: "from-cyan-500/20 via-blue-500/10 to-transparent",
    },
    {
        slug: "readbuddy",
        title: "ReadBuddy",
        category: "INTERNSHIP PROJECT",
        description:
            "Contributed to a library management system by working on application features and improving existing functionality.",
        technologies: ["React", "TypeScript", "Firebase"],
        accent: "from-purple-500/20 via-blue-500/10 to-transparent",
    },
    {
        slug: "ai-interview-practice",
        title: "AI Interview Practice",
        category: "PERSONAL PROJECT",
        description:
            "An AI-powered interview preparation platform that generates interview questions and provides feedback on interview performance.",
        technologies: ["React", "Node.js", "MongoDB", "Gemini", "Vapi"],
        accent: "from-indigo-500/20 via-purple-500/10 to-transparent",
    },
    {
        slug: "text-to-image",
        title: "Text-to-Image App",
        category: "PERSONAL PROJECT",
        description:
            "A web application that turns text prompts into images, allowing users to save, explore, and share their creations.",
        technologies: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
        accent: "from-blue-500/20 via-cyan-500/10 to-transparent",
    },
];

function ProjectPreview({ accent }: { accent: string }) {
    return (
        <div
            className={`relative flex min-h-72 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-linear-to-br ${accent} dark:border-white/10 md:h-60`}
        >
            <div className="absolute inset-0 bg-[radial-gradient(#64748b_1px,transparent_1px)] bg-size-[18px_18px] opacity-20" />

            <div className="relative w-[78%] rounded-xl border border-gray-300/70 bg-white/80 p-3 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-slate-950/70">
                <div className="mb-3 flex items-center gap-1.5 border-b border-gray-200 pb-2 dark:border-white/10">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400" />
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    <div className="ml-3 h-2 w-1/3 rounded-full bg-gray-200 dark:bg-slate-700" />
                </div>

                <div className="grid grid-cols-[1fr_2fr] gap-3">
                    <div className="space-y-2">
                        <div className="h-3 w-3/4 rounded bg-blue-500/50" />
                        <div className="h-2 rounded bg-gray-200 dark:bg-slate-700" />
                        <div className="h-2 w-4/5 rounded bg-gray-200 dark:bg-slate-700" />
                        <div className="h-2 w-3/5 rounded bg-gray-200 dark:bg-slate-700" />
                    </div>
                    <div className="space-y-2">
                        <div className="h-14 rounded-md bg-blue-500/10 dark:bg-blue-500/20" />
                        <div className="grid grid-cols-2 gap-2">
                            <div className="h-7 rounded bg-gray-200/80 dark:bg-slate-800" />
                            <div className="h-7 rounded bg-gray-200/80 dark:bg-slate-800" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="pointer-events-none absolute bottom-4 right-5 text-blue-500/60">
                <Layers3 size={25} />
            </div>
        </div>
    );
}

export default function Projects() {
    const featuredProject = projects[0];
    const otherProjects = projects.slice(1);

    return (
        <section
            id="projects"
            className="relative overflow-hidden py-25"
        >
            {/* Background glows */}
            <div className="pointer-events-none absolute left-0 top-1/4 h-48 w-48 rounded-full bg-blue-500/20 blur-[120px] dark:bg-blue-600/20" />
            <div className="pointer-events-none absolute right-0 top-1/2 h-48 w-48 rounded-full bg-purple-500/20 blur-[120px] dark:bg-purple-600/20" />

            <div className="relative mx-auto max-w-360 px-5 font-medium md:px-8">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25, filter: "blur(2px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-12"
                >
                    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                        <span className="mr-3">—</span>
                        Projects
                    </p>

                    <h2 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-gray-950 dark:text-white md:text-5xl">
                        Selected{" "}
                        <span className="text-blue-500">Works.</span>
                    </h2>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 md:text-base">
                        A collection of projects I've built and contributed
                        to, exploring ideas and solving practical problems
                        through development.
                    </p>
                </motion.div>

                {/* Featured project */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <Link
                        href={`/projects/${featuredProject.slug}`}
                        className="group block"
                    >
                        <div className="grid overflow-hidden rounded-xl border border-gray-200 bg-white/40 transition-all duration-300 hover:border-blue-400/50 dark:border-white/10 dark:bg-slate-800/20 dark:hover:border-blue-500/40 lg:grid-cols-2">
                            <div className="p-6 md:p-9">
                                <p className="mb-5 text-xs font-semibold tracking-widest text-blue-600 dark:text-blue-400">
                                    01 / FEATURED PROJECT
                                </p>

                                <span className="text-[10px] font-semibold tracking-widest text-gray-500 dark:text-gray-400">
                                    {featuredProject.category}
                                </span>

                                <h3 className="mt-3 text-2xl font-bold text-gray-950 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400 md:text-3xl">
                                    {featuredProject.title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-gray-600 dark:text-gray-400">
                                    {featuredProject.description}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2">
                                    {featuredProject.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-md border border-gray-200 px-3 py-1.5 text-xs text-gray-600 dark:border-white/10 dark:text-gray-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
                                    Explore project
                                    <ArrowUpRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </div>
                            </div>

                            <div className="p-4 md:p-6">
                                <ProjectPreview accent={featuredProject.accent} />
                            </div>
                        </div>
                    </Link>
                </motion.div>

                {/* Other projects */}
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {otherProjects.map((project, index) => (
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.08 }}
                        >
                            <Link
                                href={`/projects/${project.slug}`}
                                className="group block h-full"
                            >
                                <div className="h-full overflow-hidden rounded-xl border border-gray-200 bg-white/40 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 dark:border-white/10 dark:bg-slate-800/20 dark:hover:border-blue-500/40">
                                    <div className="p-4">
                                        <ProjectPreview accent={project.accent} />
                                    </div>

                                    <div className="px-6 pb-6">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] font-semibold tracking-widest text-blue-600 dark:text-blue-400">
                                                {project.category}
                                            </span>
                                            <ArrowUpRight
                                                size={19}
                                                className="text-gray-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-500"
                                            />
                                        </div>

                                        <h3 className="mt-3 text-xl font-semibold text-gray-950 dark:text-white">
                                            {project.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                                            {project.description}
                                        </p>

                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {project.technologies.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="rounded-md border border-gray-200 px-2.5 py-1 text-[11px] text-gray-600 dark:border-white/10 dark:text-gray-300"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* More projects link */}
                <div className="mt-10 flex justify-center">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-blue-500 hover:text-blue-600 dark:border-white/15 dark:text-gray-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                        View all projects
                        <ArrowUpRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
