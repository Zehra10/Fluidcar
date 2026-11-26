import type { HomePageContent } from "../schema";

/**
 * English homepage content (Milestone 1, local source).
 *
 * DRAFT COPY: written from the FLUIDCAR brand brief and pending review by the
 * project team. Only verified facts are stated: project name, programme,
 * grant agreement number, lead beneficiary and project period. Anything not
 * yet approved is expressed as an explicit placeholder object.
 */
export const homeEn: HomePageContent = {
  meta: {
    title: "FLUIDCAR — Fast Liquid-neUral Intelligent Driver for CARs",
    description:
      "FLUIDCAR is an EIC Pre-Accelerator research project exploring liquid neural networks for intelligent driving, validated in shadow mode while the human driver remains in control.",
  },

  hero: {
    eyebrow: "EIC Pre-Accelerator · Aug 2026 – Jul 2028",
    title: "Liquid neural networks for intelligent driving.",
    lead: "FLUIDCAR researches compact, brain-inspired neural networks that run locally on the vehicle and learn to predict steering, throttle and braking from camera and vehicle data, validated in shadow mode while the human driver stays in full control.",
    primaryCta: { label: "See how it works", href: "#how-it-works" },
    secondaryCta: { label: "Understand shadow mode", href: "#shadow-mode" },
    visualNote: "Stylised vehicle visualisation. Not a FLUIDCAR test vehicle.",
  },

  about: {
    eyebrow: "The project",
    title: "Driving is continuous. The models should be too.",
    intro:
      "Real driving unfolds as a continuous stream of perception and action. FLUIDCAR investigates neural models built for exactly that: networks that reason over time, stay compact enough for in-vehicle hardware, and can be evaluated safely alongside a human driver.",
    points: [
      {
        title: "Continuous-time models",
        body: "Closed-form Continuous-time (CfC) networks, a family of liquid neural networks, model how signals evolve over time rather than treating each frame in isolation.",
      },
      {
        title: "Local, edge inference",
        body: "The research targets inference on the vehicle itself, so predictions do not depend on a connection to remote servers.",
      },
      {
        title: "Safe, observable validation",
        body: "In shadow mode the model only observes and predicts. Its outputs are compared with what the human driver actually does.",
      },
    ],
  },

  howItWorks: {
    eyebrow: "How it works",
    title: "From sensor stream to predicted driving signals.",
    intro:
      "A simplified view of the FLUIDCAR research pipeline. Architecture details will be published as the project progresses.",
    steps: [
      {
        id: "sense",
        label: "01 · Sense",
        title: "Camera and vehicle data",
        body: "Forward-facing camera images are combined with vehicle data recorded during normal driving.",
      },
      {
        id: "model",
        label: "02 · Model",
        title: "Liquid neural network (CfC)",
        body: "A Closed-form Continuous-time network processes the combined stream, keeping a compact internal state that evolves over time.",
      },
      {
        id: "edge",
        label: "03 · Run at the edge",
        title: "Local inference",
        body: "The model is designed to run on in-vehicle computing hardware, close to the sensors.",
      },
      {
        id: "predict",
        label: "04 · Predict",
        title: "Steering, throttle, braking",
        body: "The network outputs predictions of the driving signals a human driver would apply.",
      },
      {
        id: "compare",
        label: "05 · Compare",
        title: "Shadow-mode evaluation",
        body: "Predictions are compared with the driver’s actual inputs. They are not used to control the vehicle.",
      },
    ],
  },

  shadowMode: {
    eyebrow: "Shadow mode",
    title: "The model predicts. The human drives.",
    intro:
      "Shadow mode is how FLUIDCAR’s approach is demonstrated and validated: the model runs silently alongside a human driver, and its predicted actions are compared against the driver’s real inputs.",
    disclaimer:
      "Illustrative data only. These curves are synthetic and do not represent FLUIDCAR experimental results.",
    humanLabel: "Human driver · actual input",
    modelLabel: "Model · predicted action",
    controlLabel: "Vehicle control",
    controlValue: "Human driver",
    modelStatusLabel: "FLUIDCAR model",
    modelStatus: "Observing & predicting only. No control output.",
    channels: [
      { id: "steering", label: "Steering" },
      { id: "throttle", label: "Throttle" },
      { id: "brake", label: "Braking" },
    ],
    notes: [
      "The human driver remains in control of the vehicle at all times.",
      "Model predictions are recorded for comparison, not sent to the vehicle.",
      "Validation results will be published only once they are verified.",
    ],
  },

  technology: {
    eyebrow: "Technology",
    title: "Research building blocks.",
    intro: "The core technical themes FLUIDCAR investigates.",
    items: [
      {
        tag: "Model",
        title: "Liquid neural networks",
        body: "Brain-inspired networks with continuous-time dynamics, using the closed-form (CfC) formulation for efficient computation.",
      },
      {
        tag: "Compute",
        title: "Edge inference",
        body: "Running inference locally on the vehicle, near the sensors, as a research target for responsiveness and independence from connectivity.",
      },
      {
        tag: "Data",
        title: "Camera + vehicle data",
        body: "Learning from visual input together with signals recorded from the vehicle during human driving.",
      },
      {
        tag: "Validation",
        title: "Shadow-mode evaluation",
        body: "Comparing predicted steering, throttle and braking with real driver behaviour, without the model acting on the vehicle.",
      },
    ],
  },

  timeline: {
    eyebrow: "Timeline",
    title: "A 24-month research project.",
    intro: "Funded under the EIC Pre-Accelerator programme.",
    start: { date: "2026-08-01", title: "Project start" },
    end: { date: "2028-07-31", title: "Project end" },
    milestonesPlaceholder: {
      label: "Intermediate milestones",
      note: "To be published once confirmed by the project team.",
    },
  },

  audiences: {
    eyebrow: "Who it’s for",
    title: "Built for the people shaping intelligent driving.",
    items: [
      {
        title: "Automotive OEMs",
        body: "Follow a research approach to compact, in-vehicle driving intelligence.",
      },
      {
        title: "Tier-1 ADAS suppliers",
        body: "Explore continuous-time models as a building block for future driver-assistance research.",
      },
      {
        title: "Testing & validation",
        body: "Engage with shadow-mode methods for evaluating predictions against human driving.",
      },
      {
        title: "AI, vision & control researchers",
        body: "Discuss liquid neural networks, CfC models and edge inference for driving tasks.",
      },
      {
        title: "Investors",
        body: "Track an EIC Pre-Accelerator project on its path from research to application.",
      },
      {
        title: "Students",
        body: "Learn how brain-inspired neural networks are being applied to real vehicles.",
      },
    ],
  },

  news: {
    eyebrow: "News",
    title: "Updates from the project.",
    placeholder: {
      label: "No news published yet",
      note: "Project news will appear here once it is published through the CMS.",
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "Interested in FLUIDCAR?",
    body: "We welcome conversations with industry, research and investment partners.",
    placeholder: {
      label: "Contact channel",
      note: "Official contact details are pending approval by the project team.",
    },
  },

  footer: {
    projectName: "FLUIDCAR",
    projectExpansion: "Fast Liquid-neUral Intelligent Driver for CARs",
    facts: [
      { label: "Programme", value: "EIC Pre-Accelerator" },
      { label: "Grant Agreement", value: "101297156" },
      { label: "Project period", value: "1 Aug 2026 – 31 Jul 2028" },
      { label: "Lead beneficiary", value: "AdaGuzey" },
    ],
    euAcknowledgement: {
      emblem: {
        label: "EU emblem",
        note: "Official artwork pending from the project team.",
      },
      text: {
        label: "Funding acknowledgement",
        note: "Official EU funding statement and disclaimer pending confirmation.",
      },
    },
    legalLinks: [
      { label: "Imprint", note: "Pending" },
      { label: "Privacy policy", note: "Pending" },
      { label: "Cookie policy", note: "Pending" },
    ],
  },
};
