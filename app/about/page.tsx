import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Playfair_Display } from "next/font/google";

import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import GsapReveal from "@/app/components/gsap-reveal";

const playFairDisplay = Playfair_Display({
  weight: "500",
  subsets: ["latin"],
});

const About = () => {
  return (
    <GsapReveal className="my-4 content-section">
      <br />
      <h1
        className={cn(
          playFairDisplay.className,
          "lg:text-[50px] text-3xl text-center"
        )}
      >
        Adedoyin Emmanuel Adeniyi
      </h1>
      <br />

      <div className="mx-auto flex items-center justify-center">
        <span className="text-gray-600 mx-1">CS Major </span> @{" "}
        <Link
          href={"https://uopeople.edu "}
          className="underline flex items-end text-center mx-1"
        >
          {" "}
          University Of The People <ArrowUpRight className="h-5 w-5" />
        </Link>
      </div>

      <div className="flex items-center justify-center my-4">
        <div className="lg:flex items-start justify-center lg:gap-6 lg:w-[900px] my-5">
          <img
            src={"/emma-3.jpg"}
            alt="Adedoyin Emmanuel Adeniyi"
            width={400}
            height={600}
            className="rounded-lg mx-auto lg:my-0 my-4"
          />

          <div className="lg:my-0 my-3">
            <p>
              I'm a Product Engineer and Junior Team Lead at{" "}
              <Link href="https://nativelyai.com" className="underline text-blue-500">
                Natively AI
              </Link>
              , where I work on Builder. I'm an alumnus of the{" "}
              <Link href="https://alxafrica.com" className="underline text-blue-500">
                ALX Software Engineering Program
              </Link>{" "}
              and a Computer Science major.
            </p>

            <br />

            <p>
              I build fullstack web and mobile apps, mostly with{" "}
              <span className="font-semibold">
                TypeScript, Python, Next.js and Node.js
              </span>
              . I like working on both ends: fast, accessible interfaces on the
              front, and backends that hold up as the product grows.
            </p>

            <br />

            <p>
              Lately I've been exploring AI integrations and building MCP
              servers. That's how{" "}
              <Link href="https://chowbot.adedoyin.dev" className="underline text-blue-500">
                Chowbot
              </Link>{" "}
              came about. It lets you order food from Chowdeck through your AI
              assistant.
            </p>

            <br />

            <p>
              Outside work, I mentor and judge at AI hackathons and work on open
              source projects.
            </p>

            <Separator className="my-5" />

            <p>
              In my free time, I enjoy playing Call Of Duty and Racing Games.{" "}
            </p>

            <Link href={"/projects"}>
              <button className="rounded-[30px] my-4 border hover:bg-black transition-all duration-400 ease-in hover:text-white border-black p-2 w-32 flex items-center justify-center">
                Projects <ArrowUpRight strokeWidth={1.5} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </GsapReveal>
  );
};

export default About;
