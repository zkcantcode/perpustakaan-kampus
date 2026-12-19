import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "solid" | "outline" | "ghost" | "primary" | "secondary" | "link";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  children: ReactNode;
}

/** Varian Swiss: solid, outline, ghost (tautan). Primary/secondary/link lama dipetakan. */
const VARIANT_CLASS: Record<ButtonVariant, string> = {
  solid: "btn-solid",
  primary: "btn-solid",
  outline: "btn-outline",
  secondary: "btn-outline",
  ghost: "btn-ghost",
  link: "btn-ghost",
};

export function Button({
  variant = "solid",
  size = "md",
  className,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  const classes = ["btn", VARIANT_CLASS[variant], size === "sm" ? "btn-sm" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
