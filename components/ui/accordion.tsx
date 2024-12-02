"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type AccordionContextValue = {
  openItems: string[];
  toggleItem: (value: string) => void;
  type: "single" | "multiple";
};

const AccordionContext = React.createContext<AccordionContextValue | null>(
  null
);

const useAccordionContext = () => {
  const context = React.useContext(AccordionContext);
  if (!context) {
    throw new Error("Accordion components must be used within an Accordion");
  }
  return context;
};

const Accordion = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    type?: "single" | "multiple";
    collapsible?: boolean;
    defaultValue?: string | string[];
  }
>(
  (
    {
      className,
      children,
      type = "single",
      collapsible = false,
      defaultValue = [],
      ...props
    },
    ref
  ) => {
    const [openItems, setOpenItems] = React.useState<string[]>(
      Array.isArray(defaultValue)
        ? defaultValue
        : defaultValue
          ? [defaultValue]
          : []
    );

    const toggleItem = React.useCallback(
      (value: string) => {
        setOpenItems((prev) => {
          const isOpen = prev.includes(value);
          if (isOpen) {
            return collapsible || type === "multiple"
              ? prev.filter((item) => item !== value)
              : prev;
          } else {
            return type === "single" ? [value] : [...prev, value];
          }
        });
      },
      [type, collapsible]
    );

    const contextValue = React.useMemo(
      () => ({ openItems, toggleItem, type }),
      [openItems, toggleItem, type]
    );

    return (
      <AccordionContext.Provider value={contextValue}>
        <div ref={ref} className={cn("w-full", className)} {...props}>
          {children}
        </div>
      </AccordionContext.Provider>
    );
  }
);
Accordion.displayName = "Accordion";

const AccordionItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value: string }
>(({ className, children, value, ...props }, ref) => {
  const { openItems } = useAccordionContext();
  const isOpen = openItems.includes(value);

  return (
    <div
      ref={ref}
      className={cn("border-b", className)}
      data-state={isOpen ? "open" : "closed"}
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<any>, { value });
        }
        return child;
      })}
    </div>
  );
});
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { value?: string }
>(({ className, children, value, ...props }, ref) => {
  const { toggleItem, openItems } = useAccordionContext();
  const isOpen = value ? openItems.includes(value) : false;

  return (
    <button
      ref={ref}
      onClick={() => value && toggleItem(value)}
      className={cn(
        "flex w-full items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className
      )}
      data-state={isOpen ? "open" : "closed"}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </button>
  );
});
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value?: string }
>(({ className, children, value, ...props }, ref) => {
  const { openItems } = useAccordionContext();
  const isOpen = value ? openItems.includes(value) : false;

  return (
    <div
    date-state={isOpen ? "open" : "closed"}
      ref={ref}
      className={cn(
        "overflow-hidden text-sm transition-all ",
        isOpen ? "animate-accordion-down" : "animate-accordion-up",
        className
      )}
      {...props}
    >
      <div className={cn("pb-4 pt-0", isOpen ? "animate-accordion-down" : "hidden animate-accordion-up ")}>{children}</div>
      <div className="sr-only">{children}</div>
    </div>
  );
});
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
