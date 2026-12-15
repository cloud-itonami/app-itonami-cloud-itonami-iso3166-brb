import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCompanyRegistryStanding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualFilingDue: {
      displayName: 'AnnualFilingDue';
      multiplicity: false;
      nullable: true;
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    goodStanding: {
      displayName: 'GoodStanding';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incorporationDate: {
      displayName: 'IncorporationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    parishCode: {
      displayName: 'ParishCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredName: {
      displayName: 'RegisteredName';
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
   * Re-checks the good standing status of a company registry record against the latest registry filings and updates the record accordingly.
   */
  export interface Params {
    readonly annualFilingDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly goodStanding: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly parishCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-checks the good standing status of a company registry record against the latest registry filings and updates the record accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCompanyRegistryStanding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCompanyRegistryStanding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-checks the good standing status of a company registry record against the latest registry filings and updates the record accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [annualFilingDue]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} goodStanding
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incorporationDate
 * @param {ActionParam.PrimitiveType<"string">} [parishCode]
 * @param {ActionParam.PrimitiveType<"string">} registeredName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyCompanyRegistryStanding extends ActionDefinition<verifyCompanyRegistryStanding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCompanyRegistryStanding';
    description: 'Re-checks the good standing status of a company registry record against the latest registry filings and updates the record accordingly.';
    displayName: 'Verify Company Registry Standing';
    modifiedEntities: {
      CompanyRegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCompanyRegistryStanding.ParamsDefinition;
    rid: 'ri.action.verify-company-registry-standing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-company-registry-standing';

    signatures: verifyCompanyRegistryStanding.Signatures;
  };
  apiName: 'verifyCompanyRegistryStanding';
  type: 'action';
  unsanitizedApiName: 'verify-company-registry-standing';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCompanyRegistryStanding: verifyCompanyRegistryStanding = {
  apiName: 'verifyCompanyRegistryStanding',
  type: 'action',
  unsanitizedApiName: 'verify-company-registry-standing',
  osdkMetadata: $osdkMetadata,
};
