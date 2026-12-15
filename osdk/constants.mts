export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-kyber" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-kyber-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openkybererp" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenKyber" as const;
export const ONTOLOGY_DISPLAY_NAME = "Open Kyber ERP Ontology" as const;
export const ONTOLOGY_SUMMARY = "A content-addressed EAVT ontology for the open-kyber ERP domain, modelling the kotoba Datom log, double-entry ledger, ISIC industry packs, and the ClojureScript appview worker." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/open-kyber-erp-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DatomFact": "entityId",
  "LedgerPosting": "entityId",
  "IsicIndustryPack": "entityId",
  "AppviewWorker": "entityId",
  "KotobaModule": "entityId",
  "WasmCoreArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assert-datom-fact": {
    "objectType": "DatomFact",
    "primaryKey": "entityId"
  },
  "post-balanced-journal-entry": {
    "objectType": "LedgerPosting",
    "primaryKey": "entityId"
  },
  "activate-isic-industry-pack": {
    "objectType": "IsicIndustryPack",
    "primaryKey": "entityId"
  },
  "deploy-appview-worker": {
    "objectType": "AppviewWorker",
    "primaryKey": "entityId"
  },
  "run-kotoba-module-tests": {
    "objectType": "KotobaModule",
    "primaryKey": "entityId"
  },
  "build-wasm-core-artifact": {
    "objectType": "WasmCoreArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
