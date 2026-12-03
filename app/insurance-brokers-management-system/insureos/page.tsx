import type { Metadata } from "next";

import { FigTwoHalves } from "@/components/figures/two-halves";
import { MarkInsureOs } from "@/components/figures/product-marks";
import { Reveal } from "@/components/ui/reveal";
import { Band, Container, SectionHead } from "@/components/ui/primitives";
import {
  ClosingCta,
  FaqSection,
  PageHero,
  ProofStrip,
  RelatedPages,
  type Faq,
} from "@/components/page/blocks";
import { Capabilities } from "@/components/page/capabilities";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage, graph, softwareApplication } from "@/lib/schema";

const PATH = "/insurance-brokers-management-system/insureos/";

export const metadata: Metadata = pageMetadata({
  title: "InsureOS, the Operating Layer for Insurers",
  description:
    "InsureOS helps insurers design products, publish them as governed APIs, and run rating and approvals across their entire broker channel.",
  path: PATH,
});

const capabilities = [
  {
    name: "Product studio",
    body: "Set up a product once, with its wordings, rules and rating attached, and then publish it. It becomes a live, governed product instead of a document emailed around.",
    detail: "Configure and publish",
    icon: "layers" as const,
  },
  {
    name: "Broker management",
    body: "See every broker connected to you, what they are allowed to sell and what they have actually placed. Onboarding a new broker is simply a matter of granting permission, not starting a project.",
    detail: "Channel in one view",
    icon: "people" as const,
  },
  {
    name: "Rating and quoting",
    body: "The rating engine runs on request and returns a quote along with the factors behind it. Brokers get the price and the reasoning at the same time.",
    detail: "Quote with reasoning",
    icon: "gauge" as const,
  },
  {
    name: "Rules and approvals",
    body: "Decide what goes straight through and what an underwriter needs to review. Simple cases no longer wait behind referrals, and every decision is recorded where it was made.",
    detail: "Straight through or referred",
    icon: "rules" as const,
  },
  {
    name: "Governed API publication",
    body: "Publish a product and you publish an API. Brokers connect to that one API instead of a custom integration built just for them, which is how three hundred requests become manageable.",
    detail: "One API, every broker",
    icon: "api" as const,
  },
  {
    name: "Full transaction visibility",
    body: "Every quote, referral, bind and payment is a record you can report on. Direct premium collection stops being a reconciliation headache.",
    detail: "Auditable by default",
    icon: "record" as const,
  },
];

const faqs: Faq[] = [
  {
    question: "What is InsureOS?",
    answer:
      "InsureOS is the operating layer insurers use to design products and control how brokers reach them. It includes the product studio, the rating and quoting engine, rules and approvals, and API publishing, so brokers can connect without a custom build every time.",
  },
  {
    question: "Does InsureOS replace our policy administration system?",
    answer:
      "No. Your policy administration system stays exactly as it is. InsureOS sits on top of it and handles what it was never built for: a governed connection to your broker channel.",
  },
  {
    question: "How does publishing a product as an API actually work?",
    answer:
      "When your product team publishes a product in the studio, it becomes a governed API endpoint with its rules and rating built in. Any connected broker can quote against it right away. There is no separate integration project for each broker, and those per broker projects are exactly why three hundred open requests are impossible to clear today.",
  },
  {
    question: "Can we control which brokers see which products?",
    answer:
      "Yes. Access is set per broker and per product. A product can go to your whole channel, a chosen group or a single broker, and every decision is recorded instead of depending on who happened to be told.",
  },
  {
    question: "Does it work with BrokerOS only, or with any broker?",
    answer:
      "Any broker. Brokers on BrokerOS connect straight away, and any broker that can use a governed API can connect too. InsureOS does not need BrokerOS to be adopted first.",
  },
];

export default function InsureOsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: graph(
            softwareApplication({
              name: "InsureOS",
              path: PATH,
              description:
                "The operating layer for an insurer that designs products, publishes them as governed APIs, and runs rating, quoting, rules and approvals across the whole broker channel.",
              features: [
                "Product studio",
                "Broker management and authorisation",
                "Rating and quoting engine",
                "Rules and approval routing",
                "Governed API publication",
                "Full transaction visibility",
              ],
            }),
            faqPage(PATH, faqs),
            breadcrumbs([
              { name: "Home", path: "/" },
              { name: "Insurance", path: href("insurance") },
              { name: "InsureOS", path: PATH },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow="InsureOS, for insurers"
        titleClassName="!max-w-none"
        trail={[
          { name: "Home", path: "/" },
          { name: "Insurance", path: href("insurance") },
          { name: "InsureOS", path: PATH },
        ]}
        title={
          <>
            <span>
              <span>Say yes to an API</span>
            </span>
            <span>
              <span>request instantly.</span>
            </span>
          </>
        }
        lead="InsureOS is the operating layer for insurers who design their own products and want control over how brokers reach them. When you publish a product, you publish an API, so reaching every broker is no longer a separate project for each one."
        secondaryCta={{ label: "See BrokerOS", key: "brokeros" }}
        meta={{
          label: "Built on",
          items: ["Dynamics 365", "Power Platform", "Dataverse"],
        }}
        figure={
          <div className="overflow-hidden rounded-xl ring-1 ring-o-100">
            <MarkInsureOs />
          </div>
        }
      />

      <ProofStrip
        tone="peach"
        stats={[
          {
            figure: "300+",
            label: "brokers asking insurers for API access",
            detail: "far too many to build one connection at a time",
          },
          {
            figure: "90%",
            label: "of broker and insurer trade",
            detail: "still runs on email, phone calls and spreadsheets",
          },
          {
            figure: "Days",
            label: "to launch a product across the whole channel",
            detail: "instead of a separate project for every broker",
          },
        ]}
      />

      <Capabilities
        eyebrow="Capabilities"
        title="What the insurer side holds"
        items={capabilities}
        variant="ledger"
        tone="warm"
      />

      <Band tone="canvas">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="Where it sits"
                title="Above your core system, not instead of it"
                lead="The policy administration system you rely on stays exactly as it is. InsureOS works in the layer above it, where your broker channel actually lives."
              />
            </Reveal>
            <Reveal delay={140} className="mt-12">
              <div
                data-interactive-card=""
                data-rich-card=""
                className="rounded-xl bg-surface p-6 shadow-[var(--shadow-soft)] ring-1 ring-rule sm:p-10"
              >
                <FigTwoHalves />
              </div>
            </Reveal>
          </div>
        </Container>
      </Band>

      <FaqSection
        eyebrow="Answers"
        title="What insurers ask before publishing a product"
        items={faqs} tone="warm" />

      <RelatedPages
        title="The broker side and the sector"
        items={[
          {
            key: "brokeros",
            blurb: "The other half of the connection, run by the broker.",
          },
          {
            key: "insurance",
            blurb:
              "The full picture of how the two sides connect, and the journey of a quote.",
          },
          {
            key: "financialServices",
            blurb:
              "The wider sector picture: banking onboarding, lending origination and advisory practices.",
          },
        ]}
      />

      <ClosingCta
        title="Bring the broker API request that has been open for months."
        lead="Name one product in your book and one broker asking for access to it. We will walk you through what publishing it as a governed API would involve, and what it would stop costing you."
      />
    </>
  );
}
