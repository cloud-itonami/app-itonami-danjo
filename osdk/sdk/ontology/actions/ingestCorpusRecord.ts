import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestCorpusRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    corpusCategory: {
      displayName: 'CorpusCategory';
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
    ingestTimestamp: {
      displayName: 'IngestTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceUri: {
      displayName: 'SourceUri';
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
   * Ingest a new open-government corpus record from an IPFS-pinned source into the kotoba EAVT store.
   */
  export interface Params {
    readonly corpusCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceUri: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new open-government corpus record from an IPFS-pinned source into the kotoba EAVT store.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestCorpusRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestCorpusRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new open-government corpus record from an IPFS-pinned source into the kotoba EAVT store.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} corpusCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} sourceUri
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestCorpusRecord extends ActionDefinition<ingestCorpusRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestCorpusRecord';
    description: 'Ingest a new open-government corpus record from an IPFS-pinned source into the kotoba EAVT store.';
    displayName: 'Ingest Corpus Record';
    modifiedEntities: {
      GovCorpusRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestCorpusRecord.ParamsDefinition;
    rid: 'ri.action.ingest-corpus-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-corpus-record';

    signatures: ingestCorpusRecord.Signatures;
  };
  apiName: 'ingestCorpusRecord';
  type: 'action';
  unsanitizedApiName: 'ingest-corpus-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestCorpusRecord: ingestCorpusRecord = {
  apiName: 'ingestCorpusRecord',
  type: 'action',
  unsanitizedApiName: 'ingest-corpus-record',
  osdkMetadata: $osdkMetadata,
};
