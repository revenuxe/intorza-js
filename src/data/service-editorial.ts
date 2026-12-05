import type { ServiceKind } from "./service-landings";

export const serviceEditorial: Record<
  ServiceKind,
  {
    heading: string;
    audience: string;
    scopeTitle: string;
    result: string;
    deliverables: Array<[string, string]>;
    connections: Array<[ServiceKind, string]>;
  }
> = {
  rendering: {
    heading: "3D Interior Rendering Services",
    audience: "For interior designers, architects and project teams",
    scopeTitle: "Choose the rooms and views your presentation needs.",
    result:
      "Present the design with enough detail for a useful client review. We agree the rooms, camera angles, material direction and output requirements around your supplied plans.",
    deliverables: [
      [
        "A defined view list",
        "Agree which rooms, focal points and connected spaces each perspective needs to explain.",
      ],
      [
        "Materials and lighting in context",
        "Use your approved finish, furniture and lighting references to establish a consistent visual direction.",
      ],
      [
        "A coordinated review",
        "Review the draft views with one consolidated set of comments against the agreed design brief.",
      ],
      [
        "Presentation files",
        "Confirm image resolution, file format and the final view count before production. Additional views and design changes are scoped separately.",
      ],
    ],
    connections: [
      [
        "drawings",
        "Translate approved design decisions into plans, elevations and selected joinery details.",
      ],
      [
        "walkthrough",
        "Show how the rooms connect through a planned camera sequence or agreed 360 views.",
      ],
      ["boq", "Use the available drawings and specifications to prepare an itemized estimate."],
    ],
  },
  drawings: {
    heading: "2D Interior Working Drawing Services",
    audience: "Documentation support for interior professionals",
    scopeTitle: "Build the drawing set around your approved design.",
    result:
      "Give your team a shared reference for layout, joinery and selected interior details. The drawing list follows your approved design, verified measurements and requested documentation level.",
    deliverables: [
      [
        "An agreed drawing register",
        "Confirm the plans, elevations, sections and details needed for the project, with clear sheet responsibilities.",
      ],
      [
        "Dimensions and references",
        "Document supplied measurements, material notes and relevant design references within the agreed scope.",
      ],
      [
        "A controlled review set",
        "Bring team feedback together so agreed changes can be incorporated consistently across the affected sheets.",
      ],
      [
        "A defined file handover",
        "Agree the required file formats and revision stage. Responsible site and vendor teams verify conditions before execution.",
      ],
    ],
    connections: [
      [
        "rendering",
        "Review the visual relationship between finishes, furniture and joinery before documenting the design.",
      ],
      [
        "boq",
        "Connect the drawing set to room-wise quantities, specifications and supplied rates.",
      ],
      [
        "walkthrough",
        "Use the coordinated layout and design references to plan a spatial presentation.",
      ],
    ],
  },
  boq: {
    heading: "Interior BOQ & Cost Estimation Services",
    audience: "Quantity and estimation support for interior projects",
    scopeTitle: "Choose the estimate that fits your project stage.",
    result:
      "Make the basis of your estimate easy to inspect. We organize the available scope, quantities, units and pricing inputs so your team can review what is included before preparing a proposal.",
    deliverables: [
      [
        "A room or trade structure",
        "Group the work into a practical schedule for your project and identify the measurement basis.",
      ],
      [
        "Quantities with units",
        "Keep descriptions, units and quantities visible against the supplied drawings and specifications.",
      ],
      [
        "Traceable pricing inputs",
        "Apply agreed or supplied rates and identify assumptions, exclusions and missing information for review.",
      ],
      [
        "A reviewed estimate",
        "Confirm the agreed output format and pricing basis. Taxes, procurement and changes in site scope are included only where specified.",
      ],
    ],
    connections: [
      [
        "drawings",
        "Clarify layouts, elevations and joinery details where the estimate needs better source information.",
      ],
      ["rendering", "Explain the finish and furniture direction alongside the cost discussion."],
      [
        "website",
        "Present your services and selected work with a clear route for new project enquiries.",
      ],
    ],
  },
  walkthrough: {
    heading: "3D Walkthrough & 360 Visualization Services",
    audience: "Spatial presentations for designers and architects",
    scopeTitle: "Choose how clients will explore the space.",
    result:
      "Help clients follow the design from arrival to the final room. We define the route, viewpoints, source-file requirements and presentation format before production begins.",
    deliverables: [
      [
        "A scene and route plan",
        "Agree the spaces, transitions and focal points needed to communicate the design.",
      ],
      [
        "A source-file review",
        "Check available models, layouts and material references to identify what production needs.",
      ],
      [
        "Defined review stages",
        "Review the planned sequence and consolidate comments on the route and approved design direction.",
      ],
      [
        "An agreed presentation format",
        "Confirm animation duration, resolution or 360-view delivery as applicable. Hosting or interactive features require an explicit scope.",
      ],
    ],
    connections: [
      [
        "rendering",
        "Develop selected still views to communicate individual rooms and material decisions.",
      ],
      [
        "drawings",
        "Coordinate the presentation with the approved layout and available interior documentation.",
      ],
      ["website", "Discuss how approved visual content can support your project stories online."],
    ],
  },
  website: {
    heading: "Website Development for Interior Designers & Architects",
    audience: "Digital homes for design practices",
    scopeTitle: "A website built around your practice.",
    result: "Connect your identity, services and selected projects with a clear enquiry journey.",
    deliverables: [],
    connections: [
      [
        "rendering",
        "Discuss visual studies for projects whose design needs to be communicated before completion.",
      ],
      ["walkthrough", "Plan spatial presentations that explain connected rooms and design intent."],
      ["boq", "Get support with the quantities and pricing inputs behind your next proposal."],
    ],
  },
};
