<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-danjo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-danjo-v1`
- **Display Name**: Danjo Public-Accountability Oversight Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `danjoPublicAccountabilityToRepositoryAnchor` -> `gov.RepositoryAnchor`, `danjoPublicAccountabilityToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GovActorProfile` (PK: `entityId`) — A registered profile for a Japanese government body (prefecture, ministry, municipality) used as the source-of-truth actor in the accountability mesh.
- `GovCorpusRecord` (PK: `entityId`) — An ingested record from the open-government corpus (Diet statements, budget documents, or procurement notices) pinned to IPFS.
- `RevenueLedgerEntry` (PK: `entityId`) — A single fiscal entry in the revenue ledger tracking per-yen accountability traces across government bodies.
- `DiscrepancyObservation` (PK: `entityId`) — A factual, source-cited observation of a discrepancy found during mesh beats — non-adjudicating, emitted for human review.
- `MeshBeatRun` (PK: `entityId`) — A single execution of the mesh orchestrator beat (procurement, revenue, or diet) producing head datoms and trace summaries.
- `FiscalOrgRegistry` (PK: `entityId`) — A registry entry mapping Japanese fiscal organizations to their tax classification and local/national jurisdiction.
