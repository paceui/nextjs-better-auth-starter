"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";

import { revalidateLogic, useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { LogInIcon, MailIcon } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import { authClient } from "@/features/auth/client";

import { Links } from "@/lib/links";

import { setFieldError } from "@/components/shared/forms";
import { FormInput } from "@/components/shared/forms/FormInput";
import { FormPasswordInput } from "@/components/shared/forms/FormPasswordInput";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const schema = z.object({
    email: z.email("Please enter a valid email address."),
    password: z.string("Please create a password.").min(8, "Password must be at least 8 characters long."),
});

type Schema = z.infer<typeof schema>;

export const SignInForm = () => {
    const router = useRouter();

    const signInMutation = useMutation({
        mutationFn: async (value: Schema) => {
            const { data, error } = await authClient.signIn.email(value);
            if (data) {
                router.push(Links.admin);
            } else if (error) {
                const message = error.message ?? "Something went wrong";
                if (error.code === "INVALID_EMAIL") {
                    setFieldError(form, "email", message);
                } else if (error.code === "INVALID_EMAIL_OR_PASSWORD") {
                    setFieldError(form, "password", message);
                } else if (error.code === "EMAIL_NOT_VERIFIED") {
                    toast.error(
                        "Please verify your email before login, or use a magic link to sign in and confirm your email.",
                    );
                } else {
                    toast.error(message);
                }
            }
        },
    });

    const form = useForm({
        defaultValues: {
            email: "demo@gmail.com",
            password: "password",
        } as Schema,
        validationLogic: revalidateLogic(),
        validators: {
            onDynamic: schema,
        },
        onSubmit: ({ value }) => {
            signInMutation.mutate(value);
        },
    });

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        form.handleSubmit();
    };

    return (
        <form onSubmit={onSubmit}>
            <FormInput
                label="Email Address"
                form={form}
                name="email"
                className="mt-1"
                placeholder="Enter Email"
                prefix={<MailIcon className="text-muted-foreground size-4.5" />}
            />
            <div className="mt-2">
                <FormPasswordInput form={form} name="password" placeholder="Password" label="Password" />
            </div>
            <div className="mt-6 flex items-center justify-center">
                <Button disabled={signInMutation.isPending} type="submit">
                    {signInMutation.isPending ? <Spinner /> : <LogInIcon className="size-4" />}
                    Sign In
                </Button>
            </div>
            <div className="mt-4 flex justify-center">
                <Link href="/sign-up" className="not-hover:text-muted-foreground text-sm transition-all">
                    New here? Create an Account
                </Link>
            </div>
        </form>
    );
};
