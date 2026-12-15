import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVisaApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantName: {
      displayName: 'ApplicantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicantNationality: {
      displayName: 'ApplicantNationality';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationNumber: {
      displayName: 'ApplicationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visaCategory: {
      displayName: 'VisaCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Creates a new visa application record from applicant intake data, assigning an application number and setting initial status to pending.
   */
  export interface Params {
    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly applicantNationality: ActionParam.PrimitiveType<'string'>;

    readonly applicationNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visaCategory?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new visa application record from applicant intake data, assigning an application number and setting initial status to pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVisaApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVisaApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new visa application record from applicant intake data, assigning an application number and setting initial status to pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"string">} applicantNationality
 * @param {ActionParam.PrimitiveType<"string">} applicationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [visaCategory]
 */
export interface registerVisaApplication extends ActionDefinition<registerVisaApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVisaApplication';
    description: 'Creates a new visa application record from applicant intake data, assigning an application number and setting initial status to pending.';
    displayName: 'Register Visa Application';
    modifiedEntities: {
      VisaApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVisaApplication.ParamsDefinition;
    rid: 'ri.action.register-visa-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-visa-application';

    signatures: registerVisaApplication.Signatures;
  };
  apiName: 'registerVisaApplication';
  type: 'action';
  unsanitizedApiName: 'register-visa-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVisaApplication: registerVisaApplication = {
  apiName: 'registerVisaApplication',
  type: 'action',
  unsanitizedApiName: 'register-visa-application',
  osdkMetadata: $osdkMetadata,
};
