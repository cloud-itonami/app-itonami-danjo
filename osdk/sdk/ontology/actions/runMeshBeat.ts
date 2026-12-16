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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completionTimestamp: {
      displayName: 'CompletionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    headCid: {
      displayName: 'HeadCid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    successFlag: {
      displayName: 'SuccessFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Initiates a mesh beat run (procurement, revenue, or diet) that processes corpus records and publishes head datoms to the kotoba mesh.
   */
  export interface Params {
    readonly beatType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headCid?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly successFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a mesh beat run (procurement, revenue, or diet) that processes corpus records and publishes head datoms to the kotoba mesh.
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
 * Initiates a mesh beat run (procurement, revenue, or diet) that processes corpus records and publishes head datoms to the kotoba mesh.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} beatType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} completionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [headCid]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} runTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [successFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runMeshBeat extends ActionDefinition<runMeshBeat.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runMeshBeat';
    description: 'Initiates a mesh beat run (procurement, revenue, or diet) that processes corpus records and publishes head datoms to the kotoba mesh.';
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
