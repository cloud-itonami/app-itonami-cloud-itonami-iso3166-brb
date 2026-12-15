export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-brb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.brbmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Brb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Barbados Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Barbados public-sector market-entry compliance, company registry, procurement, and regional-culture catalog governance under ISO 3166 code BRB." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/brb-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryApplication": "entityId",
  "CompanyRegistryRecord": "entityId",
  "ProcurementTender": "tenderId",
  "StatuteProvision": "provisionId",
  "CultureCatalogEntry": "entryId",
  "ComplianceGovernorPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "verify-company-registry-standing": {
    "objectType": "CompanyRegistryRecord",
    "primaryKey": "entityId"
  },
  "evaluate-tender-eligibility": {
    "objectType": "ProcurementTender",
    "primaryKey": "tenderId"
  },
  "advance-compliance-phase": {
    "objectType": "ComplianceGovernorPhase",
    "primaryKey": "phaseId"
  },
  "register-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
