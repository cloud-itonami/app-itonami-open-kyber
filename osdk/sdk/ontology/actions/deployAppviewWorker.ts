import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployAppviewWorker {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deployedAt: {
      displayName: 'DeployedAt';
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
    healthy: {
      displayName: 'Healthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    language: {
      displayName: 'Language';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeNamespace: {
      displayName: 'RouteNamespace';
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger a deployment of the ClojureScript appview worker to Cloudflare Workers.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly language: ActionParam.PrimitiveType<'string'>;

    readonly routeNamespace: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a deployment of the ClojureScript appview worker to Cloudflare Workers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployAppviewWorker.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployAppviewWorker.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a deployment of the ClojureScript appview worker to Cloudflare Workers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [healthy]
 * @param {ActionParam.PrimitiveType<"string">} language
 * @param {ActionParam.PrimitiveType<"string">} routeNamespace
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface deployAppviewWorker extends ActionDefinition<deployAppviewWorker.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployAppviewWorker';
    description: 'Trigger a deployment of the ClojureScript appview worker to Cloudflare Workers.';
    displayName: 'Deploy Appview Worker';
    modifiedEntities: {
      AppviewWorker: {
        created: true;
        modified: false;
      };
    };
    parameters: deployAppviewWorker.ParamsDefinition;
    rid: 'ri.action.deploy-appview-worker';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-appview-worker';

    signatures: deployAppviewWorker.Signatures;
  };
  apiName: 'deployAppviewWorker';
  type: 'action';
  unsanitizedApiName: 'deploy-appview-worker';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployAppviewWorker: deployAppviewWorker = {
  apiName: 'deployAppviewWorker',
  type: 'action',
  unsanitizedApiName: 'deploy-appview-worker',
  osdkMetadata: $osdkMetadata,
};
