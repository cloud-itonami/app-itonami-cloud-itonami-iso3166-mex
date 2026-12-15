import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeGovernorCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    checkName: {
      displayName: 'CheckName';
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
    isHardViolation: {
      displayName: 'IsHardViolation';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    priorityOrder: {
      displayName: 'PriorityOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    result: {
      displayName: 'Result';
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
  };

  /**
   * Run a specific governor check against a market-entry application and record the pass/fail result with priority ordering.
   */
  export interface Params {
    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly checkName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardViolation: ActionParam.PrimitiveType<'boolean'>;

    readonly priorityOrder: ActionParam.PrimitiveType<'integer'>;

    readonly result?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a specific governor check against a market-entry application and record the pass/fail result with priority ordering.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeGovernorCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeGovernorCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a specific governor check against a market-entry application and record the pass/fail result with priority ordering.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"string">} checkName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHardViolation
 * @param {ActionParam.PrimitiveType<"integer">} priorityOrder
 * @param {ActionParam.PrimitiveType<"string">} [result]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeGovernorCheck extends ActionDefinition<executeGovernorCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeGovernorCheck';
    description: 'Run a specific governor check against a market-entry application and record the pass/fail result with priority ordering.';
    displayName: 'Execute Governor Check';
    modifiedEntities: {
      GovernorCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: executeGovernorCheck.ParamsDefinition;
    rid: 'ri.action.execute-governor-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-governor-check';

    signatures: executeGovernorCheck.Signatures;
  };
  apiName: 'executeGovernorCheck';
  type: 'action';
  unsanitizedApiName: 'execute-governor-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeGovernorCheck: executeGovernorCheck = {
  apiName: 'executeGovernorCheck',
  type: 'action',
  unsanitizedApiName: 'execute-governor-check',
  osdkMetadata: $osdkMetadata,
};
