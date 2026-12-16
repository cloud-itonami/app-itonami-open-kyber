<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-open-kyber — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-open-kyber-v1`
- **Display Name**: Open Kyber ERP Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `openKyberErpToRepositoryAnchor` -> `gov.RepositoryAnchor`, `openKyberErpToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DatomFact` (PK: `entityId`) — A single content-addressed EAVT fact in the kotoba Datom log — the canonical, immutable state of the ERP. Corrections are new asserted facts, never edits.
- `IsicIndustryPack` (PK: `entityId`) — An ISIC Rev.4/Rev.5 industry classification pack that provides a tailored chart of accounts, tax rules, and APQC-aligned process categories for a specific industry vertical.
- `WasmCoreArtifact` (PK: `entityId`) — A compiled WebAssembly artifact produced from the kotoba TypeScript ERP library, used as the execution core for the ClojureScript appview worker.
- `AppviewWorker` (PK: `entityId`) — The Cloudflare Worker deployment that serves the open-kyber appview — a page and XRPC relay — built in ClojureScript per ADR-0001.
- `LedgerPosting` (PK: `entityId`) — A balanced double-entry journal posting in the kotoba GL, with exact-decimal amounts and ISIC-aligned account codes.
- `KotobaModule` (PK: `entityId`) — A single TypeScript module within the kotoba ERP library (e.g. accounting, inventory-ledger, tax, close), each with its own test suite and domain responsibility.
