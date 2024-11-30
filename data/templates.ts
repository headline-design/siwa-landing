import { IconConnection } from "@/icons/connection";
import { EthereumIcon } from "@/icons/ethereum";
import { NextFlatIcon } from "@/icons/next-flat";
import { SupabaseFlatIcon } from "@/icons/supabase-flat";

export const templates = [
    {
        name: "SIWA Connect",
        icon: IconConnection,
        description: "Quick integration of Sign-In with Algorand",
        features: ["Authentication", "Wallet connection", "User management"],
        stackCount: 2,
        ssrBadge: false,
        link: "https://siwa-connect.siwa.org",
      },
  {
    name: "AlgoStack",
    icon: NextFlatIcon,
    icon2: SupabaseFlatIcon,
    description: "Full-stack Algorand development template",
    features: ["React", "Next.js", "Tailwind CSS", "Algorand SDK"],
    stackCount: 3,
    ssrBadge: false,
    link: "https://algostack.siwa.org",
  },
  {
    name: "AlgoStack SSR",
    icon: NextFlatIcon,
    icon2: SupabaseFlatIcon,
    description: "Server-side rendering optimized AlgoStack",
    features: ["SSR", "Next.js", "Algorand SDK", "Performance optimized"],
    stackCount: 2,
    ssrBadge: true,
    link: "https://algostack-ssr.siwa.org",
  },
  {
    name: "AlgoStack EVM",
    icon: EthereumIcon,
    icon2: SupabaseFlatIcon,
    description: "AlgoStack template with EVM compatibility",
    features: ["EVM support", "Web3.js", "Ethers.js", "Cross-chain"],
    stackCount: 3,
    ssrBadge: true,
    link: "https://algostack-evm.siwa.org",
  },
];
