import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitDiscrepancyObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    emittedTimestamp: {
      displayName: 'EmittedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isRatified: {
      displayName: 'IsRatified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationText: {
      displayName: 'ObservationText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severityScore: {
      displayName: 'SeverityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceCitations: {
      displayName: 'SourceCitations';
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
   * Emit a new factual, source-cited discrepancy observation from a mesh beat run.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRatified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationText: ActionParam.PrimitiveType<'string'>;

    readonly severityScore: ActionParam.PrimitiveType<'double'>;

    readonly sourceCitations: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emit a new factual, source-cited discrepancy observation from a mesh beat run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitDiscrepancyObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitDiscrepancyObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emit a new factual, source-cited discrepancy observation from a mesh beat run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRatified]
 * @param {ActionParam.PrimitiveType<"string">} observationText
 * @param {ActionParam.PrimitiveType<"double">} severityScore
 * @param {ActionParam.PrimitiveType<"string">} sourceCitations
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitDiscrepancyObservation extends ActionDefinition<emitDiscrepancyObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitDiscrepancyObservation';
    description: 'Emit a new factual, source-cited discrepancy observation from a mesh beat run.';
    displayName: 'Emit Discrepancy Observation';
    modifiedEntities: {
      DiscrepancyObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: emitDiscrepancyObservation.ParamsDefinition;
    rid: 'ri.action.emit-discrepancy-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-discrepancy-observation';

    signatures: emitDiscrepancyObservation.Signatures;
  };
  apiName: 'emitDiscrepancyObservation';
  type: 'action';
  unsanitizedApiName: 'emit-discrepancy-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitDiscrepancyObservation: emitDiscrepancyObservation = {
  apiName: 'emitDiscrepancyObservation',
  type: 'action',
  unsanitizedApiName: 'emit-discrepancy-observation',
  osdkMetadata: $osdkMetadata,
};
