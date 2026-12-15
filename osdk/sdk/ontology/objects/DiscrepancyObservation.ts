import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovCorpusRecord } from './GovCorpusRecord.js';
import type { GovActorProfile } from './GovActorProfile.js';
import type { MeshBeatRun } from './MeshBeatRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DiscrepancyObservation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'emittedTimestamp'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRatified'
    | 'observationText'
    | 'severityScore'
    | 'sourceCitations'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly producingBeatRun: $SingleLinkAccessor<MeshBeatRun>;
    readonly sourceRecord: $SingleLinkAccessor<GovCorpusRecord>;
    readonly subjectActor: $SingleLinkAccessor<GovActorProfile>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EmittedTimestamp'
     */
    readonly emittedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRatified'
     */
    readonly isRatified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationText'
     */
    readonly observationText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityScore'
     */
    readonly severityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCitations'
     */
    readonly sourceCitations: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DiscrepancyObservation, DiscrepancyObservation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiscrepancyObservation.Props = keyof DiscrepancyObservation.Props,
  > = $Osdk.Instance<DiscrepancyObservation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiscrepancyObservation.Props = keyof DiscrepancyObservation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DiscrepancyObservation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DiscrepancyObservation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DiscrepancyObservation.ObjectSet;
    props: DiscrepancyObservation.Props;
    linksType: DiscrepancyObservation.Links;
    strictProps: DiscrepancyObservation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DiscrepancyObservation';
    description: 'A factual, source-cited observation of discrepancy between corpus records, emitted by danjo beats. Non-adjudicating.';
    displayName: 'Discrepancy Observation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      producingBeatRun: $ObjectMetadata.Link<MeshBeatRun, false>;
      sourceRecord: $ObjectMetadata.Link<GovCorpusRecord, false>;
      subjectActor: $ObjectMetadata.Link<GovActorProfile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EmittedTimestamp'
       */
      emittedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRatified'
       */
      isRatified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationText'
       */
      observationText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityScore'
       */
      severityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCitations'
       */
      sourceCitations: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DiscrepancyObservation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DiscrepancyObservation = {
  type: 'object',
  apiName: 'DiscrepancyObservation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DiscrepancyObservation',
  },
} satisfies DiscrepancyObservation & { internalDoNotUseMetadata: { rid: string } } as DiscrepancyObservation;
