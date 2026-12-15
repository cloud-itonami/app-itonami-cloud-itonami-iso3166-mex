export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mex" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mexmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mex" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mexico Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Mexico's public-sector market-entry and procurement compliance pipeline, covering statute catalogs, culture catalogs, market-entry phases, governor checks, and the append-only audit ledge" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mex-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatuteCatalogEntry": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "GovernorCheck": "entityId",
  "AuditLedgerEntry": "entityId",
  "MarketEntryRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-application": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "execute-governor-check": {
    "objectType": "GovernorCheck",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "verify-statute-source-provenance": {
    "objectType": "StatuteCatalogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
