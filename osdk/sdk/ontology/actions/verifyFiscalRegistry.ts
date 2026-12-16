import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyFiscalRegistry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    jurisdictionLevel: {
      displayName: 'JurisdictionLevel';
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
    orgCode: {
      displayName: 'OrgCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryTimestamp: {
      displayName: 'RegistryTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taxClassification: {
      displayName: 'TaxClassification';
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
    verifiedFlag: {
      displayName: 'VerifiedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Cross-verifies a fiscal organization registry entry against the jp-fiscal-orgs and jp-local-taxes seed datasets.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionLevel: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly orgCode: ActionParam.PrimitiveType<'string'>;

    readonly registryTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taxClassification: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedFlag?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Cross-verifies a fiscal organization registry entry against the jp-fiscal-orgs and jp-local-taxes seed datasets.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyFiscalRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyFiscalRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Cross-verifies a fiscal organization registry entry against the jp-fiscal-orgs and jp-local-taxes seed datasets.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionLevel
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} orgCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [registryTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} taxClassification
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verifiedFlag]
 */
export interface verifyFiscalRegistry extends ActionDefinition<verifyFiscalRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyFiscalRegistry';
    description: 'Cross-verifies a fiscal organization registry entry against the jp-fiscal-orgs and jp-local-taxes seed datasets.';
    displayName: 'Verify Fiscal Registry Entry';
    modifiedEntities: {
      FiscalOrgRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyFiscalRegistry.ParamsDefinition;
    rid: 'ri.action.verify-fiscal-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-fiscal-registry';

    signatures: verifyFiscalRegistry.Signatures;
  };
  apiName: 'verifyFiscalRegistry';
  type: 'action';
  unsanitizedApiName: 'verify-fiscal-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyFiscalRegistry: verifyFiscalRegistry = {
  apiName: 'verifyFiscalRegistry',
  type: 'action',
  unsanitizedApiName: 'verify-fiscal-registry',
  osdkMetadata: $osdkMetadata,
};
