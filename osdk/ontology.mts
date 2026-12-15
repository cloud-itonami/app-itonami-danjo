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
  description: "Common governed interface for cloud-itonami/app-itonami-danjo under ADR-2608130100 and ADR-0093.",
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

export const objGovCorpusRecord = defineObject({
  apiName: "GovCorpusRecord",
  displayName: "Government Corpus Record",
  pluralDisplayName: "Government Corpus Records",
  description: "A single ingested record from the open-government corpus (Diet statements, budget documents, or procurement filings) pinned via IPFS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUri: str(),
    corpusCategory: str(),
    ingestTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiscrepancyObservation = defineObject({
  apiName: "DiscrepancyObservation",
  displayName: "Discrepancy Observation",
  pluralDisplayName: "Discrepancy Observations",
  description: "A factual, source-cited observation of discrepancy between corpus records, emitted by danjo beats. Non-adjudicating.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationText: str(),
    severityScore: dbl(),
    sourceCitations: str(),
    emittedTimestamp: ts(),
    isRatified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovActorProfile = defineObject({
  apiName: "GovActorProfile",
  displayName: "Government Actor Profile",
  pluralDisplayName: "Government Actor Profiles",
  description: "A profile of a Japanese government actor (ministry, agency, municipality) tracked in the danjo oversight substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorCode: str(),
    actorNameJa: str(),
    actorLevel: str(),
    profileTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevenueLedgerEntry = defineObject({
  apiName: "RevenueLedgerEntry",
  displayName: "Revenue Ledger Entry",
  pluralDisplayName: "Revenue Ledger Entrys",
  description: "A single entry in the revenue transparency ledger tracking fiscal flows across government actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    yenAmount: int(),
    fiscalYear: int(),
    ledgerCategory: str(),
    recordedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshBeatRun = defineObject({
  apiName: "MeshBeatRun",
  displayName: "Mesh Beat Run",
  pluralDisplayName: "Mesh Beat Runs",
  description: "A single execution of a danjo mesh beat (procurement, revenue, or diet) producing observations and trace summaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    beatType: str(),
    runTimestamp: ts(),
    observationCount: int(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCorpusRecordYieldsObservation = defineLink({
  apiName: "corpusRecordYieldsObservation",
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

export const linkActorProfileSubjectOfObservation = defineLink({
  apiName: "actorProfileSubjectOfObservation",
  one: {
    object: objGovActorProfile,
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
      apiName: "subjectActor",
      displayName: "subjectActor",
      pluralDisplayName: "subjectActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProfileContributesRevenue = defineLink({
  apiName: "actorProfileContributesRevenue",
  one: {
    object: objGovActorProfile,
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
      apiName: "contributingActor",
      displayName: "contributingActor",
      pluralDisplayName: "contributingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeshBeatRunProducesObservation = defineLink({
  apiName: "meshBeatRunProducesObservation",
  one: {
    object: objMeshBeatRun,
    metadata: {
      apiName: "emittedObservations",
      displayName: "emittedObservations",
      pluralDisplayName: "emittedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiscrepancyObservation,
    metadata: {
      apiName: "producingBeatRun",
      displayName: "producingBeatRun",
      pluralDisplayName: "producingBeatRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeshBeatRunIngestsCorpus = defineLink({
  apiName: "meshBeatRunIngestsCorpus",
  one: {
    object: objMeshBeatRun,
    metadata: {
      apiName: "ingestedRecords",
      displayName: "ingestedRecords",
      pluralDisplayName: "ingestedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovCorpusRecord,
    metadata: {
      apiName: "ingestingBeatRun",
      displayName: "ingestingBeatRun",
      pluralDisplayName: "ingestingBeatRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestCorpusRecord = defineCreateObjectAction({
  objectType: objGovCorpusRecord,
  apiName: "ingest-corpus-record",
  displayName: "Ingest Corpus Record",
  description: "Ingest a new open-government corpus record from an IPFS-pinned source into the kotoba EAVT store.",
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
  description: "Emit a new factual, source-cited discrepancy observation from a mesh beat run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationText: reqStr(),
    severityScore: reqDbl(),
    sourceCitations: reqStr(),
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
  description: "Mark a discrepancy observation as ratified by the Council (5-of-7 gate).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationText: reqStr(),
    severityScore: reqDbl(),
    sourceCitations: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorProfile = defineCreateObjectAction({
  objectType: objGovActorProfile,
  apiName: "register-actor-profile",
  displayName: "Register Actor Profile",
  description: "Register or update a government actor profile in the danjo oversight substrate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorCode: reqStr(),
    actorNameJa: reqStr(),
    actorLevel: reqStr(),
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
  description: "Trigger a mesh beat execution (procurement, revenue, or diet) and record the run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    beatType: reqStr(),
    runTimestamp: reqTs(),
    observationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
