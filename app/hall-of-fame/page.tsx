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

const HallOfFame = () => {
  return (
    <GsapReveal className="my-8 content-section">
      <h1
        className={cn(
          playFairDisplay.className,
          "lg:text-[50px] text-3xl text-center"
        )}
      >
        Hall Of Fame
      </h1>
      <div className="text-center mt-4 text-gray-600">
        Celebrating milestones, achievements, and key contributions.
      </div>

      <Separator className="my-6" />

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Academic Milestones</h2>
        <div className="flex mb-4">
          <span className="text-gray-600 mr-1">CS Major </span> @{" "}
          <Link
            href={"https://uopeople.edu "}
            className="underline flex items-end text-center mx-1"
          >
            {" "}
            University Of The People <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
        <p className="text-gray-600">
          Progressed through core courses in software development, computer
          science, and engineering principles.
        </p>
      </section>

      <Separator className="my-6" />

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Professional Achievements</h2>
        <ul className="list-disc list-inside">
          <li className="mb-6 list-none">
            <div className="font-bold text-lg mb-2">
              Junior Team Lead, Product Engineer & Technical Judge @{" "}
              <Link href="https://nativelyai.com" className="underline text-blue-500" target="_blank">NativelyAI</Link>
              {" "}&{" "}
              <Link href="https://lablab.build" className="underline text-blue-500" target="_blank">LabLab</Link>
            </div>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>
                <span className="font-medium text-foreground">Team Leadership:</span> I coordinate engineering activities, keep track of team progress, follow up on tasks and deliverables, and support the team to make sure we're building and shipping products effectively, while staying actively involved in product development and technical implementation.
              </li>
              <li>
                <span className="font-medium text-foreground">Builder:</span> Building and shipping production features for <span className="italic">Builder</span>, an AI-powered software development platform used by 10k+ users.
              </li>
              <li>
                <span className="font-medium text-foreground">Agentic Core Architectures:</span> Engineered autonomous state machines for task execution within Builder, enabling LLM agents to auto-start, self-assign, track, and complete full-stack features sequentially.
              </li>
              <li>
                <span className="font-medium text-foreground">AI Design Skill:</span> Developed an AI design skill that enables Builder's agents to generate beautiful, functional, and accessible websites and applications.
              </li>
              <li>
                <span className="font-medium text-foreground">Design System:</span> Led the design system initiative, setting up its repository, development workflows, deployment pipeline, and ESLint standards, and building reusable components with Storybook documentation. Migrated product components to the shared design system and re-architected the generated-project layout engine around reusable components and design tokens.
              </li>
              <li>
                <span className="font-medium text-foreground">Agent Behavior & Reliability:</span> Eliminated non-deterministic UI output, fixed streaming failures and edge cases in AI-driven interface generation, and wrote security rules to neutralize prompt injection and jailbreaks.
              </li>
              <li>
                <span className="font-medium text-foreground">Developer Relations & Technical Evaluation:</span> Official Hackathon Judge and engineering mentor at Lablab.ai, working directly with developers and product stakeholders and shipping critical fixes for beta users.
              </li>
            </ul>
          </li>

          <li className="mb-6 list-none">
            <div className="font-bold text-lg mb-2">Hackathons: Mentor & Technical Judge</div>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li>
                Hackathon mentor and technical judge at the{" "}
                <Link
                  href="https://lablab.build/ai-hackathons/nativebuilder-build-without-limits"
                  className="underline text-blue-500"
                  target="_blank"
                >
                  NativeBuilder: Build Without Limits
                </Link>{" "}
                hackathon on Lablab, which we organized. It drew 3k+ participants and hundreds of shipped products.
              </li>
              <li>
                Technical IBM mentor at the{" "}
                <Link
                  href="https://lablab.build/ai-hackathons/ibm-bob-2-hackathon"
                  className="underline text-blue-500"
                  target="_blank"
                >
                  IBM Bob 2 Hackathon
                </Link>
                , with 15k+ participants, 3.4k+ teams and 1.1k+ AI
                applications built.
              </li>
            </ul>
          </li>

          <li>
            ALX Alumni{" "}
            <Link
              href="https://alxafrica.com"
              className="underline text-blue-500"
              target="_blank"
            >
              ALX Africa
            </Link>
            , certified as a Software Engineer graduate, specialized in backend
            development.
          </li>

          <li>
            Led team{" "}
            <Link
              href="https://taikai.network/hackbox/hackathons/webfusionlagos/projects/clpk6l8s300bi0z01tim9nv28/idea"
              className="underline text-blue-500"
              target="_blank"
            >
              KEGHA
            </Link>{" "}
            to secure First Runner-Up position in the{" "}
            <Link
              href="taikai.network/hackbox/hackathons/webfusionlagos/projects"
              className="underline text-blue-500"
              target="_blank"
            >
              NEAR Web Fusion Hackathon
            </Link>{" "}
            , developing innovative solutions under tight deadlines.
          </li>
          <li>
            <Link
              href="https://hng.tech"
              target="_blank"
              className="underline text-blue-500"
            >
              HNGX Finalist
            </Link>{" "}
            specialized as a Backend Engineer, ranked among the top 300 out of
            11k+ participants in an internship program.
          </li>

          <li>
            Won a honorary award at{" "}
            <Link
              href="https://lablab.ai/event/co-creating-with-gpt-5"
              className="underline text-blue-500"
              target="_blank"
            >
              Co-creating with GPT-5 hackathon.
            </Link>{" "}
            I built Lexi (A tool that helps users understand their contracts in
            seconds){" "}
            <Link
              href="https://lexicontract.com"
              className="underline text-blue-500"
              target="_blank"
            >
              Lexicontract.com
            </Link>{" "}
          </li>
        </ul>
      </section>

      <Separator className="my-6" />

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Open Source Contributions</h2>
        <ul className="list-disc list-inside">
          <li>
            Creator of{" "}
            <Link
              href="https://chowbot.adedoyin.dev"
              className="underline text-blue-500"
              target="_blank"
            >
              Chowbot
            </Link>{" "}
            — an MCP server that lets you order food from Chowdeck straight from
            your AI assistant.
          </li>

          <li>
            Creator of{" "}
            <Link
              href="https://github.com/adedoyin-emmanuel/telebot"
              className="underline text-blue-500"
              target="_blank"
            >
              Telebot
            </Link>{" "}
            — a Telegram bot starter kit built on Cloudflare Workers, so you can
            ship a bot to production without the boilerplate.
          </li>

          <li>
            Creator of{" "}
            <Link
              href="https://github.com/adedoyin-emmanuel/tsfluent"
              className="underline text-blue-500"
              target="_blank"
            >
              Tsfluent
            </Link>{" "}
            — a fluent Result type for TypeScript that makes handling success and
            failure states clean and expressive.
          </li>
        </ul>
      </section>

      <Separator className="my-6" />

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Testimonials</h2>
        <blockquote className="italic text-gray-600 border-l-4 pl-4">
          "Emmanuel delivers consistently, every single time. He's the person you
          can trust to build and fix things quickly."
          <span className="block mt-2 font-bold">— Team Lead</span>
        </blockquote>
        <blockquote className="italic text-gray-600 border-l-4 pl-4 mt-4">
          "Emma consistently ships high-quality products quickly. A reliable
          asset to any team!"
          <span className="block mt-2 font-bold">— Project Lead</span>
        </blockquote>
        <p className="text-gray-600 mt-4">...and many more.</p>
      </section>
    </GsapReveal>
  );
};

export default HallOfFame;
