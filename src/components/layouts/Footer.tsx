import Link from "next/link";

import { Links } from "@/lib/links";

import { DiscordButton } from "@/components/shared/socials/DiscordButton";
import { GithubButton } from "@/components/shared/socials/GithubButton";
import { TwitterButton } from "@/components/shared/socials/TwitterButton";

export const Footer = () => {
    return (
        <div>
            <div className="border-y border-dashed">
                <div className="container py-4 md:py-8 xl:py-10">
                    <div className="grid gap-6 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 xl:gap-8">
                        <div>
                            <p className="text-2xl font-semibold">Build the future</p>
                            <p className="mt-1 text-sm">
                                Next-gen automation for modern teams. This demo is built to showcase the power of
                                autonomous agents.
                            </p>
                            <div className="mt-4 flex gap-2.5 xl:mt-8">
                                <GithubButton />
                                <DiscordButton />
                                <TwitterButton />
                            </div>
                        </div>
                        <div className="max-lg:hidden"></div>
                        <div>
                            <p className="text-lg font-medium">Product</p>
                            <div className="mt-1.5 flex flex-col gap-1 *:hover:underline">
                                <a href="#features">Features</a>
                                <a href="#pricing">Pricing</a>
                            </div>
                        </div>
                        <div>
                            <p className="text-lg font-medium">Resources</p>
                            <div className="mt-1.5 flex flex-col gap-1 *:hover:underline">
                                <Link href="/docs">Documentation</Link>
                                <a href="#license">License</a>
                                <a href={`mailto:${Links.external.support.email}`}>Contact us</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container py-2 xl:py-3">
                <p className="text-center">
                    Opensource Starter by{" "}
                    <a href={Links.external.website} className="hover:underline" target="_blank">
                        PaceKit
                    </a>
                </p>
            </div>
        </div>
    );
};
