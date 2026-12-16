// Community cost-transparency data. This is the site's core differentiator —
// real, itemized cost math instead of a generic "beautiful community" pitch.
//
// CRITICAL: South Carolina master-planned communities can carry several
// different, legally distinct fee mechanisms at once — HOA, POA, regime
// fee, a Residential Improvement District, an Improvement District, a
// Municipal Improvement District, a special assessment, or a special
// purpose/tax district. These are NOT interchangeable. A Community
// Development District (CDD) is a *Florida-specific* legal structure (Fla.
// Stat. ch. 190) that South Carolina does not use, so it is deliberately
// NOT one of the FeeType options below — no Charleston-area community
// should ever be classified or described as a "CDD community." Every fee
// item below defaults to `feeType: "Unverified"` unless a specific
// classification has been directly confirmed (see the `note` field for
// provenance) — never inferred by pattern-matching against other
// communities.
//
// Status refers to the amount for a property. A source can establish
// the type of charge without confirming the amount due for a given home.

export interface NeighborhoodFaq {
  question: string;
  answer: string;
}

export type FeeType =
  | "HOA"
  | "POA"
  | "Regime Fee"
  | "Residential Improvement District"
  | "Improvement District"
  | "Municipal Improvement District"
  | "Special Assessment"
  | "Special Purpose District"
  | "Special Tax District"
  | "Unverified";

export type VerificationStatus = "verified" | "estimated" | "unverified";

export interface CommunityFeeItem {
  feeType: FeeType;
  entityName?: string; // the actual named district/association, if known, e.g. "Nexton Improvement District"
  label: string;
  subsection?: string; // for communities where different sections carry different fees
  annualLow?: number;
  annualHigh?: number;
  status: VerificationStatus;
  source?: string;
  sourceLabel?: string;
  lastVerified?: string;
  note?: string;
}

export interface GeoFacts {
  editorialArea: string; // navigation/SEO grouping (e.g. "Summerville Area") — not a jurisdiction claim
  mailingCity?: string; // USPS mailing city — a postal fact, not a legal one
  municipality?: string; // left unset until confirmed
  county?: string; // left unset until confirmed
  jurisdictionVerified: boolean; // false unless municipality/county above are actually confirmed
}

export interface Neighborhood {
  slug: string;
  name: string;
  summary: string;
  geoFacts: GeoFacts;
  feeItems: CommunityFeeItem[];
  faqs: NeighborhoodFaq[];
}

const associationDuesCheck: CommunityFeeItem = {
  feeType: "Unverified",
  label: "HOA or POA dues",
  status: "unverified",
  note: "Ask for the covenants and current dues schedule for this address. Check which associations you have to join.",
  source: "https://consumer.sc.gov/sites/consumer/files/Documents/HOA/HOA%20Before%20You%20Buy.pdf",
  sourceLabel: "South Carolina's HOA buyer checklist (PDF)",
};

const regimeFeeCheck: CommunityFeeItem = {
  feeType: "Unverified",
  label: "Regime fee, if any",
  status: "unverified",
  note: "Ask the property manager whether this home has a separate regime fee, what it covers and how often it's billed.",
};

const districtCheck: CommunityFeeItem = {
  feeType: "Unverified",
  label: "District assessment, if any",
  status: "unverified",
  note: "Look up the parcel's itemized property tax bill. Ask the local tax office whether any government improvement district assessment applies.",
};

export const neighborhoods: Neighborhood[] = [
  {
    slug: "nexton",
    name: "Nexton",
    summary:
      "Nexton has a Summerville mailing address in Berkeley County. Check the POA dues and any property-specific regime fee separately from the Nexton Improvement District assessment on the tax bill.",
    geoFacts: {
      editorialArea: "Summerville Area",
      mailingCity: "Summerville, SC",
      county: "Berkeley County",
      jurisdictionVerified: true,
    },
    feeItems: [
      {
        feeType: "POA",
        label: "Association dues",
        status: "unverified",
        note: "Ask the property owners association for the current dues schedule for your section of Nexton.",
        source: "https://www.nexton.com/media/lwhoivdx/poa-hoa-one_sheeter_03232026.pdf",
        sourceLabel: "Nexton POA dues and regime fees (PDF)",
      },
      {
        feeType: "Regime Fee",
        label: "Regime fee, if applicable",
        status: "unverified",
        note: "Some homes, including certain Midtown townhomes, have a separate fee for services such as exterior maintenance. Check the documents for the specific home.",
      },
      {
        feeType: "Improvement District",
        entityName: "Nexton Improvement District",
        label: "District assessment",
        status: "unverified",
        note: "Berkeley County collects these assessments with property taxes on parcels in the district. Look for the line items on the home's tax bill.",
        source: "https://berkeleycountysc.gov/nid/",
        sourceLabel: "Berkeley County district records",
      },
    ],
    faqs: [
      {
        question: "Does every home in Nexton have a regime fee?",
        answer:
          "No. Regime fees are property-specific. Ask for a written breakdown of the POA dues and any separate regime fee for the home you're considering.",
      },
      {
        question: "Should I add the Nexton Improvement District assessment to my tax estimate?",
        answer:
          "Check what the estimate includes. Berkeley County bills the assessment with property taxes. If you're using the full bill and the assessment is already in that total, don't add it again. Budget separately for POA dues and any regime fee.",
      },
    ],
  },
  {
    slug: "cane-bay-plantation",
    name: "Cane Bay Plantation",
    summary:
      "Cane Bay Plantation is a master-planned community northwest of Nexton, built around lakes and trails. Check HOA or POA dues by section and any regime fee by home. Review the parcel's tax bill separately for any district assessment.",
    geoFacts: {
      editorialArea: "Summerville Area",
      mailingCity: "Summerville, SC",
      jurisdictionVerified: false,
    },
    feeItems: [associationDuesCheck, regimeFeeCheck, districtCheck],
    faqs: [
      {
        question: "Can I use the fees from another Cane Bay listing for my budget?",
        answer:
          "Use the documents for the home you're considering. Ask the manager to confirm any master and neighborhood association dues and whether a separate regime fee applies. Then check the parcel's tax bill and ask the tax office about any improvement district assessment.",
      },
    ],
  },
  {
    slug: "carnes-crossroads",
    name: "Carnes Crossroads",
    summary:
      "Goose Creek publishes the Carnes Crossroads Improvement District assessment roll. Look up the parcel to see whether an assessment applies. Confirm association dues and any regime fee separately.",
    geoFacts: {
      editorialArea: "Summerville Area",
      mailingCity: "Summerville, SC",
      jurisdictionVerified: false,
    },
    feeItems: [
      associationDuesCheck,
      regimeFeeCheck,
      {
        feeType: "Municipal Improvement District",
        entityName: "Carnes Crossroads Improvement District",
        label: "District assessment",
        status: "unverified",
        note: "Match the parcel ID to the City of Goose Creek's assessment roll for the current year. Check the annual payment against the county tax bill.",
        source: "https://www.goosecreeksc.gov/carnes-mid",
        sourceLabel: "Goose Creek assessment reports",
      },
    ],
    faqs: [
      {
        question: "How can I tell if a Carnes Crossroads home has a district assessment?",
        answer:
          "Look up the parcel ID in the Carnes Crossroads Improvement District assessment roll. Check the annual payment for that parcel and confirm the billing with Berkeley County. If you can't find the parcel, ask Goose Creek to verify it. Association dues and any regime fee are separate.",
      },
    ],
  },
  {
    slug: "the-ponds",
    name: "The Ponds",
    summary:
      "The Ponds is a Summerville-area community known for its farm and community garden. Ask which HOA or POA dues apply and whether there's a separate regime fee. Check with the tax office for any improvement district assessment on the parcel.",
    geoFacts: {
      editorialArea: "Summerville Area",
      mailingCity: "Summerville, SC",
      jurisdictionVerified: false,
    },
    feeItems: [associationDuesCheck, regimeFeeCheck, districtCheck],
    faqs: [
      {
        question: "What should I ask the seller for at The Ponds?",
        answer:
          "Ask for the current association documents, a dues statement and the latest itemized property tax bill. Confirm any separate regime fee with the manager. Use the parcel ID to ask the tax office whether a district assessment applies and whether it's already in the bill total.",
      },
    ],
  },
];

export function getNeighborhood(slug: string): Neighborhood | undefined {
  return neighborhoods.find((n) => n.slug === slug);
}

// Only sums items with actual verified/estimated dollar figures — unverified
// items (the default, right now, for everything) contribute nothing rather
// than silently rendering as $0.
export function annualCostRange(n: Neighborhood): { low: number; high: number; hasFigures: boolean } {
  const priced = n.feeItems.filter(
    (item) => (item.status === "verified" || item.status === "estimated")
      && item.annualLow != null && item.annualHigh != null,
  );
  return {
    low: priced.reduce((sum, item) => sum + (item.annualLow ?? 0), 0),
    high: priced.reduce((sum, item) => sum + (item.annualHigh ?? 0), 0),
    hasFigures: priced.length > 0,
  };
}
