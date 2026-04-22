export const patientProfile = {
  name: "Maya Chen",
  procedure: "ACL reconstruction",
  day: "Day 11 of recovery",
  confidence: 92,
  summary:
    "Recovery is on track. Swelling is down, pain is controlled, and the next risk window is medication adherence over the next 36 hours.",
};

export const navigationItems = [
  {
    path: "/",
    label: "Copilot",
    shortLabel: "Home",
    description: "AI workspace",
  },
  {
    path: "/agent",
    label: "Inbox",
    shortLabel: "Inbox",
    description: "Care team chat",
  },
  {
    path: "/aftercare",
    label: "Plan",
    shortLabel: "Plan",
    description: "Recovery brief",
  },
  {
    path: "/medications",
    label: "Medications",
    shortLabel: "Meds",
    description: "Dose intelligence",
  },
  {
    path: "/images",
    label: "Vision",
    shortLabel: "Vision",
    description: "Photo review",
  },
];

export const suggestedPrompts = [
  "Summarize today's risks before my evening dose",
  "What should Maya ask in tomorrow's follow-up?",
  "Generate a caregiver handoff for tonight",
];

export const conversation = [
  {
    speaker: "assistant",
    time: "10:12 AM",
    title: "Morning synthesis",
    text:
      "I reviewed Maya's medication log, mobility notes, and wound photos. The plan is stable overall. The main gap is the 9:00 PM antibiotic dose, which has been late twice this week.",
  },
  {
    speaker: "user",
    time: "10:15 AM",
    title: "Coordinator",
    text:
      "Draft a short message for the caregiver that explains what matters most tonight.",
  },
  {
    speaker: "assistant",
    time: "10:16 AM",
    title: "Prepared response",
    text:
      "Tonight, prioritize the antibiotic at 9:00 PM, ice for 15 minutes after exercises, and flag any fever above 101 F or drainage that looks yellow or cloudy.",
  },
];

export const topSignals = [
  {
    label: "Healing",
    value: "85%",
    note: "Vision model sees steady closure and lower redness.",
  },
  {
    label: "Pain",
    value: "3/10",
    note: "Within expected range and not blocking mobility work.",
  },
  {
    label: "Adherence",
    value: "78%",
    note: "Evening dose timing is the only material drop.",
  },
];

export const actionQueue = [
  {
    title: "Prepare caregiver handoff",
    owner: "Copilot",
    eta: "Ready in 18 sec",
    status: "Running",
  },
  {
    title: "Review new wound photo",
    owner: "Vision model",
    eta: "Awaiting upload",
    status: "Blocked",
  },
  {
    title: "Follow-up visit brief",
    owner: "Care team",
    eta: "Tomorrow 1:30 PM",
    status: "Scheduled",
  },
];

export const evidenceFeed = [
  {
    label: "Medication log",
    detail: "2 of 3 antibiotics taken on time today.",
  },
  {
    label: "Mobility session",
    detail: "Range-of-motion target hit with mild stiffness afterward.",
  },
  {
    label: "Wound photo trend",
    detail: "No new discharge detected across the last 3 uploads.",
  },
];

export const recoveryPlan = [
  {
    phase: "Today",
    title: "Protect the routine",
    body:
      "Keep doses on schedule, reduce swelling after mobility work, and avoid extended standing after 7 PM.",
  },
  {
    phase: "Next 48 hours",
    title: "Lock in consistency",
    body:
      "Maya can increase walking intervals modestly if pain stays at or below 4 out of 10 and swelling continues to ease overnight.",
  },
  {
    phase: "Visit prep",
    title: "Surface the right questions",
    body:
      "Bring wound photos, note any missed doses, and ask whether the brace schedule can be relaxed next week.",
  },
];

export const medications = [
  {
    name: "Amoxicillin",
    dosage: "500 mg",
    purpose: "Infection prevention",
    nextDose: "9:00 PM",
    adherence: 67,
    note: "Take with food. Two recent delays after 9 PM.",
  },
  {
    name: "Ibuprofen",
    dosage: "400 mg",
    purpose: "Pain and inflammation",
    nextDose: "As needed",
    adherence: 100,
    note: "Works well after physical therapy blocks.",
  },
  {
    name: "Aspirin",
    dosage: "81 mg",
    purpose: "Clot prevention",
    nextDose: "10:00 AM tomorrow",
    adherence: 100,
    note: "No missed doses in the last 7 days.",
  },
];

export const alerts = [
  {
    severity: "Watch",
    title: "Evening antibiotic consistency",
    body:
      "Risk stays low if the dose is taken within a one-hour window. The trend only matters if it slips again tonight.",
  },
  {
    severity: "Stable",
    title: "Pain trajectory",
    body:
      "Pain remains below the escalation threshold and matches the mobility workload.",
  },
  {
    severity: "Escalate if seen",
    title: "Fever or cloudy drainage",
    body:
      "Either signal should trigger an immediate call instead of waiting for the follow-up appointment.",
  },
];

export const photoTimeline = [
  {
    date: "April 7",
    tag: "Most recent",
    summary: "Edges look flatter and bruising is fading.",
  },
  {
    date: "April 4",
    tag: "Comparison",
    summary: "Swelling lower than prior image with no new redness bands.",
  },
  {
    date: "March 30",
    tag: "Baseline",
    summary: "Expected early bruising and post-op swelling.",
  },
];
