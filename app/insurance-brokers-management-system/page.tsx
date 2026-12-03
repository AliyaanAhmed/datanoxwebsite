import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";

import { ClientGrid } from "@/components/page/logo-wall";
import { clients } from "@/content/clients";
import { FigDisconnect } from "@/components/figures/disconnect";
import { FigInsuranceHero } from "@/components/figures/hero-visuals";
import { Reveal } from "@/components/ui/reveal";
import {
  ArrowRight,
  Band,
  Card,
  Container,
  SectionHead,
} from "@/components/ui/primitives";
import {
  ClosingCta,
  FaqSection,
  InsightPanel,
  PageHero,
  RelatedPages,
  type Faq,
} from "@/components/page/blocks";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import {
  breadcrumbs,
  faqPage,
  graph,
  service,
  softwareApplication,
} from "@/lib/schema";

const PATH = "/insurance-brokers-management-system/";
const ECOSYSTEM_IMAGE = "/insurance-ecosystem.png";

export const metadata: Metadata = pageMetadata({
  title: "AI Assisted Insurance Broker Management System",
  description:
    "InsureOS and BrokerOS connect insurers and brokers in the UAE. Quote, bind and renew directly between systems, without replacing either side's core platform.",
  path: PATH,
});

/*
 * Source review note (not rendered). The source customer section read:
 * "Join our growing network of clients that are experiencing the Slate
 * difference every day." Slate is not a Datanox brand, so that sentence is
 * withheld pending review and no replacement claim is made. The source logo
 * files are not reused; only verified marks from content/clients.ts appear.
 */

const INSUREOS_PDF =
  "https://datanox.io/wp-content/uploads/2026/06/Datanox-InsureOS-White-Paper.pdf";
const BROKEROS_PDF =
  "https://datanox.io/wp-content/uploads/2026/06/Datanox-BrokerOS-White-Paper.pdf";

const papers = [
  { name: "InsureOS White Paper", url: INSUREOS_PDF, side: "For insurers" },
  { name: "BrokerOS White Paper", url: BROKEROS_PDF, side: "For brokers" },
];

const stats = [
  {
    figure: "90%",
    label: "of broker and insurer trade",
    detail: "still runs on email, phone calls and spreadsheets.",
  },
  {
    figure: "300+",
    label: "brokers asking insurers for API access",
    detail: "that can't be built one connection at a time.",
  },
  {
    figure: "Direct Premium",
    label: "regulation",
    detail:
      "now pushes collection away from brokers, so the relationship must go system to system.",
  },
];

const sides = [
  {
    key: "insureos" as const,
    tag: "For insurers",
    name: "InsureOS",
    body: "The operating layer for an insurer that designs products and governs how the broker channel reaches them.",
    points: [
      "Product studio and broker management",
      "Rating, quoting, rules and approvals",
      "Publishes governed APIs and digital channels",
    ],
  },
  {
    key: "brokeros" as const,
    tag: "For brokers",
    name: "BrokerOS",
    body: "The end to end operating system for an insurance broker that runs the whole book of business.",
    points: [
      "B2C aggregator portal and B2B tender management",
      "Connects out to insurers to quote and bind",
      "Publishes governed APIs and digital channels",
    ],
  },
];

const benefits = [
  {
    tag: "For insurers, InsureOS",
    line: "More reach, full control",
    items: [
      "Reach every broker with no per broker projects",
      "Say yes to API requests instantly",
      "Govern and see every transaction",
      "Launch new products in days",
    ],
  },
  {
    tag: "For brokers, BrokerOS",
    line: "More markets, less friction",
    items: [
      "Access every connected insurer from one platform",
      "Quote in minutes, not days",
      "No rekeying or chasing email threads",
      "One system for the entire book",
    ],
  },
];

const journey = [
  { system: "InsureOS", title: "Insurer publishes a product", body: "In InsureOS, the product team configures and publishes a product, instantly live as a governed API." },
  { system: "BrokerOS", title: "Broker finds and offers it", body: "In BrokerOS, the broker selects the product and offers it to clients, with no waiting for a custom integration." },
  { system: "BrokerOS", title: "Customer details captured once", body: "Information entered in BrokerOS flows straight to the insurer. No rekeying, no spreadsheets in between." },
  { system: "InsureOS", title: "InsureOS underwrites and rates", body: "Rules, risk scoring and the rating engine run automatically and return a fully explained quote." },
  { system: "InsureOS", title: "Approvals handled in system", body: "Clear cases pass straight through; referrals route to an underwriter, and every decision is recorded." },
  { system: "InsureOS", title: "Bind and payment link issued", body: "The quote is bound and a payment link returned. Premium flows direct, as regulation now requires." },
  { system: "InsureOS", title: "Policy issued and reproducible", body: "The policy is issued and every step is pinned to the exact terms in force, auditable years later." },
];

const insuranceClients = clients.filter((c) => c.slug === "eml" || c.slug === "takaful");

function Dot() {
  return <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-o-500" />;
}

const faqs: Faq[] = [
  {
    question: "What is the Datanox insurance and broker platform?",
    answer:
      "It is two connected products. InsureOS is what an insurer uses to design products and manage its broker channel. BrokerOS is what a broker uses to run its book. Each works fully on its own, and together they let both sides trade directly, system to system, instead of by email.",
  },
  {
    question: "Does it replace our policy administration or agency system?",
    answer:
      "No. Both sides keep the core systems they already rely on. InsureOS and BrokerOS sit on top of them and fill the one gap those systems were never built for: the connection between insurer and broker.",
  },
  {
    question: "What does AI assisted mean here specifically?",
    answer:
      "It means the rating, risk scoring and rules run automatically when a quote is requested, so you get a quote with the reasoning behind it, not just a number. Referrals still go to a human underwriter. If you want to know exactly which models run where, ask us on the call and we will walk you through it properly instead of being vague here.",
  },
  {
    question: "How does the platform connect brokers and insurers?",
    answer:
      "An insurer publishes a product in InsureOS and it goes live as a governed API. A broker using BrokerOS picks that product and quotes against it directly. Nobody has to build a custom integration for every pairing, which is why three hundred broker requests can finally be answered instead of sitting in a queue.",
  },
  {
    question: "Which market is this built for?",
    answer:
      "It was designed for the United Arab Emirates, where the Central Bank has tightened market rules and direct premium collection is pushing insurers and brokers to connect system to system. That is where our reference deployments are. The architecture itself is not tied to one country, and we sell and support both products in any market with a Microsoft tenant.",
  },
  {
    question: "Does it handle commission tracking and renewal alerts?",
    answer:
      "Renewals and the full quote to bind cycle both run in the platform. Commission depends on how your book is set up, so we would rather walk through your arrangement with you than promise blanket support here.",
  },
];

export default function InsurancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: graph(
            service({
              name: "Insurance and broker management system",
              path: PATH,
              description:
                "InsureOS and BrokerOS connect insurers and brokers system to system for product publication, quoting, binding and renewal, without replacing either side's core platform.",
              serviceType: "Insurance broker management system",
              areaServed: ["United Arab Emirates"],
            }),
            softwareApplication({
              name: "InsureOS",
              path: href("insureos"),
              description:
                "The operating layer for an insurer that designs products and governs how the broker channel reaches them, publishing governed APIs and running rating, quoting and approvals.",
              features: [
                "Product studio",
                "Broker management",
                "Rating and quoting engine",
                "Rules and approvals",
                "Governed API publication",
              ],
            }),
            softwareApplication({
              name: "BrokerOS",
              path: href("brokeros"),
              description:
                "The end to end operating system for an insurance broker running the whole book of business, connecting out to insurers to quote and bind.",
              features: [
                "Business to consumer aggregator portal",
                "Business to business tender management",
                "Quote and bind against connected insurers",
                "Whole of book management",
              ],
            }),
            faqPage(PATH, faqs),
            breadcrumbs([
              { name: "Home", path: "/" },
              { name: "Insurance", path: PATH },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow="Insurance. An insurance ecosystem"
        trail={[
          { name: "Home", path: "/" },
          { name: "Insurance", path: PATH },
        ]}
        title={
          <>
            <span><span>Two independent</span></span>
            <span><span>platforms. One</span></span>
            <span><span>connected market.</span></span>
          </>
        }
        lead="A broker and insurance management system that connects brokers and insurers in one place. Replace manual workflows with a fully digital, connected insurance ecosystem."
        primaryCta={{ label: "Request a demo", key: "contact" }}
        secondaryCta={{ label: "See InsureOS", key: "insureos" }}
        meta={{ label: "Built on", items: ["Dynamics 365", "Power Platform", "Dataverse"] }}
        figure={<FigInsuranceHero />}
      />

      {/* White papers */}
      <Band tone="canvas">
        <Container wide>
          <div className="pb-14">
            <Reveal>
              <p className="font-mono text-[0.8125rem] tracking-[0.02em] text-o-700">Download white papers</p>
            </Reveal>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {papers.map((paper, index) => (
                <Reveal as="li" key={paper.url} delay={index * 80}>
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-interactive-card=""
                    className="group flex items-center justify-between gap-5 rounded-lg bg-surface p-6 shadow-[var(--shadow-soft)] ring-1 ring-rule transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] hover:ring-o-200"
                  >
                    <span>
                      <span className="block text-[0.8125rem] text-muted">{paper.side}, PDF</span>
                      <span className="mt-1 block font-display text-[1.125rem] font-semibold text-ink">{paper.name}</span>
                    </span>
                    <span className="flex items-center gap-2 text-[0.875rem] font-medium text-o-700">
                      Download
                      <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 2v9M4 7.5 8 11l4-3.5M2.5 14h11" />
                      </svg>
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </Band>

      {/* The market as it stands */}
      <Band tone="warm">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="The market as it stands"
                title="A market built in silos"
                lead="Brokers and insurers run on their own disconnected platforms, and 90% of the communication happens today on email, spreadsheets and calls."
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-5 max-w-[42rem] text-[1.0625rem] leading-relaxed">
                The insurance market faces huge gaps today as the Central Bank tightens its regulation on how the market will operate.
              </p>
            </Reveal>
          </div>
        </Container>
      </Band>

      {/* Two halves */}
      <Band tone="canvas">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="Two halves of one solution"
                align="center"
                title="One platform for each side of the trade"
                lead="BrokerOS and InsureOS solve the same problem from opposite ends. Each is a complete operating system in its own right, and they are designed to connect."
                className="mx-auto max-w-[46rem]"
              />
            </Reveal>
            <Reveal delay={140} className="mx-auto mt-12 max-w-[72rem]">
              <figure>
                <Image
                  src={ECOSYSTEM_IMAGE}
                  alt="Insurance ecosystem diagram comparing brokers connected to an insurer through BrokerOS, third-party integrations and InsureOS with the traditional use of email, calls and spreadsheets."
                  width={1152}
                  height={706}
                  className="h-auto w-full"
                />
                <figcaption className="mt-3 text-center text-sm text-muted">
                  <a href={ECOSYSTEM_IMAGE} className="text-o-700 underline underline-offset-4 hover:text-o-800">
                    View the ecosystem diagram at full size
                  </a>
                </figcaption>
              </figure>
            </Reveal>
            <ul className="mt-8 grid gap-6 lg:grid-cols-2">
              {sides.map((side, index) => (
                <Reveal as="li" key={side.key} delay={index * 110}>
                  <Card className="flex h-full flex-col">
                    <span className="inline-flex w-fit items-center rounded-pill bg-o-50 px-3 py-1.5 text-[0.8125rem] font-medium tracking-[0.02em] text-o-700">
                      {side.tag}
                    </span>
                    <h3 className="mt-5 text-d3">{side.name}</h3>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed">{side.body}</p>
                    <ul className="mt-6 flex flex-col gap-2.5 border-t border-rule pt-6">
                      {side.points.map((point) => (
                        <li key={point} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                          <Dot />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={href(side.key) as Route}
                      className="group mt-auto flex items-center gap-2 pt-7 font-medium text-o-700 transition-colors hover:text-o-800"
                    >
                      Open {side.name}
                      <ArrowRight />
                    </Link>
                  </Card>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={120} className="mt-8">
              <div className="rounded-xl border-l-4 border-o-500 bg-o-50 p-6 sm:p-8">
                <p className="font-display text-[1.25rem] leading-snug text-ink">
                  Neither replaces the core systems beneath them.
                </p>
                <p className="mt-3 max-w-[52rem] text-[1rem] leading-relaxed">
                  Insurers and brokers still work on their core systems as usual. InsureOS and BrokerOS fill the gap those systems were never built to cover: the connection between the two.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Band>

      {/* The disconnect */}
      <Band tone="warm">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="The disconnect"
                title="Everyone has a system. Nothing is connected."
                lead="Brokers have invested in their platforms. Insurers have invested in theirs. But the two sides were never wired together, so the business between them is still carried by hand."
              />
            </Reveal>
            <Reveal delay={140} className="mt-12">
              <div className="rounded-xl bg-surface p-6 shadow-[var(--shadow-soft)] ring-1 ring-rule sm:p-10">
                <FigDisconnect />
              </div>
            </Reveal>
            <ul className="mt-8 grid gap-5 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <Reveal as="li" key={stat.figure} delay={index * 90}>
                  <Card className="h-full">
                    <p className="bg-gradient-to-br from-o-500 to-o-700 bg-clip-text font-display text-[2.5rem] leading-none text-transparent">
                      {stat.figure}
                    </p>
                    <p className="mt-4 font-display text-[1.0625rem] leading-snug">{stat.label}</p>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{stat.detail}</p>
                  </Card>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={120} className="mt-10">
              <p className="font-mono text-[0.8125rem] tracking-[0.02em] text-o-700">The platform</p>
              <p className="mt-3 max-w-[48rem] font-display text-[1.25rem] leading-snug text-ink">
                Every manual handoff is slower, more error prone and harder to audit, and every broker request an insurer cannot answer is business that goes somewhere else.
              </p>
            </Reveal>
          </div>
        </Container>
      </Band>

      {/* Benefits */}
      <Band tone="canvas">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead eyebrow="A win on both sides" title="Value for everyone in the trade" />
            </Reveal>
            <ul className="mt-12 grid gap-6 lg:grid-cols-2">
              {benefits.map((b, index) => (
                <Reveal as="li" key={b.tag} delay={index * 100}>
                  <Card className="h-full">
                    <p className="text-[0.8125rem] font-medium text-o-700">{b.tag}</p>
                    <h3 className="mt-3 text-d3">{b.line}</h3>
                    <ul className="mt-6 flex flex-col gap-2.5 border-t border-rule pt-6">
                      {b.items.map((item) => (
                        <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                          <Dot />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              ))}
            </ul>
            <Reveal from="scale" className="mt-10">
              <InsightPanel
                eyebrow="The outcome"
                title="Faster, cleaner and fully traceable"
                icon="handshake"
                side={
                  <div className="grid gap-3 rounded-lg border border-o-100 bg-gradient-to-br from-white to-o-50 p-5 shadow-[var(--shadow-soft)]">
                    {["Insurer", "Broker", "Audit trail"].map((item) => (
                      <span key={item} className="rounded-md bg-surface px-4 py-3 font-display text-[1rem] font-semibold text-ink ring-1 ring-o-100">
                        {item}
                      </span>
                    ))}
                  </div>
                }
              >
                <p>
                  The market gets faster, cleaner and fully traceable, without anyone replacing the core systems they already depend on.
                </p>
              </InsightPanel>
            </Reveal>
          </div>
        </Container>
      </Band>

      {/* The quote journey */}
      <Band tone="warmer">
        <Container wide>
          <div className="grid gap-10 py-band lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <SectionHead
                eyebrow="The journey of a quote"
                title="Start to finish, without an inbox"
                lead="Seven steps, from an insurer publishing a product to a policy that can still be reproduced years later."
              />
            </Reveal>
            <ol className="relative flex flex-col gap-3">
              {journey.map((step, index) => (
                <Reveal as="li" key={step.title} delay={Math.min(index, 6) * 60}>
                  <div className="flex gap-5 rounded-lg bg-surface p-5 shadow-[var(--shadow-soft)] ring-1 ring-rule sm:p-6">
                    <span className="font-display text-[1.5rem] leading-none text-o-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-mono text-[0.75rem] tracking-[0.02em] text-muted">{step.system}</p>
                      <h3 className="mt-1 font-display text-[1.0625rem] font-semibold text-ink">{step.title}</h3>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Band>

      {/* Customers */}
      <Band tone="canvas">
        <Container wide>
          <div className="grid gap-10 py-band lg:grid-cols-[1fr_1fr] lg:items-center">
            <Reveal>
              <SectionHead
                eyebrow="Partners and clients"
                title="Trusted by insurance customers"
                lead="Insurance organisations Datanox has delivered for."
              />
            </Reveal>
            <ClientGrid items={insuranceClients} maxColumns={2} />
          </div>
        </Container>
      </Band>

      <FaqSection eyebrow="Answers" title="What both sides of the market ask" items={faqs} tone="warm" />

      <RelatedPages
        title="Each half in full"
        items={[
          { key: "insureos", blurb: "Product studio, rating, approvals and governed API publication for insurers." },
          { key: "brokeros", blurb: "Aggregator portal, tender management and whole of book operations for brokers." },
          { key: "financialServices", blurb: "Banking, lending and the wider financial services work Datanox delivers." },
        ]}
      />

      <ClosingCta
        title="Let's build something great."
        lead="Ready to modernise your stack? Schedule a personalised walkthrough with our product team."
        primary={{ label: "Book a walkthrough", key: "contact" }}
        secondary={{ label: "See BrokerOS", key: "brokeros" }}
      />
    </>
  );
}
