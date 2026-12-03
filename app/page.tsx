import type { Metadata } from "next";
import type { Route } from "next";
import Link from "next/link";

import {
  MarkInsureOs,
  MarkBrokerOs,
} from "@/components/figures/product-marks";
import { Reveal } from "@/components/ui/reveal";
import { ClientLogos } from "@/components/page/logo-wall";
import { IconChip } from "@/components/ui/icons";
import {
  Action,
  ArrowRight,
  Band,
  Card,
  Container,
  Eyebrow,
  Lead,
  SectionHead,
  TextLink,
} from "@/components/ui/primitives";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, graph } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Datanox | Dynamics 365 and Power Platform Experts",
  description:
    "We build Dynamics 365 and Power Platform systems, sell five products of our own, and place senior consultants inside your team. Working across Australia, the Gulf and the United States.",
  path: "/",
});

/* ==========================================================================
   Content
   ========================================================================== */

/**
 * Five products, each described on its own terms.
 *
 * The earlier version of this page ran three cards under the heading "Three
 * products that share their data", with the line "bought together they stop
 * being three tools". That framing was wrong: these are separate pieces of
 * software sold separately, and two of the five were filed under an industry
 * rather than shown as products at all.
 *
 * No entry below refers to another entry.
 */
const products = [
  {
    key: "governance" as const,
    name: "Governance and Performance",
    line: "Budget, delivery and KPI in one governed system",
    body: "Your ERP records the transaction. This records the decision behind it. So when someone asks whether a piece of spending actually achieved anything, you can answer from live data instead of piecing it together after the fact.",
    audience: "Finance and strategy leads in multi entity organisations",
    mark: () => (
      <img
        src="/GPP.svg"
        width={452}
        height={458}
        alt="Governance and Performance product illustration"
        loading="lazy"
        className="mx-auto block h-auto w-full max-w-[20rem] object-contain"
      />
    ),
    icon: "budget" as const,
    capabilities: ["Budgeting", "Project execution", "KPI management", "Audit trail"],
  },
  {
    key: "intelliForm" as const,
    name: "Intelli Form",
    line: "Complex forms on Power Pages, without custom code",
    body: "Build multi step forms with conditional logic, instant validation and payments built right in. Every submission lands as a Dataverse record, so nobody has to retype it from an email.",
    audience: "Process owners running applications, requests and certifications",
    mark: () => (
      <img
        src="/Intelli_form.svg"
        width={450}
        height={354}
        alt="Intelli Form product illustration"
        loading="lazy"
        className="mx-auto block h-auto w-[90%] max-w-[18rem] object-contain"
      />
    ),
    icon: "drag" as const,
    capabilities: ["Drag and drop builder", "Conditional steps", "Payments", "Portal embedding"],
  },
  {
    key: "intelliAssessment" as const,
    name: "Intelli Assessment",
    line: "Turn policy into fair, weighted scoring you can defend",
    body: "Dynamics 365 cannot do rule based assessment out of the box, so we added it. You set the categories, criteria, questions and rules, and every score rolls up to an outcome you can trace back to the rule and the evidence behind it.",
    audience: "Admissions, eligibility and certification programmes",
    mark: () => (
      <img
        src="/Intelli_assessment.svg"
        width={332}
        height={287}
        alt="Intelli Assessment product illustration"
        loading="lazy"
        className="mx-auto block h-auto w-[84%] max-w-[16.8rem] object-contain"
      />
    ),
    icon: "rubric" as const,
    capabilities: ["Weighted rubrics", "Automated outcomes", "Policy extraction", "Appeal ready trail"],
  },
  {
    key: "insureos" as const,
    name: "InsureOS",
    line: "Insurers publish products as live, governed APIs",
    body: "Design products, rate and quote them, and route approvals in one place. When a product is ready, it goes live to brokers as a working connection, not a rate sheet and a phone number.",
    audience: "Insurers distributing through brokers",
    mark: MarkInsureOs,
    icon: "shield" as const,
    capabilities: ["Product studio", "Rating engine", "Referral routing", "Channel governance"],
  },
  {
    key: "brokeros" as const,
    name: "BrokerOS",
    line: "A broker quotes against every connected insurer",
    body: "Send one request from one book of business and see quotes from every connected insurer side by side. Your existing agency system stays exactly where it is.",
    audience: "Brokers running placement at volume",
    mark: MarkBrokerOs,
    icon: "tender" as const,
    capabilities: ["Aggregator portal", "Tender management", "Bind and pay", "Whole book view"],
  },
];

const industries = [
  {
    key: "government" as const,
    name: "Government",
    region: "The Gulf and Australia",
    line: "Budget, delivery and reporting an auditor can follow",
    body: "Strategic plans linked all the way down to committed spend, citizen services on Power Pages, grant and tender assessment, and correspondence that finally leaves the shared mailbox.",
    proof: "Governance and Performance",
    icon: "shield" as const,
  },
  {
    key: "notForProfit" as const,
    name: "Not for Profit",
    region: "Australia",
    line: "Fundraising, NDIS, health and professional associations",
    body: "Pledge campaigns and donor management, NDIS scheduling and approvals, patient engagement, and reports in whatever format each funder asks for.",
    proof: "Community Work Australia",
    icon: "handshake" as const,
  },
  {
    key: "financialServices" as const,
    name: "Financial Services",
    region: "The Gulf and Australia",
    line: "Banks, lenders, insurers and brokers",
    body: "Onboarding that reads the documents before an officer even opens them, lending built around your own policy rules, and the insurer to broker link that neither side's vendor ever built.",
    proof: "InsureOS and BrokerOS",
    icon: "shield" as const,
  },
  {
    key: "education" as const,
    name: "Education",
    region: "Australia",
    line: "One request routed across admin, finance and records",
    body: "Admissions, degree issuance, digital transactions and assessment, moved out of manual review and into a clear process where everyone can see where a request stands.",
    proof: "UNSW and University of Melbourne",
    icon: "book" as const,
  },
];

const testimonials = [
  {
    quote:
      "Datanox helped us automate our workflows and reduce manual processing time by 40 percent. Their solution is reliable, scalable and easy to use.",
    name: "Ahmed Khan",
    role: "Operations Manager",
    org: "Community Work Australia",
  },
  {
    quote:
      "Their team understood our needs perfectly and delivered a solution that improved efficiency across our entire organisation.",
    name: "Sarah Mitchell",
    role: "Head of Digital Transformation",
    org: "CHF Australia",
  },
  {
    quote:
      "We saw a significant improvement in productivity and accuracy after implementing the Datanox solution.",
    name: "Michael Brown",
    role: "IT Director",
    org: "FYP Hub",
  },
  {
    quote:
      "Datanox transformed a complex manual process into a smooth, automated workflow. Our team now spends far less time on repetitive administrative tasks.",
    name: "Daniel Wilson",
    role: "Business Operations Lead",
    org: null,
  },
];

/* ==========================================================================
   Page
   ========================================================================== */

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: graph(breadcrumbs([{ name: "Home", path: "/" }])),
        }}
      />

      {/* ================================================================ */}
      {/* Hero                                                             */}
      {/* ================================================================ */}
      <Band tone="canvas" block="hero" className="overflow-hidden">
        <Container wide className="relative">
          <div data-home-hero-grid="" className="grid items-start gap-12 pb-16 pt-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10 lg:pb-24 lg:pt-16">
            <div data-hero-interactive="" className="min-w-0">
              <Reveal>
                <Eyebrow>Microsoft Ecosystem</Eyebrow>
              </Reveal>

              <Reveal
                as="h1"
                mask
                delay={90}
                className="home-hero-title mt-7 w-full max-w-none text-d1"
                aria-label="Enterprise Apps & Agents for Microsoft Ecosystem"
              >
                <span className="pt-[0px] pb-[0px] mt-[6px]">
                  <span
                    data-home-gradient=""
                    style={{ width: "auto", whiteSpace: "normal" }}
                    className="bg-gradient-to-br from-o-500 via-o-600 to-o-700 bg-clip-text text-transparent text-[clamp(2.25rem,4.45vw,4rem)]"
                  >
                    Enterprise Apps &amp; Agents
                  </span>
                </span>
                <span className="pt-[0px] pb-[0px]">
                  <span
                    style={{ width: "auto", whiteSpace: "normal" }}
                    className="text-[clamp(2.25rem,4.45vw,4rem)]"
                  >
                    for Microsoft Ecosystem
                  </span>
                </span>
              </Reveal>

              <Reveal delay={340} className="home-hero-lead mt-7">
                <Lead>
                  Datanox designs, builds and runs Enterprise Apps and Agents
                  for governments, universities, insurers and not for profit
                  organisations to make smarter and informed decisions.
                </Lead>
              </Reveal>

              <Reveal
                delay={1160}
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
              >
                <Action href={href("contact")}>Talk to us about a project</Action>
                <Action href={href("services")} variant="ghost">
                  How we work
                  <ArrowRight />
                </Action>
              </Reveal>

              <Reveal
                delay={1320}
                className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-rule pt-7"
              >
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
                  Built on
                </span>
                {["Dynamics 365", "Power Platform", "Dataverse", "Copilot"].map(
                  (platform) => (
                    <span
                      key={platform}
                      className="text-[0.875rem] font-medium text-ink-2"
                    >
                      {platform}
                    </span>
                  ),
                )}
              </Reveal>
            </div>

            <Reveal delay={200} className="hero-media lg:pt-12">
              <div data-hero-interactive="" className="hero-illustration relative isolate mx-auto w-full max-w-[36rem] lg:-ml-[15%] lg:w-[115%] lg:max-w-none">
                <img
                  src="/modular-coding.svg"
                  width={452}
                  height={450}
                  alt="Modular blocks representing enterprise apps and agents"
                  className="relative z-10 block h-auto w-full object-contain"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Band>

      <ClientLogos />

      {/* ================================================================ */}
      {/* Three ways to buy                                                */}
      {/* ================================================================ */}
      <Band tone="warm" block="models">
        <Container wide>
          <div className="pb-band pt-[clamp(1.5rem,1rem+2vw,3rem)]">
            <Reveal>
              <SectionHead
                eyebrow="How to work with us"
                title={
                  <>
                    One team.
                    <br />
                    Three ways to work with us.
                  </>
                }
                titleClassName="pl-[0px] pr-[0px] ml-[0px] mr-[0px]"
                lead="These are separate offers for different needs, not bronze, silver and gold versions of the same thing. Most clients start with one and add another later."
              />
            </Reveal>

            <ul className="mt-12 grid gap-5 lg:grid-cols-3">
              {[
                {
                  key: "governance" as const,
                  label: "Products",
                  headline: "We accelerate you",
                  body: "Five products built on Power Platform. Each one is sold on its own and was shaped by real projects, not by ideas on a whiteboard.",
                  cta: "See the five products",
                },
                {
                  key: "services" as const,
                  label: "Platform Services",
                  headline: "We design and build it",
                  body: "Dynamics 365, Power Platform, AI and Copilot, plus moving you off old on premises servers. We handle everything from the first build to ongoing support.",
                  cta: "See what we deliver",
                },
                {
                  key: "staffAug" as const,
                  label: "People",
                  headline: "Our team inside yours",
                  body: "Senior consultants from our own delivery team, working your hours, inside your systems, for anywhere from six months to three years.",
                  cta: "See who we place",
                },
              ].map((model, index) => (
                <Reveal as="li" key={model.label} delay={index * 90}>
                  <Link
                    data-interactive-card=""
                    href={href(model.key) as Route}
                    className="group flex h-full flex-col rounded-lg bg-surface p-7 shadow-[var(--shadow-soft)] ring-1 ring-rule transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] hover:ring-o-200 lg:p-8"
                  >
                    <span className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-o-700">
                      {model.label}
                    </span>
                    <span className="mt-4 block font-display text-[1.5rem] font-semibold leading-tight text-ink">
                      {model.headline}
                    </span>
                    <span className="mt-4 block text-[0.9375rem] leading-relaxed text-body">
                      {model.body}
                    </span>
                    <span className="mt-auto flex items-center gap-2 border-t border-rule pt-6 text-[0.875rem] font-medium text-o-700 mt-7">
                      {model.cta}
                      <ArrowRight />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </Band>

      {/* ================================================================ */}
      {/* Products, as five rows rather than a grid of three               */}
      {/* ================================================================ */}
      <Band tone="canvas" id="products" block="products">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="Products"
                title="Five products, sold separately"
                lead="Each product solves one problem well and is bought on its own. They run on the same platform, but you never have to buy them as a bundle."
              />
            </Reveal>

            <ul className="mt-14 flex flex-col gap-6">
              {products.map((product, index) => {
                const Mark = product.mark;
                const flipped = index % 2 === 1;
                return (
                  <Reveal as="li" key={product.key} delay={index * 70}>
                    <Card
                      hoverable
                      className={`grid items-center gap-8 !p-6 lg:!p-8 ${
                        flipped
                          ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]"
                          : "lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]"
                      }`}
                    >
                      {/* Explicit column placement rather than order, because
                          order changes placement sequence and would drop the
                          mark into whichever track came next. */}
                      <div
                        data-fig=""
                        data-reveal=""
                        suppressHydrationWarning
                        className={`overflow-hidden rounded-lg lg:row-start-1 ${
                          flipped ? "lg:col-start-2" : "lg:col-start-1"
                        }`}
                      >
                        <Mark />
                      </div>

                      <div
                        className={`lg:row-start-1 ${
                          flipped ? "lg:col-start-1" : "lg:col-start-2"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <IconChip name={product.icon} size="sm" />
                          <h3 className="font-display text-[1.5rem] font-semibold leading-tight text-ink">
                            {product.name}
                          </h3>
                        </div>
                        <p className="mt-3 font-display text-[1.0625rem] leading-snug text-o-700">
                          {product.line}
                        </p>
                        <p className="mt-3 w-full text-[0.9375rem] leading-relaxed text-body">
                          {product.body}
                        </p>
                        <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted">
                          {product.audience}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-2">
                          {product.capabilities.map((capability) => (
                            <span
                              key={capability}
                              className="rounded-pill bg-o-50 px-3 py-1.5 text-[0.75rem] font-medium text-o-800"
                            >
                              {capability}
                            </span>
                          ))}
                        </div>

                        <div className="mt-6 flex items-center border-t border-rule pt-5">
                          <TextLink href={href(product.key)}>
                            Open {product.name}
                          </TextLink>
                        </div>
                      </div>
                    </Card>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </Container>
      </Band>

      {/* ================================================================ */}
      {/* Industries                                                       */}
      {/* ================================================================ */}
      <Band tone="warmer" block="industries">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="Industries"
                title="Where the work concentrates"
                lead="We work where things are regulated, heavily reported and short on people to move data by hand. Our strength is in approval heavy environments, and we are honest that it does not carry over equally to every sector."
              />
            </Reveal>

            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {industries.map((industry, index) => (
                <Reveal as="li" key={industry.key} delay={index * 110}>
                  <Link
                    data-interactive-card=""
                    href={href(industry.key) as Route}
                    className="group flex h-full flex-col rounded-lg bg-surface px-5 py-7 shadow-[var(--shadow-soft)] ring-1 ring-rule transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] hover:ring-o-200 lg:py-8"
                  >
                    <span className="inline-flex w-fit items-center gap-2 rounded-pill bg-o-50 px-3 py-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-o-700">
                      {industry.region}
                    </span>
                    <h3 className="mt-5 text-d3">{industry.name}</h3>
                    <p className="mt-3 w-full max-w-none font-display text-[1.0625rem] leading-snug text-ink-2 [text-wrap:wrap]">
                      {industry.line}
                    </p>
                    <p className="mt-4 w-full max-w-none text-[0.9375rem] leading-relaxed [text-wrap:wrap]">
                      {industry.body}
                    </p>
                    <span className="mt-auto flex items-center justify-between gap-4 border-t border-rule pt-6 mt-7">
                      <span className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-muted">
                        {industry.proof}
                      </span>
                      <ArrowRight className="text-o-600" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={220} className="mt-8">
              <p className="text-[0.9375rem] text-muted">
                Energy projects, and anything outside these four sectors, go through our{" "}
                <TextLink href={href("services")}>delivery practice</TextLink>{" "}
                and our{" "}
                <TextLink href={href("staffAug")}>placed consultants</TextLink>.
                You can see every organisation we have worked with on the{" "}
                <TextLink href={href("clients")}>clients page</TextLink>.
              </p>
            </Reveal>
          </div>
        </Container>
      </Band>

      {/* ================================================================ */}
      {/* Proof                                                            */}
      {/* ================================================================ */}
      <Band tone="canvas" block="proofwall">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="In their words"
                align="center"
                title="What the work produced"
                lead="Real people, real organisations, and the results they measured."
                className="mx-auto max-w-[40rem]"
              />
            </Reveal>

            <ul className="mt-14 grid gap-6 sm:grid-cols-2">
              {testimonials.map((item, index) => (
                <Reveal as="li" key={item.name} delay={index * 80}>
                  <Card className="flex h-full flex-col">
                    <svg
                      viewBox="0 0 32 24"
                      aria-hidden="true"
                      className="h-5 w-7 fill-o-300"
                    >
                      <path d="M13 24V13.5C13 6 8.5 1 0 0v5c4.5 1 7 4 7 8.5H0V24h13Zm19 0V13.5C32 6 27.5 1 19 0v5c4.5 1 7 4 7 8.5h-7V24h13Z" />
                    </svg>
                    <blockquote className="mt-5 w-full max-w-none font-display text-[1.0625rem] leading-relaxed text-ink [text-wrap:wrap] lg:text-[1.125rem]">
                      {item.quote}
                    </blockquote>
                    <div className="mt-auto flex items-center gap-3 border-t border-rule pt-6 mt-7">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-o-400 to-o-600 font-display text-[0.9375rem] font-semibold text-white">
                        {item.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block text-[0.9375rem] font-medium text-ink">
                          {item.name}
                        </span>
                        <span className="block text-[0.8125rem] text-muted">
                          {item.role}
                          {item.org ? `, ${item.org}` : ""}
                        </span>
                      </span>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={200} className="mt-6">
              <Link
                data-interactive-card=""
                href={href("caseStudies") as Route}
                className="group flex flex-col gap-6 overflow-hidden rounded-xl bg-gradient-to-br from-o-500 to-o-700 p-8 shadow-[var(--shadow-glow)] transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between lg:p-10"
              >
                <span>
                  <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/70">
                    Case study
                  </span>
                  <span className="mt-3 block max-w-[28ch] font-display text-d3 !text-white">
                    Community Work Australia moved its reporting off
                    spreadsheets.
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-pill bg-white px-6 py-3.5 text-[0.9375rem] font-medium text-o-700">
                  Read the case study
                  <ArrowRight />
                </span>
              </Link>
            </Reveal>
          </div>
        </Container>
      </Band>

      {/* ================================================================ */}
      {/* Close                                                            */}
      {/* ================================================================ */}
      <Band tone="peach" block="close">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <div className="overflow-hidden rounded-xl bg-surface shadow-[var(--shadow-lift)] ring-1 ring-o-100">
                <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:p-16">
                  <div>
                    <Eyebrow>Next step</Eyebrow>
                    <h2 className="mt-6 text-d2 max-w-[22ch]">
                      Start from the estate you already run.
                    </h2>
                    <Lead className="mt-6">
                      Most conversations start with a Microsoft setup that someone
                      inherited and nobody loves. Show us yours. We will tell you
                      what to fix, what to replace, and what is already working fine.
                    </Lead>
                  </div>

                  <div className="flex flex-col items-start gap-4">
                    <Action href={href("contact")} className="w-full sm:w-auto">
                      Talk to us about a project
                    </Action>
                    <Action
                      href={href("staffAug")}
                      variant="ghost"
                      className="w-full sm:w-auto"
                    >
                      Or start with one person
                      <ArrowRight />
                    </Action>
                    <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
                      Prefer to read first? We publish{" "}
                      <Link
                        href={href("resources") as Route}
                        className="font-medium text-o-700 underline underline-offset-4"
                      >
                        six white papers
                      </Link>, and none of them sit behind a form.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Band>
    </>
  );
}
