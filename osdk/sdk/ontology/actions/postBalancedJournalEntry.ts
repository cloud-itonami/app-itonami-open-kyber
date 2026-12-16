import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace postBalancedJournalEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    balanced: {
      displayName: 'Balanced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    postingDate: {
      displayName: 'PostingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalCredit: {
      displayName: 'TotalCredit';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalDebit: {
      displayName: 'TotalDebit';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new balanced double-entry posting in the GL. Validates that totalDebit equals totalCredit before asserting the fact into the Datom log.
   */
  export interface Params {
    readonly balanced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly postingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalCredit: ActionParam.PrimitiveType<'double'>;

    readonly totalDebit: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new balanced double-entry posting in the GL. Validates that totalDebit equals totalCredit before asserting the fact into the Datom log.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: postBalancedJournalEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<postBalancedJournalEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new balanced double-entry posting in the GL. Validates that totalDebit equals totalCredit before asserting the fact into the Datom log.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [balanced]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currencyCode]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} postingDate
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} totalCredit
 * @param {ActionParam.PrimitiveType<"double">} totalDebit
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface postBalancedJournalEntry extends ActionDefinition<postBalancedJournalEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'postBalancedJournalEntry';
    description: 'Creates a new balanced double-entry posting in the GL. Validates that totalDebit equals totalCredit before asserting the fact into the Datom log.';
    displayName: 'Post Balanced Journal Entry';
    modifiedEntities: {
      LedgerPosting: {
        created: true;
        modified: false;
      };
    };
    parameters: postBalancedJournalEntry.ParamsDefinition;
    rid: 'ri.action.post-balanced-journal-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'post-balanced-journal-entry';

    signatures: postBalancedJournalEntry.Signatures;
  };
  apiName: 'postBalancedJournalEntry';
  type: 'action';
  unsanitizedApiName: 'post-balanced-journal-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const postBalancedJournalEntry: postBalancedJournalEntry = {
  apiName: 'postBalancedJournalEntry',
  type: 'action',
  unsanitizedApiName: 'post-balanced-journal-entry',
  osdkMetadata: $osdkMetadata,
};
