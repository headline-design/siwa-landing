import SIWALogo from "./siwa-logo";

export default function Header() {
  return (
    <div className="flex flex-col gap-16 items-center">
      <div className="flex gap-8 justify-center items-center">
        <a
          href="https://siwa.org"
          target="_blank"
          rel="noreferrer"
        >
          <SIWALogo />
        </a>
      </div>
      <h1 className="sr-only">Sign-In with Algorand</h1>
      <p className="text-3xl lg:text-4xl !leading-tight mx-auto max-w-xl text-center">
       The unified authentication standard for{" "}
        <a
          href="https://algorand.co"
          target="_blank"
          className="font-bold hover:underline"
          rel="noreferrer"
        >
          Algorand
        </a>{" "}
      </p>
      <div className="w-full p-[1px] bg-gradient-to-r from-transparent via-foreground/10 to-transparent my-8" />
    </div>
  );
}
