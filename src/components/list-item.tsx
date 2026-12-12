import { cn } from "cn";
import Link from "next/link";
import type { JSX, ReactNode } from "react";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

export function ListItem({
  title,
  topline,
  description,
  href,
  icon,
  variant = "muted",
}: {
  title: string;
  topline?: ReactNode;
  description?: string;
  href: string;
  icon?: JSX.Element;
  variant?: "muted" | "outline";
}) {
  return (
    <Item
      className={cn(
        "hover:bg-primary [a]:hover:bg-primary",
        variant === "outline" && "hover:bg-muted/50 [a]:hover:bg-muted/50"
      )}
      render={
        <Link href={href}>
          {icon && (
            <ItemMedia
              className="group-hover/item:text-primary-foreground"
              variant="icon"
            >
              {icon}
            </ItemMedia>
          )}
          <ItemContent className="truncate">
            {topline && (
              <ItemDescription className="group-hover/item:text-primary-foreground/85 truncate text-nowrap">
                {topline}
              </ItemDescription>
            )}
            <ItemTitle className="group-hover/item:text-primary-foreground flow-root w-full truncate text-nowrap">
              {title}
            </ItemTitle>
            {description && (
              <ItemDescription className="group-hover/item:text-primary-foreground/85 truncate text-nowrap">
                {description}
              </ItemDescription>
            )}
          </ItemContent>
        </Link>
      }
      variant={variant}
    />
  );
}
