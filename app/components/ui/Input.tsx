"use client";

import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = ({ label, ...props }: Props) => {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm">{label}</label>}
      <input
        {...props}
        suppressHydrationWarning
        className="border px-3 py-2 rounded outline-none focus:ring-2 focus:ring-yellow-400"
      />
    </div>
  );
};

export default Input;
