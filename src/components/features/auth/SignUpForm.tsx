"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";

import { revalidateLogic, useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { MailIcon, UserIcon, UserPlusIcon } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import { authClient } from "@/features/auth/client";

import { Links } from "@/lib/links";

import { FormInput, FormPasswordInput, setFieldError } from "@/components/shared/forms";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const schema = z.object({
    name: z.string("Please enter your name.").trim().min(4, "Name must be at least 4 characters long."),
    email: z.email("Please enter a valid email address."),
    password: z.string("Please create a password.").trim().min(8, "Password must be at least 8 characters long."),
});

type Schema = z.infer<typeof schema>;

export const SignUpForm = () => {
    const router = useRouter();

    const signUpMutation = useMutation({
        mutationFn: async (value: Schema) => {
            const { error } = await authClient.signUp.email({ ...value, callbackURL: "/dashboard" });
            if (error) {
                const message = error.message ?? "Something went wrong";
                if (error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
                    setFieldError(form, "email", message);
                } else {
                    toast.error(error.message);
                }
                return;
            }
            toast.success("You're all set! Please confirm your email to continue.");
            router.replace(Links.auth.signIn);
        },
    });

    const form = useForm({
        defaultValues: {
            name: "Demo",
            email: "demo@gmail.com",
            password: "password",
        } as Schema,
        validationLogic: revalidateLogic(),
        validators: {
            onDynamic: schema,
        },
        onSubmit: ({ value }) => {
            signUpMutation.mutate(value);
        },
    });

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        form.handleSubmit();
    };

    return (
        <form onSubmit={onSubmit}>
            <FormInput
                label="Full Name"
                form={form}
                name="name"
                className="mt-1"
                placeholder="Full Name"
                prefix={<UserIcon className="text-muted-foreground size-4.5" />}
            />
            <div className="mt-3">
                <FormInput
                    label="Email Address"
                    form={form}
                    name="email"
                    className="mt-1"
                    placeholder="Enter Email"
                    prefix={<MailIcon className="text-muted-foreground size-4.5" />}
                />
            </div>
            <div className="mt-3">
                <FormPasswordInput
                    form={form}
                    name="password"
                    className="mt-1"
                    placeholder="Password"
                    label="Password"
                />
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-4">
                <Button type="submit" className="gap-2" disabled={signUpMutation.isPending} aria-label="Sign Up">
                    {signUpMutation.isPending ? <Spinner /> : <UserPlusIcon className="size-4" />}
                    Create an Account
                </Button>
                <div className="flex justify-end">
                    <Link href="/sign-in" className="not-hover:text-muted-foreground text-sm transition-all">
                        Already have an account? Sign In
                    </Link>
                </div>
            </div>
        </form>
    );
};
