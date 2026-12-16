import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGovActorProfile = defineObject({
  apiName: "GovActorProfile",
  displayName: "Government Actor Profile",
  pluralDisplayName: "Government Actor Profiles",
  description: "A registered profile for a Japanese government body (prefecture, ministry, municipality) used as the source-of-truth actor in the accountability mesh.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorCode: str(),
    displayNameJa: str(),
    displayNameEn: str(),
    registrationTimestamp: ts(),
    activeFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovCorpusRecord = defineObject({
  apiName: "GovCorpusRecord",
  displayName: "Government Corpus Record",
  pluralDisplayName: "Government Corpus Records",
  description: "An ingested record from the open-government corpus (Diet statements, budget documents, or procurement notices) pinned to IPFS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUri: str(),
    corpusCategory: str(),
    ingestTimestamp: ts(),
    contentDigest: str(),
    ingestStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevenueLedgerEntry = defineObject({
  apiName: "RevenueLedgerEntry",
  displayName: "Revenue Ledger Entry",
  pluralDisplayName: "Revenue Ledger Entrys",
  description: "A single fiscal entry in the revenue ledger tracking per-yen accountability traces across government bodies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fiscalYear: int(),
    yenAmount: dbl(),
    ledgerTimestamp: ts(),
    coverageFlag: bool(),
    sourceRecordId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiscrepancyObservation = defineObject({
  apiName: "DiscrepancyObservation",
  displayName: "Discrepancy Observation",
  pluralDisplayName: "Discrepancy Observations",
  description: "A factual, source-cited observation of a discrepancy found during mesh beats — non-adjudicating, emitted for human review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationDigest: str(),
    severityLevel: str(),
    observationTimestamp: ts(),
    ratifiedFlag: bool(),
    sourceRecordId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshBeatRun = defineObject({
  apiName: "MeshBeatRun",
  displayName: "Mesh Beat Run",
  pluralDisplayName: "Mesh Beat Runs",
  description: "A single execution of the mesh orchestrator beat (procurement, revenue, or diet) producing head datoms and trace summaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    beatType: str(),
    runTimestamp: ts(),
    completionTimestamp: ts(),
    headCid: str(),
    successFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFiscalOrgRegistry = defineObject({
  apiName: "FiscalOrgRegistry",
  displayName: "Fiscal Organization Registry",
  pluralDisplayName: "Fiscal Organization Registrys",
  description: "A registry entry mapping Japanese fiscal organizations to their tax classification and local/national jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orgCode: str(),
    jurisdictionLevel: str(),
    taxClassification: str(),
    registryTimestamp: ts(),
    verifiedFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorCorpusRecord = defineLink({
  apiName: "actorCorpusRecord",
  one: {
    object: objGovActorProfile,
    metadata: {
      apiName: "corpusRecords",
      displayName: "corpusRecords",
      pluralDisplayName: "corpusRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovCorpusRecord,
    metadata: {
      apiName: "actorProfile",
      displayName: "actorProfile",
      pluralDisplayName: "actorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCorpusRevenueEntry = defineLink({
  apiName: "corpusRevenueEntry",
  one: {
    object: objGovCorpusRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRevenueLedgerEntry,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCorpusDiscrepancy = defineLink({
  apiName: "corpusDiscrepancy",
  one: {
    object: objGovCorpusRecord,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiscrepancyObservation,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBeatRunCorpusRecord = defineLink({
  apiName: "beatRunCorpusRecord",
  one: {
    object: objMeshBeatRun,
    metadata: {
      apiName: "processedRecords",
      displayName: "processedRecords",
      pluralDisplayName: "processedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovCorpusRecord,
    metadata: {
      apiName: "beatRun",
      displayName: "beatRun",
      pluralDisplayName: "beatRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryActorProfile = defineLink({
  apiName: "registryActorProfile",
  one: {
    object: objFiscalOrgRegistry,
    metadata: {
      apiName: "actorProfiles",
      displayName: "actorProfiles",
      pluralDisplayName: "actorProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovActorProfile,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "danjoPublicAccountabilityToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "danjoPublicAccountabilityGovernedRecords",
      displayName: "danjoPublicAccountabilityGovernedRecords",
      pluralDisplayName: "danjoPublicAccountabilityGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovActorProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "danjoPublicAccountabilityToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "danjoPublicAccountabilityDomainItems",
      displayName: "danjoPublicAccountabilityDomainItems",
      pluralDisplayName: "danjoPublicAccountabilityDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovActorProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterActorProfile = defineCreateObjectAction({
  objectType: objGovActorProfile,
  apiName: "register-actor-profile",
  displayName: "Register Actor Profile",
  description: "Registers a new Japanese government body as an actor profile in the danjo mesh, validating the actor code against known ISIC Rev.5 9499 classifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorCode: reqStr(),
    displayNameJa: reqStr(),
    displayNameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCorpusRecord = defineCreateObjectAction({
  objectType: objGovCorpusRecord,
  apiName: "ingest-corpus-record",
  displayName: "Ingest Corpus Record",
  description: "Ingests an IPFS-pinned open-government corpus record into the danjo substrate, computing the content digest and setting initial ingest status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUri: reqStr(),
    corpusCategory: reqStr(),
    ingestTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDiscrepancyObservation = defineCreateObjectAction({
  objectType: objDiscrepancyObservation,
  apiName: "emit-discrepancy-observation",
  displayName: "Emit Discrepancy Observation",
  description: "Emits a factual, source-cited discrepancy observation from a mesh beat analysis, binding the observation digest to the source evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationDigest: reqStr(),
    severityLevel: reqStr(),
    observationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRatifyObservation = defineCreateObjectAction({
  objectType: objDiscrepancyObservation,
  apiName: "ratify-observation",
  displayName: "Ratify Observation",
  description: "Ratifies a discrepancy observation through the council 5-of-7 gate, requiring the DANJO_R1_COUNCIL_RATIFY_TX_HASH environment variable to be set.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationDigest: reqStr(),
    severityLevel: reqStr(),
    observationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunMeshBeat = defineCreateObjectAction({
  objectType: objMeshBeatRun,
  apiName: "run-mesh-beat",
  displayName: "Run Mesh Beat",
  description: "Initiates a mesh beat run (procurement, revenue, or diet) that processes corpus records and publishes head datoms to the kotoba mesh.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    beatType: reqStr(),
    runTimestamp: reqTs(),
    completionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyFiscalRegistry = defineCreateObjectAction({
  objectType: objFiscalOrgRegistry,
  apiName: "verify-fiscal-registry",
  displayName: "Verify Fiscal Registry Entry",
  description: "Cross-verifies a fiscal organization registry entry against the jp-fiscal-orgs and jp-local-taxes seed datasets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orgCode: reqStr(),
    jurisdictionLevel: reqStr(),
    taxClassification: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
