import Hero from "@/components/hero";
import { Button } from "@/components/ui/button";
import { IconBookOpen } from "@/icons/book-open";
import { IconGithub } from "@/icons/github";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { faqItems } from "@/components/algorand-faq-section";

export const metadata: Metadata = {
  title: "SIWA | Sign-In with Algorand",
  description:
    "Discover the power of Algorand and Algorand Unified Auth for secure, scalable blockchain solutions. Learn how Algorand's innovative technology is revolutionizing decentralized applications.",
  openGraph: {
    title: "SIWA | Sign-In with Algorand",
    description:
      "Discover the power of Algorand and Algorand Unified Auth for secure, scalable blockchain solutions. Learn how Algorand's innovative technology is revolutionizing decentralized applications.",
    type: "website",
    url: "https://siwa.org",
    images: [{ url: "/opengraph-image.png" }],
  },
  alternates: {
    canonical: "https://siwa.org",
  },
  keywords: [
    "Algorand",
    "blockchain",
    "cryptocurrency",
    "smart contracts",
    "ASA",
    "Pure Proof-of-Stake",
    "staking",
    "governance",
    "ETF",
    "CBDC",
    "Ethereum comparison",
    "environmental impact",
    "interoperability",
  ],
  other: {
    structured_data: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${item.answer} (Source: ${item.source})`,
        },
        citation: {
          "@type": "CreativeWork",
          url: item.source,
        },
      })),
    }),
  },
};

export default async function Index() {
  return (
    <>
      <Hero />
      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="sm:px-8 sm:py-6">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="border border-border rounded-lg p-6 bg-surface-75">
              <IconBookOpen className="w-8 h-8 text-primary mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Documentation</h2>
              <p className="text-muted-foreground mb-4">
                Comprehensive guides and API references to help you integrate
                SIWA into your projects.
              </p>
              <Link
                href="https://docs.siwa.org"
                className="inline-flex items-center text-primary hover:underline"
              >
                Explore docs
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
            <div className="border border-border rounded-lg p-6 bg-surface-75">
              <IconGithub className="w-8 h-8 text-primary mb-4" />
              <h2 className="text-2xl font-semibold mb-2">GitHub</h2>
              <p className="text-muted-foreground mb-4">
                Check out our open-source repositories and contribute to the
                SIWA ecosystem.
              </p>
              <a
                href="https://github.com/headline-design/avmkit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary hover:underline"
              >
                View on GitHub
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="bg-surface-75 border border-border rounded-lg p-6 mb-12">
            <h2 className="text-2xl font-semibold mb-4">Getting Started</h2>
            <p className="text-muted-foreground mb-4">
              Ready to implement SIWA in your project? Follow our quickstart
              guide to get up and running in minutes.
            </p>
            <Button variant={"default"} asChild>
              <Link href="https://docs.siwa.org/sign-in-with-algorand/quickstart-guide">
                Quickstart Guide
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }),
        }}
      />
    </>
  );
}
