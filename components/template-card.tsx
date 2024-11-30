import { Button } from "@/components/ui/button";
import { AlgorandIcon } from "@/icons/algorand";
import { IconSSRBadge } from "@/icons/ssr-badge";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowUpRight } from "lucide-react";

interface TemplateCardProps {
  name: string;
  description: string;
  StackIcon: React.ElementType;
  StackIcon2?: React.ElementType;
  stackCount?: number;
  ssrBadge?: boolean;
  link: string;
}

export function TemplateCard({
  name,
  description,
  StackIcon,
  StackIcon2,
  stackCount = 2,
  link,
  ssrBadge,
}: TemplateCardProps) {
  return (
    <a target="_blank" href={link} className="w-full h-full">
      <div className="group/panel relative rounded-xl p-px bg-surface-75 bg-gradient-to-b from-border to-border/50 dark:to-surface-100 transition-all hover:shadow-md flex items-center justify-center hover:bg-none hover:!bg-border-stronger h-full">
        {ssrBadge && (
          <div className="absolute top-2 right-2 px-2 py-1 z-20">
            <IconSSRBadge className="w-6 h-6" />
          </div>
        )}
        <div className="relative z-10 w-full h-full rounded-[11px] overflow-hidden text-foreground-light bg-surface-75 group/panel">
          <div className="flex flex-col justify-between">
            <div
              className={cn(
                "relative w-full aspect-[3/1] bg flex items-center justify-center gap-4 overflow-hidden"
              )}
            >
              <div className="relative z-10">
                <AlgorandIcon className="w-8 h-8 text-foreground" />
              </div>
              <div className="relative z-10">
                <StackIcon className="w-8 h-8 text-foreground" />
              </div>
              {StackIcon2 && (
                <div className="relative z-10">
                  <StackIcon2 className="w-8 h-8 text-foreground" />
                </div>
              )}
            </div>
          </div>
          <div className="p-5 flex flex-col gap-2 border-t border-muted">
            <div className="flex items-start justify-between">
              <h4 className="text-foreground text-lg">{name}</h4>
            </div>
            <p className="text-sm text-foreground-lighter">{description}</p>
          </div>
          <div>
            <div className="flex flex-col justify-between p-5 pt-0">
              <div className="flex items-stretch gap-2">
                <button className="relative justify-center cursor-pointer inline-flex items-center space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-none transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border hover:bg-surface-300 shadow-none focus-visible:outline-border-strong data-[state=open]:bg-surface-300 data-[state=open]:outline-border-strong border-transparent text-xs px-2.5 py-1 h-[26px] group overflow-hidden text-foreground-lighter group-hover/panel:text-foreground !bg-transparent !p-0">
                  <span className="truncate">View Template</span>
                  <div className="[&_svg]:h-[14px] [&_svg]:w-[14px] text-foreground-lighter">
                    <div className="relative w-3.5 h-3.5 flex items-center justify-center">
                      <ArrowUpRight className="lucide lucide-arrow-up-right absolute w-3.5 h-3.5 inset-0 transition-transform duration-200 translate-x-0 translate-y-0 group-hover/panel:translate-x-6 group-hover/panel:-translate-y-6" />
                      <ArrowUpRight className="lucide lucide-arrow-up-right absolute w-3.5 h-3.5 inset-0 transition-transform duration-200 -translate-x-6 translate-y-6 group-hover/panel:translate-x-0 group-hover/panel:-translate-y-0" />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}
