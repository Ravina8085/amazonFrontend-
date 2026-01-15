"use client";

import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

const Button = ({
  children,
  variant = "primary",
  className,
  ...props
}: Props) => {
  return (
    <button
      {...props}
      className={clsx(
        "px-4 py-2 rounded text-sm font-medium transition",
        variant === "primary" &&
          "bg-yellow-400 hover:bg-yellow-500 text-black",
        variant === "secondary" &&
          "bg-gray-800 hover:bg-gray-900 text-white",
        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;
