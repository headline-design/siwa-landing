import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconGithub } from "@/icons/github";
import { ArrowRight } from "lucide-react";

const algorandFeatures = [
  {
    name: "Pure Proof-of-Stake",
    description:
      "Algorand's unique consensus mechanism ensures high security, fast finality, and true decentralization.",
    link: "https://www.algorand.com/technology#PPOS",
  },
  {
    name: "Algorand Standard Assets (ASA)",
    description:
      "Create and manage any type of asset on Algorand's blockchain with ease, from cryptocurrencies to NFTs.",
    link: "https://developer.algorand.org/docs/get-details/asa/",
  },
  {
    name: "Smart Contracts",
    description:
      "Develop powerful decentralized applications with Algorand's Layer-1 smart contracts for enhanced security and efficiency.",
    link: "https://developer.algorand.org/docs/get-details/dapps/smart-contracts/",
  },
  {
    name: "Algorand Unified Auth",
    description:
      "Implement secure, efficient authentication in your dApps, ensuring user data protection and seamless experiences.",
    link: "https://docs.siwa.org/general-information/siwa-overview",
  },
  {
    name: "Staking Rewards",
    description:
      "Stake your Algo to help secure the network and collect rewards. Participate in Algorand's Pure Proof-of-Stake consensus mechanism.",
    link: "https://algorand.co/staking-rewards",
  },
  {
    name: "xGov Governance",
    description:
      "Participate in Algorand's decentralized governance through xGov. Vote on key proposals and help shape the future of the network.",
    link: "https://xgov.algorand.foundation/",
  },
  {
    name: "Liquid Staking",
    description:
      "Stake your cryptocurrency while receiving tradeable representative tokens, allowing you to earn rewards while maintaining asset liquidity.",
    link: "https://algorand.co/blog/what-is-liquid-staking-on-algorand",
  },
  {
    name: "Algorand Roadmap",
    description:
      "Explore Algorand's vision and upcoming developments. Stay informed about the future of the network and planned technological advances.",
    link: "https://algorand.co/technology/roadmap",
  },
];

export function AlgorandInfoSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-background sm:px-8 sm:py-6">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <h3 className="text-4xl font-medium text-center mb-4">
            Discover Algorand's Powerful Features
          </h3>
          <p className=" text-center text-muted-foreground p max-w-[450px] md:max-w-none mb-4">
            Explore how Algorand is revolutionizing blockchain technology and
            decentralized applications.
          </p>
          <Button asChild variant="secondary">
            <a
              href="https://github.com/algorand"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center"
            >
              Algorand GitHub
              <IconGithub className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>
        <div className="grid gap-6 mt-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
          {algorandFeatures.map((feature, index) => (
            <a
              key={index}
              href={feature.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`block ${index === 2 ? "md:col-span-2 lg:col-span-6" : index >= 3 ? "md:col-span-1 lg:col-span-2" : "md:col-span-1 lg:col-span-3"}`}
            >
              <Card className="flex flex-col h-full transition-colors hover:bg-muted cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {feature.name}
                    <ArrowRight className="w-4 h-4 ml-2 flex-shrink-0" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Button asChild>
            <a target="_blank" href="https://developer.algorand.org">
              Learn More About Algorand
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
