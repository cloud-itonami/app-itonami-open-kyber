import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assertDatomFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attribute: {
      displayName: 'Attribute';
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
    retracted: {
      displayName: 'Retracted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    txId: {
      displayName: 'TxId';
      multiplicity: false;
      nullable: true;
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
    validFrom: {
      displayName: 'ValidFrom';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    validTo: {
      displayName: 'ValidTo';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    value: {
      displayName: 'Value';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assert a new EAVT fact into the kotoba Datom log. Corrections are modelled as new facts, never edits.
   */
  export interface Params {
    readonly attribute: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retracted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly txId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly validTo?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly value: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assert a new EAVT fact into the kotoba Datom log. Corrections are modelled as new facts, never edits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assertDatomFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assertDatomFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assert a new EAVT fact into the kotoba Datom log. Corrections are modelled as new facts, never edits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attribute
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [retracted]
 * @param {ActionParam.PrimitiveType<"string">} [txId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} validFrom
 * @param {ActionParam.PrimitiveType<"timestamp">} [validTo]
 * @param {ActionParam.PrimitiveType<"string">} value
 */
export interface assertDatomFact extends ActionDefinition<assertDatomFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assertDatomFact';
    description: 'Assert a new EAVT fact into the kotoba Datom log. Corrections are modelled as new facts, never edits.';
    displayName: 'Assert Datom Fact';
    modifiedEntities: {
      DatomFact: {
        created: true;
        modified: false;
      };
    };
    parameters: assertDatomFact.ParamsDefinition;
    rid: 'ri.action.assert-datom-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assert-datom-fact';

    signatures: assertDatomFact.Signatures;
  };
  apiName: 'assertDatomFact';
  type: 'action';
  unsanitizedApiName: 'assert-datom-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const assertDatomFact: assertDatomFact = {
  apiName: 'assertDatomFact',
  type: 'action',
  unsanitizedApiName: 'assert-datom-fact',
  osdkMetadata: $osdkMetadata,
};
