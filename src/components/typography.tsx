import { cva } from "class-variance-authority";
import { cn } from "cn";
import type { LinkProps } from "next/link";
import NextLink from "next/link";
import type { HTMLAttributes, ReactNode } from "react";
import { createElement } from "react";

interface HeadlineProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  level: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

const headlineClasses = cva("text-primary scroll-m-20 tracking-tight", {
  variants: {
    level: {
      h1: "mb-3 text-4xl font-bold",
      h2: "text-3xl font-semibold first:mt-0",
      h3: "text-2xl font-semibold",
      h4: "text-xl font-semibold",
      h5: "text-lg font-medium",
      h6: "text-base font-medium",
    },
  },
});

export function Headline({
  children,
  level,
  className,
  ...props
}: HeadlineProps) {
  return createElement(
    level,
    {
      className: cn(headlineClasses({ level }), className),
      ...props,
    },
    children
  );
}

export function Link({
  href,
  children,
  className,
  target,
  ...props
}: HTMLAttributes<HTMLAnchorElement> &
  LinkProps & { children?: ReactNode; className?: string; target?: string }) {
  return (
    <NextLink
      className={cn(
        "text-primary font-medium underline-offset-4 hover:underline",
        className
      )}
      href={href}
      target={target}
      {...props}
    >
      {children}
    </NextLink>
  );
}
