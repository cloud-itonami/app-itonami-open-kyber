export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-kyber" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-kyber-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openkybererp" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenKyber" as const;
export const ONTOLOGY_DISPLAY_NAME = "Open Kyber ERP Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology for the open-kyber ERP domain, modelling the kotoba Datom log, ISIC industry packs, WASM core artifacts, appview workers, ledger postings, and Kotoba modules that together" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "openKyberErpToRepositoryAnchor",
    "fromObject": "DatomFact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "openKyberErpToCanonicalParent",
    "fromObject": "DatomFact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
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
  "IsicIndustryPack": "entityId",
  "WasmCoreArtifact": "entityId",
  "AppviewWorker": "entityId",
  "LedgerPosting": "entityId",
  "KotobaModule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-isic-industry-pack": {
    "objectType": "IsicIndustryPack",
    "primaryKey": "entityId"
  },
  "post-balanced-journal-entry": {
    "objectType": "LedgerPosting",
    "primaryKey": "entityId"
  },
  "build-wasm-core-artifact": {
    "objectType": "WasmCoreArtifact",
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
  "assert-datom-fact": {
    "objectType": "DatomFact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
