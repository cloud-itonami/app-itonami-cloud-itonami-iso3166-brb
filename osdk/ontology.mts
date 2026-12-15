import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-brb under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market Entry Application",
  pluralDisplayName: "Market Entry Applications",
  description: "A formal application submitted by a business entity to register for market entry in Barbados under public-sector procurement and company registry rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    submissionTimestamp: ts(),
    reviewStatus: str(),
    complianceScore: dbl(),
    isProvisionallyApproved: bool(),
    tenderId: str(),
    provisionId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyRegistryRecord = defineObject({
  apiName: "CompanyRegistryRecord",
  displayName: "Company Registry Record",
  pluralDisplayName: "Company Registry Records",
  description: "A record in the Barbados company registry containing incorporation details, good standing status, and filing history for a registered entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registeredName: str(),
    incorporationDate: ts(),
    goodStanding: bool(),
    parishCode: str(),
    annualFilingDue: ts(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementTender = defineObject({
  apiName: "ProcurementTender",
  displayName: "Procurement Tender",
  pluralDisplayName: "Procurement Tenders",
  description: "A public-sector procurement tender issued by a Barbados government entity, with evaluation criteria and eligibility requirements.",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    issuingAuthority: str(),
    publicationDate: ts(),
    estimatedValue: dbl(),
    isOpenForBidding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific legal provision from Barbados statute relevant to market-entry compliance, sourced from statute.facts with cited provenance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    statuteTitle: str(),
    sectionNumber: str(),
    effectiveDate: ts(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "An entry in the Barbados national regional-culture catalog covering dishes, protected products, beverages, crafts, festivals, or heritage sites, with cited provenance.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    category: str(),
    name: str(),
    summary: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorPhase = defineObject({
  apiName: "ComplianceGovernorPhase",
  displayName: "Compliance Governor Phase",
  pluralDisplayName: "Compliance Governor Phases",
  description: "A phase in the market-entry compliance governor workflow, tracking progression through registry, statute, and procurement validation stages.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationForRegistry = defineLink({
  apiName: "applicationForRegistry",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "registryRecords",
      displayName: "registryRecords",
      pluralDisplayName: "registryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyRegistryRecord,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenderRequiresCompliance = defineLink({
  apiName: "tenderRequiresCompliance",
  one: {
    object: objProcurementTender,
    metadata: {
      apiName: "complianceApplications",
      displayName: "complianceApplications",
      pluralDisplayName: "complianceApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "tender",
      displayName: "tender",
      pluralDisplayName: "tender",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenderId",
});

export const linkStatuteGovernsApplication = defineLink({
  apiName: "statuteGovernsApplication",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governedApplications",
      displayName: "governedApplications",
      pluralDisplayName: "governedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "statuteProvision",
      displayName: "statuteProvision",
      pluralDisplayName: "statuteProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const linkPhaseTracksApplication = defineLink({
  apiName: "phaseTracksApplication",
  one: {
    object: objComplianceGovernorPhase,
    metadata: {
      apiName: "trackedApplications",
      displayName: "trackedApplications",
      pluralDisplayName: "trackedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "governorPhase",
      displayName: "governorPhase",
      pluralDisplayName: "governorPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkCatalogInformsRegistry = defineLink({
  apiName: "catalogInformsRegistry",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "relatedRegistryRecords",
      displayName: "relatedRegistryRecords",
      pluralDisplayName: "relatedRegistryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyRegistryRecord,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionSubmitMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-entry-application",
  displayName: "Submit Market Entry Application",
  description: "Creates a new market entry application record and initiates the compliance governor workflow for the applicant entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    submissionTimestamp: reqTs(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCompanyRegistryStanding = defineCreateObjectAction({
  objectType: objCompanyRegistryRecord,
  apiName: "verify-company-registry-standing",
  displayName: "Verify Company Registry Standing",
  description: "Re-checks the good standing status of a company registry record against the latest registry filings and updates the record accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registeredName: reqStr(),
    incorporationDate: reqTs(),
    goodStanding: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateTenderEligibility = defineCreateObjectAction({
  objectType: objProcurementTender,
  apiName: "evaluate-tender-eligibility",
  displayName: "Evaluate Tender Eligibility",
  description: "Assesses whether a linked market entry application meets the eligibility criteria defined for the procurement tender.",
  status: "active",
  parameterConfiguration: {
    tenderId: reqStr(),
    tenderTitle: reqStr(),
    issuingAuthority: reqStr(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objComplianceGovernorPhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions the compliance governor phase to the next stage, validating that all blocking conditions from the current phase are satisfied.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "register-culture-catalog-entry",
  displayName: "Register Culture Catalog Entry",
  description: "Adds a new entry to the Barbados national regional-culture catalog, requiring a verified source URL and retrieval timestamp.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    category: reqStr(),
    name: reqStr(),
    summary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
