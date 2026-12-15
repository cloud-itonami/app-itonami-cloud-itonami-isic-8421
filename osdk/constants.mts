export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8421" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-842-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.consularservicesadministration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8421" as const;
export const ONTOLOGY_DISPLAY_NAME = "Consular Services Administration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for foreign ministry consular operations covering visa application intake, document verification, service scheduling, correspondence drafting, and audit trail management under a gove" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/consular-services-administration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VisaApplication": "entityId",
  "ConsularDocument": "entityId",
  "ServiceAppointment": "entityId",
  "DiplomaticCorrespondence": "entityId",
  "AuditLedgerEntry": "entityId",
  "TravelAdvisoryRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-visa-application": {
    "objectType": "VisaApplication",
    "primaryKey": "entityId"
  },
  "verify-consular-document": {
    "objectType": "ConsularDocument",
    "primaryKey": "entityId"
  },
  "schedule-service-appointment": {
    "objectType": "ServiceAppointment",
    "primaryKey": "entityId"
  },
  "draft-diplomatic-correspondence": {
    "objectType": "DiplomaticCorrespondence",
    "primaryKey": "entityId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-travel-advisory": {
    "objectType": "TravelAdvisoryRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
