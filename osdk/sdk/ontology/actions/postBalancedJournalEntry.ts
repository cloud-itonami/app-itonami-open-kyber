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
    accountCode: {
      displayName: 'AccountCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    balanced: {
      displayName: 'Balanced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditAmount: {
      displayName: 'CreditAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    debitAmount: {
      displayName: 'DebitAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    journalEntryId: {
      displayName: 'JournalEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postedAt: {
      displayName: 'PostedAt';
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
  };

  /**
   * Create a new journal entry with paired debit/credit postings, enforcing exact-decimal balance.
   */
  export interface Params {
    readonly accountCode: ActionParam.PrimitiveType<'string'>;

    readonly balanced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly debitAmount: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly journalEntryId: ActionParam.PrimitiveType<'string'>;

    readonly postedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new journal entry with paired debit/credit postings, enforcing exact-decimal balance.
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
 * Create a new journal entry with paired debit/credit postings, enforcing exact-decimal balance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountCode
 * @param {ActionParam.PrimitiveType<"boolean">} [balanced]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [creditAmount]
 * @param {ActionParam.PrimitiveType<"double">} debitAmount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} journalEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [postedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface postBalancedJournalEntry extends ActionDefinition<postBalancedJournalEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'postBalancedJournalEntry';
    description: 'Create a new journal entry with paired debit/credit postings, enforcing exact-decimal balance.';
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
