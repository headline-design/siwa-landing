import Link from "next/link";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { IconExternalLink } from "@/icons/external-link";

export default async function HeaderRight() {
  return (
    <div className="hidden sm:flex gap-4 items-center">
      <div>
        <Badge variant={"default"} className="font-normal pointer-events-none">
          Web3 + Web2
        </Badge>
      </div>
      <div className="flex gap-2">
        <Button asChild size="sm" variant={"outline"}>
          <Link prefetch={false} target="_blank" href="https://atlas.box/help/article/building-on-algorand">
            Learn More{" "}
            <IconExternalLink className="ml-2 w-4 h-4 flex-shrink-0" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
