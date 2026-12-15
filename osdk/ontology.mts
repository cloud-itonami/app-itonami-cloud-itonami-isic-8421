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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8421 under ADR-2608130100 and ADR-0093.",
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

export const objVisaApplication = defineObject({
  apiName: "VisaApplication",
  displayName: "Visa Application",
  pluralDisplayName: "Visa Applications",
  description: "A visa application record submitted through the consular intake system, tracking status, applicant details, and document completeness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationNumber: str(),
    applicantName: str(),
    applicantNationality: str(),
    visaCategory: str(),
    submissionTimestamp: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsularDocument = defineObject({
  apiName: "ConsularDocument",
  displayName: "Consular Document",
  pluralDisplayName: "Consular Documents",
  description: "An individual document record within a visa application or consular service case, tracking verification state and document type.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    documentNumber: str(),
    issuingAuthority: str(),
    verificationStatus: str(),
    verificationTimestamp: ts(),
    integrityHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceAppointment = defineObject({
  apiName: "ServiceAppointment",
  displayName: "Service Appointment",
  pluralDisplayName: "Service Appointments",
  description: "A scheduled consular service session such as passport renewal, notarization, or document pickup.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appointmentNumber: str(),
    serviceType: str(),
    scheduledDate: ts(),
    consularOfficer: str(),
    isCompleted: bool(),
    waitTimeMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiplomaticCorrespondence = defineObject({
  apiName: "DiplomaticCorrespondence",
  displayName: "Diplomatic Correspondence",
  pluralDisplayName: "Diplomatic Correspondences",
  description: "A drafted diplomatic communication record requiring human signature before dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    correspondenceId: str(),
    recipientOffice: str(),
    subjectLine: str(),
    draftTimestamp: ts(),
    isSigned: bool(),
    signedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail record capturing actions taken by the governor-gated actor or human operators.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    governorApprovalId: str(),
    entryTimestamp: ts(),
    targetEntityId: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTravelAdvisoryRecord = defineObject({
  apiName: "TravelAdvisoryRecord",
  displayName: "Travel Advisory Record",
  pluralDisplayName: "Travel Advisory Records",
  description: "A logged travel advisory data point for a specific country or region, used to inform visa processing and applicant guidance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    countryCode: str(),
    advisoryLevel: str(),
    effectiveDate: ts(),
    expiryDate: ts(),
    sourceAuthority: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVisaApplicationHasDocuments = defineLink({
  apiName: "visaApplicationHasDocuments",
  one: {
    object: objVisaApplication,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsularDocument,
    metadata: {
      apiName: "parentApplication",
      displayName: "parentApplication",
      pluralDisplayName: "parentApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVisaApplicationHasAppointment = defineLink({
  apiName: "visaApplicationHasAppointment",
  one: {
    object: objVisaApplication,
    metadata: {
      apiName: "appointments",
      displayName: "appointments",
      pluralDisplayName: "appointments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceAppointment,
    metadata: {
      apiName: "parentApplication",
      displayName: "parentApplication",
      pluralDisplayName: "parentApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryReferencesEntity = defineLink({
  apiName: "auditEntryReferencesEntity",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencedApplications",
      displayName: "referencedApplications",
      pluralDisplayName: "referencedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVisaApplication,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryReferencesCorrespondence = defineLink({
  apiName: "auditEntryReferencesCorrespondence",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencedCorrespondences",
      displayName: "referencedCorrespondences",
      pluralDisplayName: "referencedCorrespondences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiplomaticCorrespondence,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTravelAdvisoryInfluencesVisaProcessing = defineLink({
  apiName: "travelAdvisoryInfluencesVisaProcessing",
  one: {
    object: objTravelAdvisoryRecord,
    metadata: {
      apiName: "influencedApplications",
      displayName: "influencedApplications",
      pluralDisplayName: "influencedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVisaApplication,
    metadata: {
      apiName: "advisoryRecord",
      displayName: "advisoryRecord",
      pluralDisplayName: "advisoryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVisaApplication = defineCreateObjectAction({
  objectType: objVisaApplication,
  apiName: "register-visa-application",
  displayName: "Register Visa Application",
  description: "Creates a new visa application record from applicant intake data, assigning an application number and setting initial status to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationNumber: reqStr(),
    applicantName: reqStr(),
    applicantNationality: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyConsularDocument = defineCreateObjectAction({
  objectType: objConsularDocument,
  apiName: "verify-consular-document",
  displayName: "Verify Consular Document",
  description: "Marks a consular document as verified after integrity check and authenticity confirmation, updating the verification timestamp and status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    documentNumber: reqStr(),
    issuingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleServiceAppointment = defineCreateObjectAction({
  objectType: objServiceAppointment,
  apiName: "schedule-service-appointment",
  displayName: "Schedule Service Appointment",
  description: "Books a new consular service appointment, assigning a consular officer and setting the scheduled date based on availability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appointmentNumber: reqStr(),
    serviceType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftDiplomaticCorrespondence = defineCreateObjectAction({
  objectType: objDiplomaticCorrespondence,
  apiName: "draft-diplomatic-correspondence",
  displayName: "Draft Diplomatic Correspondence",
  description: "Generates a draft diplomatic correspondence record for human review and signature, recording the draft timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    correspondenceId: reqStr(),
    recipientOffice: reqStr(),
    subjectLine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable audit entry capturing the actor identity, governor approval reference, and action details for compliance documentation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    governorApprovalId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateTravelAdvisory = defineCreateObjectAction({
  objectType: objTravelAdvisoryRecord,
  apiName: "update-travel-advisory",
  displayName: "Update Travel Advisory",
  description: "Updates or creates a travel advisory record for a country, setting the advisory level, effective date, and source authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    countryCode: reqStr(),
    advisoryLevel: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
