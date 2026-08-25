import type { Vendor } from "@/lib/types";

export const VENDORS: Vendor[] = [
  {
    id: "V-1001",
    name: "Northstar Risk Data",
    category: "Data providers",
    lifecycleStage: "Active",
    criticality: "High",
    riskLevel: "Medium-High",
    relationshipHealth: "Good with concerns",
    annualValue: 1_800_000,
    totalContractValue: 5_400_000,
    renewalDate: "2027-12-31",
    renewalNoticeDays: 180,
    contractStartDate: "2025-01-01",
    contractEndDate: "2027-12-31",

    productsServices: ["Catastrophe exposure dataset", "Historical loss data", "Hazard API"],
    businessUnitsSupported: ["Claims Analytics", "Underwriting Solutions", "Catastrophe Modeling"],
    dataSystemsInvolved:
      "Feeds Verisk's catastrophe modeling pipeline and claims analytics warehouse via nightly API ingestion; historical loss data is cached in the Underwriting Solutions data lake.",
    relationshipDescription:
      "Northstar is Verisk's primary source of secondary-market catastrophe exposure and historical loss data, underpinning three analytics product lines.",

    originalBusinessNeed:
      "Verisk required broader geographic coverage and more current catastrophe-loss data for a new analytics offering. Existing data sources had secondary-market gaps and inconsistent update frequency.",
    whySelected:
      "Northstar was more expensive but offered stronger historical coverage, better documented data provenance, more complete secondary-market coverage, and an API that reduced manual ingestion work.",
    alternativesConsidered: [
      { name: "Meridian Data Exchange", summary: "Lower cost but weaker historical coverage." },
      { name: "Atlas Hazard Labs", summary: "Strong API but insufficient derived-data licensing rights." },
    ],
    strategicImportance:
      "High — Northstar data underpins catastrophe modeling outputs used across three business units and several externally-facing analytics products.",
    knownDependencies:
      "Catastrophe Modeling's Q1 model refresh depends on Northstar's historical-loss dataset; no qualified secondary source is currently integrated.",

    primaryContractId: "CT-1001",
    createdAt: "2024-08-01",
    updatedAt: "2026-07-15",
  },
  {
    id: "V-1002",
    name: "ClearMetric Cloud",
    category: "Software/SaaS",
    lifecycleStage: "Active",
    criticality: "Medium",
    riskLevel: "Low",
    relationshipHealth: "Good",
    annualValue: 420_000,
    totalContractValue: 840_000,
    renewalDate: "2026-10-14",
    renewalNoticeDays: 90,
    contractStartDate: "2024-10-15",
    contractEndDate: "2026-10-14",

    productsServices: ["Self-service analytics dashboards", "Embedded BI for underwriting portals"],
    businessUnitsSupported: ["Underwriting Solutions"],
    dataSystemsInvolved:
      "Reads from Underwriting Solutions' curated data mart via a read-only connector; no write-back to source systems.",
    relationshipDescription:
      "ClearMetric powers self-service dashboards used by underwriting analysts.",

    originalBusinessNeed:
      "Underwriting Solutions needed a lightweight BI layer analysts could configure without engineering support.",
    whySelected: "Fastest implementation timeline among evaluated platforms and lowest total cost.",
    alternativesConsidered: [
      { name: "Looker", summary: "Stronger governance features but roughly 3x the annual cost." },
    ],
    strategicImportance: "Medium — a convenience tool for underwriting analysts, not a system of record.",
    knownDependencies: "None business-critical; dashboards could be rebuilt in an internal BI tool if needed.",

    primaryContractId: "CT-1002",
    createdAt: "2024-07-01",
    updatedAt: "2026-06-10",
  },
  {
    id: "V-1003",
    name: "ApexBridge Consulting",
    category: "Consulting",
    lifecycleStage: "Active",
    criticality: "Medium",
    riskLevel: "Medium",
    relationshipHealth: "Good",
    annualValue: 950_000,
    totalContractValue: 950_000,
    renewalDate: "2027-02-28",
    renewalNoticeDays: 60,
    contractStartDate: "2026-03-01",
    contractEndDate: "2027-02-28",

    productsServices: ["Cloud migration advisory", "Data platform architecture review"],
    businessUnitsSupported: ["Claims Analytics", "Catastrophe Modeling"],
    dataSystemsInvolved:
      "Consultants have read access to non-production data-platform environments under NDA; no production data access.",
    relationshipDescription:
      "ApexBridge provides staff-augmented architecture advisory for the Claims Analytics cloud migration.",

    originalBusinessNeed:
      "Claims Analytics lacked in-house cloud data-platform architecture expertise for its migration off legacy infrastructure.",
    whySelected: "Deep insurance-sector cloud migration experience and available capacity on short notice.",
    alternativesConsidered: [
      { name: "Slalom", summary: "Comparable expertise but a longer staffing lead time." },
    ],
    strategicImportance: "Medium — a time-bound advisory engagement supporting a specific migration initiative.",
    knownDependencies: "The migration project plan assumes continuity of the current lead architect through Q1 2027.",

    primaryContractId: "CT-1003",
    createdAt: "2026-01-15",
    updatedAt: "2026-08-01",
  },
  {
    id: "V-1004",
    name: "SentinelArc Security",
    category: "Security providers",
    lifecycleStage: "Renewal or termination",
    criticality: "High",
    riskLevel: "High",
    relationshipHealth: "At risk",
    annualValue: 610_000,
    totalContractValue: 1_220_000,
    renewalDate: "2026-09-19",
    renewalNoticeDays: 90,
    contractStartDate: "2024-09-20",
    contractEndDate: "2026-09-19",

    productsServices: ["Endpoint detection and response", "Managed threat monitoring"],
    businessUnitsSupported: ["Enterprise IT Security"],
    dataSystemsInvolved:
      "Agent deployed on all corporate endpoints; telemetry streamed continuously to SentinelArc's cloud SOC.",
    relationshipDescription:
      "SentinelArc provides managed endpoint detection and response coverage for corporate IT.",

    originalBusinessNeed:
      "Legacy antivirus tooling could not meet updated cyber-insurance underwriting requirements for endpoint telemetry.",
    whySelected: "The only evaluated vendor offering 24/7 managed SOC coverage within budget.",
    alternativesConsidered: [
      { name: "CrowdStrike", summary: "Stronger platform but exceeded budget by roughly 40%." },
    ],
    strategicImportance: "High — coverage is a condition of Verisk's own cyber-insurance policy.",
    knownDependencies:
      "Verisk's own cyber-insurance renewal assumes continuous SentinelArc coverage; a lapse could affect policy terms.",

    primaryContractId: "CT-1004",
    createdAt: "2024-06-01",
    updatedAt: "2026-08-10",
  },
  {
    id: "V-1005",
    name: "Nimbus Compute Services",
    category: "Cloud/infrastructure",
    lifecycleStage: "Active",
    criticality: "High",
    riskLevel: "Medium",
    relationshipHealth: "Good",
    annualValue: 2_400_000,
    totalContractValue: 7_200_000,
    renewalDate: "2028-05-31",
    renewalNoticeDays: 120,
    contractStartDate: "2025-06-01",
    contractEndDate: "2028-05-31",

    productsServices: ["Compute and storage infrastructure", "Managed Kubernetes"],
    businessUnitsSupported: ["Claims Analytics", "Underwriting Solutions", "Catastrophe Modeling"],
    dataSystemsInvolved: "Hosts production workloads for all three business units across two regions.",
    relationshipDescription:
      "Nimbus is Verisk's primary public-cloud infrastructure provider for analytics workloads.",

    originalBusinessNeed:
      "Consolidating multi-cloud sprawl onto a single infrastructure provider with committed-use pricing.",
    whySelected: "The most competitive committed-use discount and existing Kubernetes tooling compatibility.",
    alternativesConsidered: [
      { name: "Azure", summary: "Comparable pricing but higher migration effort given existing tooling." },
    ],
    strategicImportance: "Critical — hosts production infrastructure for all analytics business units.",
    knownDependencies: "No active multi-cloud failover; an extended Nimbus outage would affect all three business units.",

    primaryContractId: "CT-1005",
    createdAt: "2025-02-01",
    updatedAt: "2026-07-01",
  },
];

export function vendorById(id: string): Vendor | undefined {
  return VENDORS.find((v) => v.id === id);
}
