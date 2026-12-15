import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftDiplomaticCorrespondence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    correspondenceId: {
      displayName: 'CorrespondenceId';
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
    draftTimestamp: {
      displayName: 'DraftTimestamp';
      multiplicity: false;
      nullable: true;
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
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recipientOffice: {
      displayName: 'RecipientOffice';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signedBy: {
      displayName: 'SignedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    subjectLine: {
      displayName: 'SubjectLine';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Generates a draft diplomatic correspondence record for human review and signature, recording the draft timestamp.
   */
  export interface Params {
    readonly correspondenceId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recipientOffice: ActionParam.PrimitiveType<'string'>;

    readonly signedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly subjectLine: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a draft diplomatic correspondence record for human review and signature, recording the draft timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftDiplomaticCorrespondence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftDiplomaticCorrespondence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a draft diplomatic correspondence record for human review and signature, recording the draft timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} correspondenceId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [draftTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSigned]
 * @param {ActionParam.PrimitiveType<"string">} recipientOffice
 * @param {ActionParam.PrimitiveType<"string">} [signedBy]
 * @param {ActionParam.PrimitiveType<"string">} subjectLine
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftDiplomaticCorrespondence extends ActionDefinition<draftDiplomaticCorrespondence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftDiplomaticCorrespondence';
    description: 'Generates a draft diplomatic correspondence record for human review and signature, recording the draft timestamp.';
    displayName: 'Draft Diplomatic Correspondence';
    modifiedEntities: {
      DiplomaticCorrespondence: {
        created: true;
        modified: false;
      };
    };
    parameters: draftDiplomaticCorrespondence.ParamsDefinition;
    rid: 'ri.action.draft-diplomatic-correspondence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-diplomatic-correspondence';

    signatures: draftDiplomaticCorrespondence.Signatures;
  };
  apiName: 'draftDiplomaticCorrespondence';
  type: 'action';
  unsanitizedApiName: 'draft-diplomatic-correspondence';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftDiplomaticCorrespondence: draftDiplomaticCorrespondence = {
  apiName: 'draftDiplomaticCorrespondence',
  type: 'action',
  unsanitizedApiName: 'draft-diplomatic-correspondence',
  osdkMetadata: $osdkMetadata,
};
