import type { Metadata } from "next";

import { FigBudgetCycle } from "@/components/figures/budget-cycle";
import { FigMaturityIndex } from "@/components/figures/maturity-index";
import { Reveal } from "@/components/ui/reveal";
import {
  ArrowRight,
  Band,
  Container,
  SectionHead,
  TextLink,
} from "@/components/ui/primitives";
import { IconChip } from "@/components/ui/icons";
import {
  ClosingCta,
  FaqSection,
  PageHero,
  ProductInsightPanel,
  ProofStrip,
  RelatedPages,
  UseCases,
  type Faq,
} from "@/components/page/blocks";
import { Capabilities } from "@/components/page/capabilities";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import {
  breadcrumbs,
  faqPage,
  graph,
  softwareApplication,
} from "@/lib/schema";

const PATH = "/governance-performance/";

export const metadata: Metadata = pageMetadata({
  title: "Budgeting and Governance Software on Power BI",
  description:
    "Budgeting, project delivery and KPI tracking in one governed system. It sits on top of your ERP and shows whether your spending actually achieved anything.",
  path: PATH,
});

/**
 * Governance and Performance.
 *
 * Rewritten August 2026 to stand entirely on its own. The previous version
 * pointed at Intelli Form from the hero and closed by linking to both other
 * products, which made it read as one third of a suite rather than as a
 * platform a finance lead would buy.
 *
 * The argument now runs the way the company's own white paper runs it: the
 * gap is between the approved decision and the measured result, an ERP does
 * not cover that gap, and this is the layer that does.
 */

/** The chain. Any link can be bought alone. The line through them cannot. */
const CHAIN = [
  {
    stage: "01",
    name: "Budgeting",
    body: "Turns budget requests into approved allocations, tied to your strategic priorities.",
    delivers: [
      "Allocated budgets",
      "General ledger coded lines",
      "Capital and operational split",
      "Complete approval history",
    ],
    icon: "budget" as const,
  },
  {
    stage: "02",
    name: "Project planning and execution",
    body: "Turns approved budgets into work that is scheduled, staffed and tracked.",
    delivers: [
      "Project plans",
      "Milestones and schedules",
      "Phased cashflow",
      "Procurement plans",
      "Actuals against plan",
    ],
    icon: "plan" as const,
  },
  {
    stage: "03",
    name: "KPI and performance management",
    body: "Connects finished work to the results it was supposed to deliver.",
    delivers: [
      "KPI results with evidence",
      "Targets against actuals",
      "Status rating",
      "Live dashboards and reports",
    ],
    icon: "gauge" as const,
  },
];

const capabilities = [
  {
    name: "Multi entity governance",
    body: "Report on the whole group and every entity inside it from one model. Permissions decide who sees what, not whichever file someone happened to email. Built for organisations coordinating dozens of bodies, not just one.",
    detail: "Group and entity",
    icon: "layers" as const,
  },
  {
    name: "Routed, digitised approval",
    body: "Submission, review and approval all happen inside the system, with role based workflows across entities, reviewers and regulators. No more chasing signatures by email, and every decision is timestamped where it was made.",
    detail: "Controls without delay",
    icon: "check" as const,
  },
  {
    name: "Maturity assessment",
    body: "Score your organisation on every dimension that matters, against a clear scale. The evidence stays attached to the score, and you can see progress from one cycle to the next instead of a single snapshot.",
    detail: "Scored, evidenced, tracked",
    icon: "target" as const,
  },
  {
    name: "Annual operating plans",
    body: "Keep the plan, the budget behind it and the measures that prove it in one place. Your operating plan stops going stale the week after it is signed.",
    detail: "Plan and proof together",
    icon: "plan" as const,
  },
  {
    name: "Live executive reporting",
    body: "Power BI reports read straight from the tables where the budget is entered. No exports, no scheduled copies, no separate reporting database. Change a figure at the source and leadership sees that same figure.",
    detail: "No export step",
    icon: "chart" as const,
  },
  {
    name: "Tamper resistant audit trail",
    body: "Every dollar, task and result has a clear line back to the decision that started it. Internal controls and external regulators read the same record, so an audit that used to take weeks now takes hours.",
    detail: "Weeks to hours",
    icon: "record" as const,
  },
];

/** Straight from the white paper, and the sharpest qualifying tool there is. */
const QUESTIONS = [
  {
    q: "Does it connect everything?",
    a: "Can you see budgets, plans, delivery and KPIs together, with a clear line connecting them?",
  },
  {
    q: "Does it make approvals easier?",
    a: "Can it enforce controls without slowing things down? Governance that gets in the way simply gets bypassed.",
  },
  {
    q: "Does it improve performance over time?",
    a: "Does it help you improve steadily and measurably, or does it just produce an annual report?",
  },
  {
    q: "Does it help leaders decide faster?",
    a: "Does it give you insight that changes a decision, or a dashboard that only tells you what already happened?",
  },
];

const useCases = [
  {
    who: "Government portals",
    problem:
      "Every department sends its budget in a different spreadsheet layout, and someone has to rebuild it all by hand every cycle.",
    outcome:
      "Departments submit into one shared model, so consolidation happens as they submit, not afterwards.",
    icon: "portal" as const,
  },
  {
    who: "Not for profit",
    problem:
      "Restricted funds, grant reporting and the operating budget all live in different places, so acquitting a grant means rebuilding the numbers by hand.",
    outcome:
      "Funds, grants and the operating budget sit in one model, and the acquittal report pulls straight from it.",
    icon: "handshake" as const,
  },
  {
    who: "Capital programmes",
    problem:
      "Infrastructure programmes run for years and often outlast the leaders who approved them. By the time results arrive, the original reasoning has been lost.",
    outcome:
      "The approval, the plan and the measures stay attached to the programme, and remain intact even when the sponsor changes.",
    icon: "clock" as const,
  },
];

const faqs: Faq[] = [
  {
    question: "We already have an ERP. Why would we need this as well?",
    answer:
      "Your ERP is excellent at recording transactions like invoices, ledgers and payments. It is not built to link those transactions to the decisions and outcomes behind them. This platform sits on top of your ERP. The ERP handles the transaction, and this handles the decision. Nothing in your core finance system gets replaced.",
  },
  {
    question: "What does it actually connect?",
    answer:
      "Budgeting, project planning and delivery, and KPI management. You could buy any one of these from many vendors. What you cannot buy separately is the link between them, and that link is what lets you see whether a piece of spending worked in seconds, not weeks.",
  },
  {
    question: "How does the AI work, and who approves what?",
    answer:
      "It advises, and it never decides. It drafts budget ranges and targets from past data, cross checks entries and reconciles figures, flags anomalies and spending that drifts from its goal, and answers plain language questions using live, governed data. It never approves, rejects or publishes anything on its own. Every output is labelled as machine generated, must be approved by a person before it takes effect, and is kept in the audit trail.",
  },
  {
    question: "What does the maturity index measure?",
    answer:
      "You choose the dimensions and define what each level means for your organisation. Every dimension is scored on that scale, with the evidence attached and the target level shown alongside it. What you get is a clear score with a documented gap, not an opinion on a slide.",
  },
  {
    question: "Can it replace spreadsheet based budgeting?",
    answer:
      "That is the most common reason organisations adopt it. Spreadsheets fall short exactly where it hurts most: routed approvals, version history, permissions by entity, and reports that always match their source. You still enter data in a familiar grid, so the daily habit stays the same while everything underneath gets stronger.",
  },
  {
    question: "Which industries is it built for?",
    answer:
      "It was first proven in public administration, but the same gap shows up anywhere spending, delivery and performance are closely watched. Banking and financial services, healthcare, insurance, energy and utilities, and higher education all need a documented line from budget to outcome.",
  },
];

export default function GovernancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: graph(
            softwareApplication({
              name: "Governance and Performance",
              path: PATH,
              description:
                "Budgeting, project planning and execution, and KPI management in one governed system built on Microsoft Power Platform and Power BI. It sits above an ERP and governs the decision rather than the transaction.",
              features: [
                "Enterprise budgeting with routed approval",
                "Project planning and execution",
                "KPI and performance management",
                "Multi entity governance",
                "Maturity assessment",
                "Tamper resistant audit trail",
              ],
            }),
            faqPage(PATH, faqs),
            breadcrumbs([
              { name: "Home", path: "/" },
              { name: "Governance and Performance", path: PATH },
            ]),
          ),
        }}
      />

      <PageHero
        eyebrow="Governance and Performance"
        titleClassName="!max-w-none !text-[clamp(1.875rem,9vw,2.5rem)] sm:!text-page-title lg:!text-[clamp(2.75rem,4.2vw,3.75rem)]"
        trail={[
          { name: "Home", path: "/" },
          { name: "Governance and Performance", path: PATH },
        ]}
        title={
          <>
            <span>
              <span>Close the gap</span>
            </span>
            <span>
              <span>between the budget</span>
            </span>
            <span>
              <span>and the result.</span>
            </span>
          </>
        }
        lead="You approved the strategy. You signed off the budget. Then, somewhere between money becoming work and work becoming results, the trail goes cold. This platform keeps budgeting, delivery and KPIs in one governed system, so the question leaders care about most can be answered from live data."
        primaryCta={{ label: "See it on your own budget cycle", key: "contact" }}
        secondaryCta={{ label: "Read the white paper", key: "resources" }}
        meta={{
          label: "Built on",
          items: ["Power BI", "Power Apps", "Dataverse", "Power Automate"],
        }}
        figure={
          <img
            src="/GPP.svg"
            width={452}
            height={458}
            alt="Governance and Performance product illustration"
            className="mx-auto block h-auto w-full max-w-[28rem] object-contain"
          />
        }
      />

      {/* ---------------------------------------------------------------
          The cost of the gap. Cited, because a number without a source is
          worth less than no number at all.
          --------------------------------------------------------------- */}
      <ProofStrip
        tone="peach"
        eyebrow="What the gap costs"
        title="Different numbers, same problem, and it always lands on the bottom line"
        stats={[
          {
            figure: "67 to 90%",
            label: "of well formulated strategies fail",
            detail: "from poor execution, per Harvard Business Review and Robert Kaplan",
          },
          {
            figure: "12.9m",
            label: "US dollars a year",
            detail: "the average annual cost of poor data quality, per Gartner",
          },
          {
            figure: "80%+",
            label: "of large technology programmes run late",
            detail: "an industry benchmark that has not moved in a decade",
          },
        ]}
      />

      {/* ---------------------------------------------------------------
          The chain. This is the product's actual structure.
          --------------------------------------------------------------- */}
      <Band tone="canvas" block="chain">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="What it holds"
                title="Money, work and results finally share one record"
                lead="Three stages, each one complete on its own. You can buy any of them from plenty of vendors. What you cannot buy anywhere else is the thread that connects all three."
              />
            </Reveal>

            <ol className="mt-14 grid gap-6 lg:grid-cols-3">
              {CHAIN.map((link, index) => (
                <Reveal as="li" key={link.stage} delay={index * 100}>
                  <div className="flex h-full flex-col rounded-xl bg-surface p-7 shadow-[var(--shadow-soft)] ring-1 ring-rule lg:p-8">
                    <div className="flex items-center justify-between">
                      <IconChip name={link.icon} />
                      <span className="font-mono text-[1.75rem] font-medium leading-none text-o-200">
                        {link.stage}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-[1.3125rem] font-semibold leading-snug text-ink">
                      {link.name}
                    </h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-body">
                      {link.body}
                    </p>
                    <ul className="mt-6 flex flex-col gap-2 border-t border-rule pt-5">
                      {link.delivers.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[0.875rem] text-ink-2"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-o-500"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Band>

      {/* ---------------------------------------------------------------
          The ERP argument. The single most important thing this page says.
          --------------------------------------------------------------- */}
      <Band tone="warmer" block="layer">
        <Container>
          <div className="py-band">
            <Reveal from="scale">
              <ProductInsightPanel
                eyebrow="Where it sits"
                title="It sits on top of your ERP, not beside it."
                icon="layers"
                side={
                  <div className="space-y-4">
                    <div className="rounded-lg bg-surface p-6 shadow-[var(--shadow-soft)] ring-1 ring-o-200">
                      <p className="font-mono text-[0.75rem] tracking-[0.02em] text-o-700">
                        This Platform
                      </p>
                      <p className="mt-3 font-display text-[1.25rem] font-semibold text-ink">
                        Governs the decision
                      </p>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">
                        Budget, plan, delivery and KPI. The layer most
                        organisations have nothing in at all.
                      </p>
                    </div>
                    <div className="relative rounded-lg border border-dashed border-rule-strong bg-white/52 p-6">
                      <span
                        aria-hidden="true"
                        className="absolute left-6 top-[-0.55rem] h-4 w-px bg-o-300"
                      />
                      <p className="font-mono text-[0.75rem] tracking-[0.02em] text-muted">
                        Your ERP
                      </p>
                      <p className="mt-3 font-display text-[1.25rem] font-semibold text-ink-2">
                        Governs the transaction
                      </p>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">
                        Invoices, ledgers, payments and records. Left untouched,
                        and still your system of record for all of it.
                      </p>
                    </div>
                  </div>
                }
              >
                <p>
                  ERP systems are great at recording transactions. They are
                  much weaker at connecting those transactions to strategic
                  outcomes. That missing layer is where accountability gets
                  lost, and it is exactly where this platform works. You do not
                  need to replace any core system to use it.
                </p>
              </ProductInsightPanel>
            </Reveal>
          </div>
        </Container>
      </Band>

      {/* ---------------------------------------------------------------
          The cycle, including the revision loop.
          --------------------------------------------------------------- */}
      <Band tone="canvas" block="cycle">
        <Container wide>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="How a budget moves"
                title="The budget cycle, including the part everyone forgets"
                lead="Most budgeting tools draw a straight line from plan to report. But the real time is lost in the loop back, when something is sent for revision and nobody can say who changed what."
              />
            </Reveal>
            <Reveal delay={140} className="mt-12">
              <div className="rounded-xl bg-surface p-6 shadow-[var(--shadow-soft)] ring-1 ring-rule sm:p-10">
                <FigBudgetCycle />
              </div>
            </Reveal>
          </div>
        </Container>
      </Band>

      <Capabilities
        eyebrow="Capabilities"
        title="Six things that normally live in six places"
        items={capabilities}
        variant="list"
        tone="warm"
      />

      {/* ---------------------------------------------------------------
          AI position. Procurement relevant, and absent from the old page.
          --------------------------------------------------------------- */}
      <Band tone="canvas" block="ai">
        <Container wide>
          <div className="py-band">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
              <Reveal>
                <SectionHead
                  eyebrow="Artificial intelligence"
                  title="It advises. It never decides."
                  lead="AI works across the whole platform under one strict rule. It can draft, check, flag and explain. It never approves, rejects or publishes anything by itself."
                />
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {["AI drafts and flags", "A person approves", "Logged in the audit trail"].map(
                    (step, index) => (
                      <span key={step} className="flex items-center gap-3">
                        <span className="rounded-pill bg-o-50 px-4 py-2 text-[0.8125rem] font-medium text-o-800">
                          {step}
                        </span>
                        {index < 2 ? <ArrowRight className="text-o-400" /> : null}
                      </span>
                    ),
                  )}
                </div>
              </Reveal>

              <Reveal delay={140}>
                <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {[
                    {
                      t: "Draft and assist",
                      b: "Suggests budget ranges and targets based on past data, and prepares a first round of analysis.",
                    },
                    {
                      t: "Check and validate",
                      b: "Cross checks entries against source data, reconciles figures and catches mismatches before anything is approved.",
                    },
                    {
                      t: "Flag risk",
                      b: "Watches for anomalies, duplicate entries and spending that drifts away from its stated goal.",
                    },
                    {
                      t: "Ask in plain language",
                      b: "Lets executives ask questions in everyday language and get answers from live, governed data.",
                    },
                  ].map((item) => (
                    <div key={item.t}>
                      <dt className="font-display text-[1.0625rem] font-semibold text-ink">
                        {item.t}
                      </dt>
                      <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-body">
                        {item.b}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-7 border-t border-rule pt-6 text-[0.875rem] leading-relaxed text-muted">
                  Human oversight is central to the European Union AI Act, the
                  AI principles of the Organisation for Economic Cooperation
                  and Development, and the UNESCO recommendation on AI ethics.
                  Everything here is built to meet all three.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Band>

      {/* Maturity index */}
      <Band tone="warmer" block="maturity">
        <Container wide>
          <div className="py-band">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
              <Reveal>
                <SectionHead
                  eyebrow="Maturity index"
                  title="A score with the evidence still attached"
                  lead="Most maturity assessments end up as a slide. This one is a living record. Each dimension is scored against a defined level, the evidence sits with the score, and the target the board agreed is shown on the same scale. The gap is right there to see, not just described."
                />
              </Reveal>
              <Reveal delay={140}>
                <div className="rounded-xl bg-surface p-6 shadow-[var(--shadow-soft)] ring-1 ring-rule sm:p-8">
                  <FigMaturityIndex />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Band>

      <UseCases
        eyebrow="Use cases"
        title="Where the line from budget to result matters most"
        items={useCases}
        tone="canvas"
      />

      {/* ---------------------------------------------------------------
          Four questions. A qualifying tool, which is more useful to a
          buyer than another list of features.
          --------------------------------------------------------------- */}
      <Band tone="warm" block="questions">
        <Container>
          <div className="py-band">
            <Reveal>
              <SectionHead
                eyebrow="Before you buy anything"
                title="Four questions to ask any vendor, including us"
                lead="If a platform cannot answer all four, it is just a reporting tool with a governance label stuck on it."
              />
            </Reveal>
            <ol className="mt-12 flex flex-col gap-4">
              {QUESTIONS.map((item, index) => (
                <Reveal as="li" key={item.q} delay={index * 70}>
                  <div className="flex gap-5 rounded-lg bg-surface p-6 shadow-[var(--shadow-soft)] ring-1 ring-rule lg:p-7">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-o-50 font-mono text-[0.75rem] font-medium text-o-700">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.125rem] font-semibold text-ink">
                        {item.q}
                      </h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-body">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={340} className="mt-8">
              <p className="text-[0.9375rem] text-muted">
                We cover all four questions in depth in our{" "}
                <TextLink href={href("resources")}>
                  governance white paper
                </TextLink>
                , which is free to read with no form to fill in.
              </p>
            </Reveal>
          </div>
        </Container>
      </Band>

      <FaqSection
        eyebrow="Answers"
        title="What finance and strategy leads ask first"
        items={faqs}
        tone="canvas"
      />

      <RelatedPages
        title="Adjacent to this"
        items={[
          {
            key: "government",
            blurb:
              "The sector this product was designed for, and where the audit case is strongest.",
          },
          {
            key: "services",
            blurb:
              "The delivery team that implements this, and the rest of your Microsoft setup.",
          },
          {
            key: "caseStudies",
            blurb:
              "Real results from our governance work, with names and dates.",
          },
        ]}
      />

      <ClosingCta
        title="Ask us the question your current reporting cannot answer."
        lead="Pick one programme, one budget line or one decision from last year. If we cannot show you how to trace that decision to its result in seconds, the platform is not for you, and we will tell you so."
        primary={{ label: "See it on your own budget cycle", key: "contact" }}
        secondary={{ label: "Read the white paper", key: "resources" }}
      />
    </>
  );
}
