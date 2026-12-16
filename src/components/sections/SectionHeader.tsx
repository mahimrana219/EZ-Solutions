import clsx from "clsx";
import type { ReactNode } from "react";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  size?: "lg" | "md";
  className?: string;
  children?: ReactNode;
};

export function SectionHeader({ id, eyebrow, title, body, align = "left", size = "lg", className, children }: Props) {
  return (
    <div className={clsx(align === "center" && "mx-auto text-center", className)}>
      <Reveal as="p" className={clsx("eyebrow", align === "center" && "justify-center")}>
        <span aria-hidden className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_12px_2px_rgb(255_61_92/0.7)]" />
        {eyebrow}
      </Reveal>
      <SplitText
        as="h2"
        id={id}
        className={clsx(
          "mt-5 text-ink",
          size === "lg" ? "display-lg" : "display-md",
          align === "center" ? "mx-auto max-w-[18ch]" : "max-w-[20ch]",
        )}
      >
        {title}
      </SplitText>
      {body && (
        <Reveal
          as="p"
          index={2}
          className={clsx("mt-6 max-w-2xl text-lg leading-relaxed text-muted", align === "center" && "mx-auto")}
        >
          {body}
        </Reveal>
      )}
      {children}
    </div>
  );
}
