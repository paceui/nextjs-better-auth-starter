import Link from "next/link";

import { ArrowRightIcon, SparklesIcon } from "lucide-react";

import { Links } from "@/lib/links";

import { Button } from "@/components/ui/button";

export const Hero = () => {
    return (
        <div className="relative container py-6 md:py-8 lg:py-12 xl:py-16 2xl:py-24">
            <div className="relative flex justify-center">
                <div className="flex flex-col items-center text-center">
                    <a
                        className="bg-card flex items-center gap-2 rounded-xl border px-3 py-0.5 text-sm font-medium"
                        href="#pricing">
                        <p className="text-primary font-medium">New</p>
                        <div className="bg-border h-4 w-px"></div>
                        <p>AI Modules Active</p>
                    </a>
                    <h1 className="mt-2 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl md:text-5xl lg:mt-4 2xl:text-7xl">
                        Automate your entire <br />
                        workflow with intelligent agents
                    </h1>
                    <h2 className="text-muted-foreground mt-4 max-w-6xl text-sm text-balance sm:mt-6 sm:text-lg md:text-xl lg:mt-8">
                        Explore this <span className="text-foreground font-semibold">demo</span> built with the PaceKit
                        starter. Experience modular AI agents and automated workflows in a production-ready environment
                    </h2>
                    <div className="mt-6 flex flex-wrap justify-center gap-2 max-sm:items-center sm:mt-8 xl:mt-12 2xl:mt-16">
                        <Button
                            size="lg"
                            className="h-12 gap-2.5 px-6 text-base"
                            nativeButton={false}
                            render={
                                <Link href={Links.external.website}>
                                    Full Preview
                                    <ArrowRightIcon className="size-4" />
                                </Link>
                            }></Button>
                        <Button
                            size="lg"
                            variant="ghost"
                            className="h-12 gap-2.5 px-6 text-base"
                            nativeButton={false}
                            render={
                                <a href="#features">
                                    <SparklesIcon className="size-4.5 sm:size-5" />
                                    Features
                                </a>
                            }></Button>
                    </div>

                    <p className="text-muted-foreground mt-8 font-semibold tracking-wider sm:mt-12 xl:mt-16">
                        TRUSTED BY INNOVATORS & TEAMS
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-4 xl:mt-8 xl:gap-5 2xl:gap-8">
                        <img
                            src="/images/logos/openai.png"
                            className="h-7 opacity-80 grayscale-100 transition-all duration-300 hover:opacity-100 dark:invert"
                            alt="OpenAI"
                        />
                        <img
                            src="/images/logos/anthropic.png"
                            className="h-6.5 opacity-80 grayscale-100 transition-all duration-300 hover:opacity-100 dark:invert"
                            alt="Anthropic"
                        />
                        <img
                            src="/images/logos/google.png"
                            className="h-7 opacity-80 grayscale-100 transition-all duration-300 hover:opacity-100"
                            alt="Google"
                        />
                        <img
                            src="/images/logos/slack.png"
                            className="h-7 opacity-80 grayscale-100 transition-all duration-300 hover:opacity-100"
                            alt="Slack"
                        />
                        <img
                            src="/images/logos/x.png"
                            className="h-6 opacity-80 grayscale-100 transition-all duration-300 hover:opacity-100 dark:invert"
                            alt="Twitter"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
