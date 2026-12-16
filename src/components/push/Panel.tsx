import clsx from "clsx";
import type { ReactNode } from "react";

type Props = {
  id: string;
  children: ReactNode;
  /** Extra classes for the inner surface (background etc). */
  className?: string;
  labelledBy?: string;
  label?: string;
};

/** One full-viewport push-scroll panel. Must be a direct child of <PushStack>. */
export function Panel({ id, children, className, labelledBy, label }: Props) {
  return (
    <section id={id} className="panel" aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : label}>
      <div className={clsx("panel-inner", className)}>
        {children}
        <div className="panel-shade" aria-hidden />
      </div>
    </section>
  );
}
