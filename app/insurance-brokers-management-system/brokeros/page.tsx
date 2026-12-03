import type { Metadata } from "next";

import { FigQuoteJourney } from "@/components/figures/quote-journey";
import { MarkBrokerOs } from "@/components/figures/product-marks";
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

const PATH = "/insurance-brokers-management-system/brokeros/";

export const metadata: Metadata = pageMetadata({
  title: "BrokerOS, the Operating System for Insurance Brokers",
  description:
    "BrokerOS runs a broker’s whole book: aggregator portal, tender management and direct quoting with every connected insurer, with no inbox in between.",
  path: PATH,
});

const capabilities = [
  {
    name: "Aggregator portal",
    body: "A customer facing portal where clients compare and buy without picking up the phone. Prices come live from your connected insurers, not from an old rate sheet.",
    detail: "Business to consumer",
    icon: "portal" as const,
  },
  {
    name: "Tender management",
    body: "Run a corporate tender from brief to placement in one place. Every insurer response sits against the same submission instead of being scattered across email replies.",
    detail: "Business to business",
    icon: "tender" as const,
  },
  {
    name: "Quote and bind directly",
    body: "Connect to insurers and quote against their published products. What used to be an email and a wait is now a simple request and a quick answer.",
    detail: "Minutes, not days",
    icon: "link" as const,
  },
  {
    name: "Whole of book",
    body: "Clients, policies, renewals and claims activity all in one system. You can see the state of your book at a glance instead of piecing it together.",
    detail: "One system",
    icon: "book" as const,
  },
  {
    name: "No rekeying",
    body: "Client details entered once go to the insurer as structured data. Retyping was the biggest source of errors in placement, and now it is gone.",
    detail: "Entered once",
    icon: "send" as const,
  },
  {
    name: "Renewals in sight",
    body: "Renewal dates live in the same system as your book, so every renewal is planned work, not something someone has to remember.",
    detail: "Scheduled, not remembered",
    icon: "clock" as const,
  },
];

const faqs: Faq[] = [
  {
    question: "What is BrokerOS?",
    answer:
      "BrokerOS is a complete operating system for insurance brokers. It runs your whole book of business, gives you an aggregator portal for consumers and tender management for corporate clients, and connects you to insurers so quotes are sent and received in the system, not by email.",
  },
  {
    question: "Does BrokerOS replace our agency management system?",
    answer:
      "No. Your agency system stays where it is. BrokerOS sits on top of it and handles the connection to insurers, which is the one thing agency systems were never built to do.",
  },
  {
    question: "Do the insurers we work with have to adopt InsureOS first?",
    answer:
      "No. Insurers using InsureOS connect straight away, and any insurer with a governed API can be connected too. The market does not need to adopt anything in a set order.",
  },
  {
    question: "What changes about how long a quote takes?",
    answer:
      "Today, a quote usually means an email, a wait, a retyped submission and then a reply. With BrokerOS, client details are entered once and sent as structured data, the insurer's rating runs the moment they arrive, and the quote comes back with the reasoning attached. The waiting is what disappears.",
  },
  {
    question: "What about direct premium collection?",
    answer:
      "Regulation is moving premium collection away from brokers, which is one reason brokers and insurers now need to connect system to system. Once a quote is bound, a payment link is sent and premium flows directly. The broker is out of the collection path by design, not through a workaround.",
  },
];

export default function BrokerOsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: graph(
            softwareApplication({
              name: "BrokerOS",
              path: PATH,
              description:
                "An end to end operating system for an insurance broker, with a consumer aggregator portal, corporate tender management, and direct quoting and binding against connected insurers.",
              features: [
                "Business to consumer aggregator portal",
                "Business to business tender management",
                "Direct quote and bind against connected insurers",
                "Whole of book management",
                "Structured submission with no rekeying",
                "Renewal scheduling",
              ],
            }),
            faqPage(PATH, faqs),
            breadcrumbs([
              { name: "Home", path: "/" },
              { name: "Insurance", path: href("insurance") },
              { name: "BrokerOS", path: PATH },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow="BrokerOS, for brokers"
        titleClassName="!max-w-none"
        trail={[
          { name: "Home", path: "/" },
          { name: "Insurance", path: href("insurance") },
          { name: "BrokerOS", path: PATH },
        ]}
        title={
          <>
            <span>
              <span>Quote in minutes,</span>
            </span>
            <span>
              <span>not days.</span>
            </span>
          </>
        }
        lead="BrokerOS runs your whole book of business and connects you to every insurer you work with. Client details are entered once and sent as structured data, so the long wait that slows down every placement today simply goes away."
        secondaryCta={{ label: "See InsureOS", key: "insureos" }}
        meta={{
          label: "Built on",
          items: ["Dynamics 365", "Power Platform", "Dataverse"],
        }}
        figure={
          <div className="overflow-hidden rounded-xl ring-1 ring-o-100">
            <MarkBrokerOs />
          </div>
        }
      />

      <ProofStrip
        tone="peach"
        stats={[
          {
            figure: "90%",
            label: "of broker and insurer trade",
            detail: "still runs on email, phone calls and spreadsheets",
          },
          {
            figure: "One",
            label: "platform for the whole book",
            detail: "instead of a separate system for every line of business",
          },
          {
            figure: "Zero",
            label: "rekeying between client and insurer",
            detail: "enter it once and it arrives as clean, structured data",
          },
        ]}
      />

      <Capabilities
        eyebrow="Capabilities"
        title="What the broker side holds"
        items={capabilities}
        variant="feature"
        tone="warm"
      />

      <Band tone="canvas">
        <Container wide>
          <div className="grid gap-10 py-band lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <SectionHead
                eyebrow="The journey of a quote"
                title="Where BrokerOS sits in the cycle"
                lead="Two of the seven steps happen in BrokerOS. The two marked handoffs are the moments that used to mean an email and a long wait."
              />
            </Reveal>
            <div
              data-interactive-card=""
              data-rich-card=""
              className="rounded-xl bg-surface p-6 shadow-[var(--shadow-soft)] ring-1 ring-rule sm:p-9"
            >
              <FigQuoteJourney />
            </div>
          </div>
        </Container>
      </Band>

      <FaqSection
        eyebrow="Answers"
        title="What brokers ask before moving their book"
        items={faqs} tone="warm" />

      <RelatedPages
        title="The other side of the trade"
        items={[
          {
            key: "insureos",
            blurb: "The other half of the connection, run by the insurer.",
          },
          {
            key: "insurance",
            blurb:
              "The full picture of how the two sides connect, and why the gap exists.",
          },
          {
            key: "financialServices",
            blurb:
              "Where insurance sits alongside banking, lending and advisory work.",
          },
        ]}
      />

      <ClosingCta
        title="Bring the placement that currently takes four emails."
        lead="Pick one placement from last month and count how many emails it took. That number makes the case for us, and it is usually bigger than anyone in the office expects."
      />
    </>
  );
}
