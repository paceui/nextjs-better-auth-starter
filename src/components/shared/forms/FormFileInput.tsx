import { ComponentProps, ReactNode, useEffect, useState } from "react";

import { AnyFormApi, type DeepKeys, useField } from "@tanstack/react-form";
import { EyeIcon } from "lucide-react";

import { FormError } from "@/components/shared/forms/FormError";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { GetFormData } from "./helpers";

export type FormFileInputProps<TForm extends AnyFormApi> = Omit<
    ComponentProps<"input">,
    "name" | "form" | "prefix" | "onChange"
> & {
    label?: ReactNode;
    form: TForm;
    name: DeepKeys<GetFormData<TForm>>;
    onChange?: (file: File | null) => void;
    defaultImage?: string;
};

export const FormFileInput = <TForm extends AnyFormApi>({
    label,
    form,
    name,
    className,
    onChange,
    defaultImage,
    ...rest
}: FormFileInputProps<TForm>) => {
    const [file, setFile] = useState<File | null>(null);
    const imgSrc = file ? URL.createObjectURL(file) : defaultImage;

    const field = useField({
        form,
        name,
    });

    useEffect(() => {
        onChange?.(file);
    }, [file, onChange]);

    const openFile = () => {
        if (imgSrc) {
            window.open(imgSrc, "_blank");
        } else if (file) {
            window.open(URL.createObjectURL(file), "_blank");
        }
    };

    return (
        <>
            <Field className="gap-1.5">
                <FieldLabel htmlFor={field.name} className="w-full">
                    {label}
                </FieldLabel>

                <div className="space-y-1 rounded-md border border-dashed p-2">
                    {imgSrc && (
                        <div className="bg-accent group relative w-fit rounded-md p-1">
                            <img src={imgSrc} alt="Avatar" className="size-20 rounded-md" />
                            <Button
                                type="button"
                                size="icon-xs"
                                variant="secondary"
                                onClick={openFile}
                                className="absolute end-2 top-2 cursor-pointer opacity-0 transition-all duration-300 group-hover:opacity-100">
                                <EyeIcon className="size-4" />
                            </Button>
                        </div>
                    )}
                    <Input
                        {...rest}
                        type="file"
                        className={className}
                        id={name}
                        name={name}
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                    />
                </div>
                <FormError form={form} name={name} className="mt-0.5" />
            </Field>
        </>
    );
};
