import { type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export default function Button (props: ButtonProps){
    const {className, ...buttonProps} = props
    return (
        <button
        className={`bg-slate-800 text-white rounded px-4 py-2 hover:bg-slate-700 ${className ?? ''}`}
        {...buttonProps}
        />
    )
}