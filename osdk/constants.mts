export const REPO_FULL_NAME = "cloud-itonami/app-itonami-danjo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-danjo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.danjooversight" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDanjo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Danjo Public-Accountability Oversight Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the danjo kotoba-native oversight substrate that ingests open-government corpora (Diet statements, budgets, procurement) and emits source-cited, non-adjudicating discrepancy observations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/danjo-oversight-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GovCorpusRecord": "entityId",
  "DiscrepancyObservation": "entityId",
  "GovActorProfile": "entityId",
  "RevenueLedgerEntry": "entityId",
  "MeshBeatRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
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
  "register-actor-profile": {
    "objectType": "GovActorProfile",
    "primaryKey": "entityId"
  },
  "run-mesh-beat": {
    "objectType": "MeshBeatRun",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
