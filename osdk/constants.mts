export const REPO_FULL_NAME = "cloud-itonami/app-itonami-danjo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-danjo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.danjopublicaccountability" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDanjo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Danjo Public-Accountability Oversight Ontology" as const;
export const ONTOLOGY_SUMMARY = "Kotoba-native ontology for ingesting, tracing, and ratifying Japanese open-government corpus records (Diet statements, budget ledgers, procurement) into a source-cited, non-adjudicating accountability" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "danjoPublicAccountabilityToRepositoryAnchor",
    "fromObject": "GovActorProfile",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "danjoPublicAccountabilityToCanonicalParent",
    "fromObject": "GovActorProfile",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 9 as const;
export const SDK_PACKAGE_NAME = "@itonami/danjo-public-accountability-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GovActorProfile": "entityId",
  "GovCorpusRecord": "entityId",
  "RevenueLedgerEntry": "entityId",
  "DiscrepancyObservation": "entityId",
  "MeshBeatRun": "entityId",
  "FiscalOrgRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-profile": {
    "objectType": "GovActorProfile",
    "primaryKey": "entityId"
  },
  "ingest-corpus-record": {
    "objectType": "GovCorpusRecord",
    "primaryKey": "entityId"
  },
  "emit-discrepancy-observation": {
    "objectType": "DiscrepancyObservation",
    "primaryKey": "entityId"
  },
  "ratify-observation": {
    "objectType": "DiscrepancyObservation",
    "primaryKey": "entityId"
  },
  "run-mesh-beat": {
    "objectType": "MeshBeatRun",
    "primaryKey": "entityId"
  },
  "verify-fiscal-registry": {
    "objectType": "FiscalOrgRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
