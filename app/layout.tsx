import DeployButton from "@/components/deploy-button";
import HeaderRight from "@/components/header-right";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "next-themes";
import Link from "next/link";
import "./globals.css";
import { TemplatesSection } from "@/components/templates-section";
import { AlgorandInfoSection } from "@/components/algorand-info-section";
import { AlgorandFAQSection } from "@/components/algorand-faq-section";
import { Tweet as TweetProps } from "react-tweet/api"
import TwitterVideoGallerySection from "@/components/twitter-video-section";
import { getAndCacheTweet } from "@/lib/twitter";

const defaultUrl = process.env.VERCEL_URL
  ? `https://siwa.org`
  : "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(defaultUrl),
  title: "SIWA | Sign-In with Algorand",
  description:
    "Discover the power of Algorand and Algorand Unified Auth for secure, scalable blockchain solutions. Learn how Algorand's innovative technology is revolutionizing decentralized applications.",
  openGraph: {
    title: "SIWA | Sign-In with Algorand",
    description:
      "Discover the power of Algorand and Algorand Unified Auth for secure, scalable blockchain solutions. Learn how Algorand's innovative technology is revolutionizing decentralized applications.",
    images: [{ url: "/opengraph-image.png" }],
  },
  keywords:
    "Algorand, Algorand Auth, blockchain, cryptocurrency, decentralized applications, smart contracts, SIWA",
};

const tweetIds = [
  "1863664942039089163",
]

export default async function HomePage({ children }) {

  // add customThumb to tweet data

  const tweetsData = (await Promise.all(tweetIds.map((id) => getAndCacheTweet(id)))).filter(
    (t) => t,


  ) as TweetProps[]

  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <body className="bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main className="min-h-screen flex flex-col items-center">
            <div className="flex-1 w-full flex flex-col gap-20 items-center">
              <nav className="w-full flex justify-center border-b border-b-foreground/10 h-16">
                <div className="w-full max-w-5xl flex justify-between items-center p-3 px-5 text-sm">
                  <div className="flex sm:gap-5 justify-between sm:justify-start w-full sm:w-auto items-center font-semibold">
                    <Link href={"/"}>
                      <span className="hidden sm:flex">
                        Sign-In with Algorand
                      </span>{" "}
                      <span className="flex sm:hidden text-2xl">SIWA</span>
                    </Link>
                    <div className="flex items-center gap-2">
                      <DeployButton />
                    </div>
                  </div>
                  <HeaderRight />
                </div>
              </nav>
              <div className="flex flex-col gap-20 max-w-5xl p-5">
                {children}
              </div>
              {/* Templates Section */}


            </div>

            <TemplatesSection />
            <TwitterVideoGallerySection tweets={tweetsData} />
            <AlgorandInfoSection />
            <AlgorandFAQSection />
            <footer className="w-full flex items-center justify-center border-t mx-auto text-center text-xs gap-8 py-16 mt-32">
              <p>
                Powered by{" "}
                <a
                  href="https://github.com/headline-design"
                  target="_blank"
                  className="font-bold hover:underline"
                  rel="noreferrer"
                >
                  HEADLINE
                </a>
              </p>
              <ThemeSwitcher />
            </footer>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
