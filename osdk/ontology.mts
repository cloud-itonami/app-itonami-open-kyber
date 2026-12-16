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

export const objDatomFact = defineObject({
  apiName: "DatomFact",
  displayName: "Datom Fact",
  pluralDisplayName: "Datom Facts",
  description: "A single content-addressed EAVT fact in the kotoba Datom log — the canonical, immutable state of the ERP. Corrections are new asserted facts, never edits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attributeKeyword: str(),
    valueHash: str(),
    assertedAt: ts(),
    retracted: bool(),
    txId: str(),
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

export const objIsicIndustryPack = defineObject({
  apiName: "IsicIndustryPack",
  displayName: "ISIC Industry Pack",
  pluralDisplayName: "ISIC Industry Packs",
  description: "An ISIC Rev.4/Rev.5 industry classification pack that provides a tailored chart of accounts, tax rules, and APQC-aligned process categories for a specific industry vertical.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    packName: str(),
    activated: bool(),
    activatedAt: ts(),
    chartOfAccountsCount: int(),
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

export const objWasmCoreArtifact = defineObject({
  apiName: "WasmCoreArtifact",
  displayName: "WASM Core Artifact",
  pluralDisplayName: "WASM Core Artifacts",
  description: "A compiled WebAssembly artifact produced from the kotoba TypeScript ERP library, used as the execution core for the ClojureScript appview worker.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    buildTimestamp: ts(),
    moduleCount: int(),
    testPassRate: dbl(),
    deployed: bool(),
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

export const objAppviewWorker = defineObject({
  apiName: "AppviewWorker",
  displayName: "Appview Worker",
  pluralDisplayName: "Appview Workers",
  description: "The Cloudflare Worker deployment that serves the open-kyber appview — a page and XRPC relay — built in ClojureScript per ADR-0001.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    deployedAt: ts(),
    runtimeVersion: str(),
    active: bool(),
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

export const objLedgerPosting = defineObject({
  apiName: "LedgerPosting",
  displayName: "Ledger Posting",
  pluralDisplayName: "Ledger Postings",
  description: "A balanced double-entry journal posting in the kotoba GL, with exact-decimal amounts and ISIC-aligned account codes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postingDate: ts(),
    totalDebit: dbl(),
    totalCredit: dbl(),
    balanced: bool(),
    currencyCode: str(),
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

export const objKotobaModule = defineObject({
  apiName: "KotobaModule",
  displayName: "Kotoba Module",
  pluralDisplayName: "Kotoba Modules",
  description: "A single TypeScript module within the kotoba ERP library (e.g. accounting, inventory-ledger, tax, close), each with its own test suite and domain responsibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    sourcePath: str(),
    testCount: int(),
    lastTestRun: ts(),
    allTestsPassing: bool(),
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

export const linkFactBelongsToPack = defineLink({
  apiName: "factBelongsToPack",
  one: {
    object: objDatomFact,
    metadata: {
      apiName: "facts",
      displayName: "facts",
      pluralDisplayName: "facts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsicIndustryPack,
    metadata: {
      apiName: "pack",
      displayName: "pack",
      pluralDisplayName: "pack",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPostingBelongsToFact = defineLink({
  apiName: "postingBelongsToFact",
  one: {
    object: objLedgerPosting,
    metadata: {
      apiName: "postings",
      displayName: "postings",
      pluralDisplayName: "postings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomFact,
    metadata: {
      apiName: "fact",
      displayName: "fact",
      pluralDisplayName: "fact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactDeployedToWorker = defineLink({
  apiName: "artifactDeployedToWorker",
  one: {
    object: objWasmCoreArtifact,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewWorker,
    metadata: {
      apiName: "worker",
      displayName: "worker",
      pluralDisplayName: "worker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModuleCompiledIntoArtifact = defineLink({
  apiName: "moduleCompiledIntoArtifact",
  one: {
    object: objKotobaModule,
    metadata: {
      apiName: "modules",
      displayName: "modules",
      pluralDisplayName: "modules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmCoreArtifact,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPostingGovernedByPack = defineLink({
  apiName: "postingGovernedByPack",
  one: {
    object: objLedgerPosting,
    metadata: {
      apiName: "postingsViaPostingGovernedByPack",
      displayName: "postingsViaPostingGovernedByPack",
      pluralDisplayName: "postingsViaPostingGovernedByPack",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsicIndustryPack,
    metadata: {
      apiName: "packRef5",
      displayName: "packRef5",
      pluralDisplayName: "packRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "openKyberErpToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "openKyberErpGovernedRecords",
      displayName: "openKyberErpGovernedRecords",
      pluralDisplayName: "openKyberErpGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomFact,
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
  apiName: "openKyberErpToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "openKyberErpDomainItems",
      displayName: "openKyberErpDomainItems",
      pluralDisplayName: "openKyberErpDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomFact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateIsicIndustryPack = defineCreateObjectAction({
  objectType: objIsicIndustryPack,
  apiName: "activate-isic-industry-pack",
  displayName: "Activate ISIC Industry Pack",
  description: "Activates an ISIC industry pack for the tenant, applying its tailored chart of accounts and tax rules. Sets activated=true and records activatedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCode: reqStr(),
    packName: reqStr(),
    activated: reqBool(),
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
  description: "Creates a new balanced double-entry posting in the GL. Validates that totalDebit equals totalCredit before asserting the fact into the Datom log.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postingDate: reqTs(),
    totalDebit: reqDbl(),
    totalCredit: reqDbl(),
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
  description: "Compiles the kotoba TypeScript ERP library into a WASM binary, runs the full module test suite, and records the artifact digest and test pass rate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    buildTimestamp: reqTs(),
    moduleCount: reqInt(),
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
  description: "Deploys a new version of the ClojureScript appview worker to Cloudflare Workers, binding the latest WASM core artifact and setting egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    deployedAt: reqTs(),
    runtimeVersion: reqStr(),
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
  description: "Executes the vitest test suite for a specific kotoba module and updates lastTestRun and allTestsPassing accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    sourcePath: reqStr(),
    testCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertDatomFact = defineCreateObjectAction({
  objectType: objDatomFact,
  apiName: "assert-datom-fact",
  displayName: "Assert Datom Fact",
  description: "Asserts a new EAVT fact into the kotoba Datom log. Facts are immutable — corrections are new assertions, never edits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attributeKeyword: reqStr(),
    valueHash: reqStr(),
    assertedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
