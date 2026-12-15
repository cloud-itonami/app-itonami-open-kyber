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
  description: "Common governed interface for cloud-itonami/app-itonami-open-kyber under ADR-2608130100 and ADR-0093.",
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

export const objDatomFact = defineObject({
  apiName: "DatomFact",
  displayName: "Datom Fact",
  pluralDisplayName: "Datom Facts",
  description: "A single content-addressed EAVT assertion in the kotoba Datom log — the canonical state of the ERP, never edited, only superseded by new facts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attribute: str(),
    value: str(),
    validFrom: ts(),
    validTo: ts(),
    txId: str(),
    retracted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerPosting = defineObject({
  apiName: "LedgerPosting",
  displayName: "Ledger Posting",
  pluralDisplayName: "Ledger Postings",
  description: "A double-entry posting in the kotoba GL, pairing debits and credits with exact-decimal amounts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    journalEntryId: str(),
    accountCode: str(),
    debitAmount: dbl(),
    creditAmount: dbl(),
    postedAt: ts(),
    balanced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsicIndustryPack = defineObject({
  apiName: "IsicIndustryPack",
  displayName: "ISIC Industry Pack",
  pluralDisplayName: "ISIC Industry Packs",
  description: "An ISIC Rev.4/5 industry classification bundle that tailors the chart of accounts and reporting templates for a specific industry vertical.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    packName: str(),
    chartOfAccounts: str(),
    active: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewWorker = defineObject({
  apiName: "AppviewWorker",
  displayName: "Appview Worker",
  pluralDisplayName: "Appview Workers",
  description: "The ClojureScript Cloudflare Worker that serves the appview page and XRPC relay at kyb3rerp.etzhayyim.com.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    routeNamespace: str(),
    language: str(),
    deployedAt: ts(),
    healthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaModule = defineObject({
  apiName: "KotobaModule",
  displayName: "Kotoba Module",
  pluralDisplayName: "Kotoba Modules",
  description: "A TypeScript domain module within the kotoba library (e.g. accounting, inventory-ledger, tax, close) that implements ERP business logic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    sourcePath: str(),
    testCoverage: dbl(),
    migrated: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmCoreArtifact = defineObject({
  apiName: "WasmCoreArtifact",
  displayName: "WASM Core Artifact",
  pluralDisplayName: "WASM Core Artifacts",
  description: "The Rust-compiled WebAssembly core (kyber-erp-core) providing hot-path ERP primitives callable from ClojureScript via clojurewasm.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crateName: str(),
    witWorld: str(),
    buildSha: str(),
    binarySizeBytes: int(),
    builtAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPostingBelongsToDatom = defineLink({
  apiName: "postingBelongsToDatom",
  one: {
    object: objLedgerPosting,
    metadata: {
      apiName: "postingFacts",
      displayName: "postingFacts",
      pluralDisplayName: "postingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomFact,
    metadata: {
      apiName: "posting",
      displayName: "posting",
      pluralDisplayName: "posting",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIndustryPackGovernsPosting = defineLink({
  apiName: "industryPackGovernsPosting",
  one: {
    object: objIsicIndustryPack,
    metadata: {
      apiName: "governedPostings",
      displayName: "governedPostings",
      pluralDisplayName: "governedPostings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerPosting,
    metadata: {
      apiName: "governingPack",
      displayName: "governingPack",
      pluralDisplayName: "governingPack",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerServesModule = defineLink({
  apiName: "workerServesModule",
  one: {
    object: objAppviewWorker,
    metadata: {
      apiName: "servedModules",
      displayName: "servedModules",
      pluralDisplayName: "servedModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaModule,
    metadata: {
      apiName: "servingWorker",
      displayName: "servingWorker",
      pluralDisplayName: "servingWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModuleCallsWasmCore = defineLink({
  apiName: "moduleCallsWasmCore",
  one: {
    object: objKotobaModule,
    metadata: {
      apiName: "wasmDependencies",
      displayName: "wasmDependencies",
      pluralDisplayName: "wasmDependencies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmCoreArtifact,
    metadata: {
      apiName: "dependentModule",
      displayName: "dependentModule",
      pluralDisplayName: "dependentModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWasmCoreBacksDatomLog = defineLink({
  apiName: "wasmCoreBacksDatomLog",
  one: {
    object: objWasmCoreArtifact,
    metadata: {
      apiName: "backedFacts",
      displayName: "backedFacts",
      pluralDisplayName: "backedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomFact,
    metadata: {
      apiName: "backingArtifact",
      displayName: "backingArtifact",
      pluralDisplayName: "backingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssertDatomFact = defineCreateObjectAction({
  objectType: objDatomFact,
  apiName: "assert-datom-fact",
  displayName: "Assert Datom Fact",
  description: "Assert a new EAVT fact into the kotoba Datom log. Corrections are modelled as new facts, never edits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attribute: reqStr(),
    value: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPostBalancedJournalEntry = defineCreateObjectAction({
  objectType: objLedgerPosting,
  apiName: "post-balanced-journal-entry",
  displayName: "Post Balanced Journal Entry",
  description: "Create a new journal entry with paired debit/credit postings, enforcing exact-decimal balance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    journalEntryId: reqStr(),
    accountCode: reqStr(),
    debitAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateIsicIndustryPack = defineCreateObjectAction({
  objectType: objIsicIndustryPack,
  apiName: "activate-isic-industry-pack",
  displayName: "Activate ISIC Industry Pack",
  description: "Activate an ISIC Rev.4/5 industry pack, applying its tailored chart of accounts to the tenant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCode: reqStr(),
    packName: reqStr(),
    chartOfAccounts: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppviewWorker = defineCreateObjectAction({
  objectType: objAppviewWorker,
  apiName: "deploy-appview-worker",
  displayName: "Deploy Appview Worker",
  description: "Trigger a deployment of the ClojureScript appview worker to Cloudflare Workers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    routeNamespace: reqStr(),
    language: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunKotobaModuleTests = defineCreateObjectAction({
  objectType: objKotobaModule,
  apiName: "run-kotoba-module-tests",
  displayName: "Run Kotoba Module Tests",
  description: "Execute the vitest suite for a kotoba TypeScript module and update test coverage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    sourcePath: reqStr(),
    testCoverage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBuildWasmCoreArtifact = defineCreateObjectAction({
  objectType: objWasmCoreArtifact,
  apiName: "build-wasm-core-artifact",
  displayName: "Build WASM Core Artifact",
  description: "Compile the Rust kyber-erp-core crate to WebAssembly and record the build metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crateName: reqStr(),
    witWorld: reqStr(),
    buildSha: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
