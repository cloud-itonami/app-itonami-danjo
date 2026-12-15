import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runMeshBeat {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beatType: {
      displayName: 'BeatType';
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
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationCount: {
      displayName: 'ObservationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Trigger a mesh beat execution (procurement, revenue, or diet) and record the run.
   */
  export interface Params {
    readonly beatType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationCount: ActionParam.PrimitiveType<'integer'>;

    readonly runTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a mesh beat execution (procurement, revenue, or diet) and record the run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runMeshBeat.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runMeshBeat.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a mesh beat execution (procurement, revenue, or diet) and record the run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} beatType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"integer">} observationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} runTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runMeshBeat extends ActionDefinition<runMeshBeat.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runMeshBeat';
    description: 'Trigger a mesh beat execution (procurement, revenue, or diet) and record the run.';
    displayName: 'Run Mesh Beat';
    modifiedEntities: {
      MeshBeatRun: {
        created: true;
        modified: false;
      };
    };
    parameters: runMeshBeat.ParamsDefinition;
    rid: 'ri.action.run-mesh-beat';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-mesh-beat';

    signatures: runMeshBeat.Signatures;
  };
  apiName: 'runMeshBeat';
  type: 'action';
  unsanitizedApiName: 'run-mesh-beat';
  osdkMetadata: typeof $osdkMetadata;
}

export const runMeshBeat: runMeshBeat = {
  apiName: 'runMeshBeat',
  type: 'action',
  unsanitizedApiName: 'run-mesh-beat',
  osdkMetadata: $osdkMetadata,
};
