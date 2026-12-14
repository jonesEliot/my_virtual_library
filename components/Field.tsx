import { type InputHTMLAttributes } from "react";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string
    inputClassName?: string
}

export default function Field(props: FieldProps){
    const { className, label, inputClassName, ...inputProps } = props
    return (
        <>
            <label className={`flex flex-col gap-1 ${className ?? ''}`}>
                <span>{label}</span>
                <input className={`border rounded px-3 py-2 ${inputClassName ?? ''}`} {...inputProps} />
            </label>
        </>
    )
}