import { isDefined } from 'cashewnut-shared/utils';

import { UserInputError } from 'src/engine/core-modules/graphql/utils/graphql-errors.util';
import {
  type CashewnutORMException,
  CashewnutORMExceptionCode,
} from 'src/engine/cashewnut-orm/exceptions/cashewnut-orm.exception';

interface DuplicateKeyErrorWithMetadata extends CashewnutORMException {
  conflictingRecordId?: string;
  conflictingObjectNameSingular?: string;
}

export const cashewnutORMGraphqlApiExceptionHandler = (
  error: CashewnutORMException,
) => {
  switch (error.code) {
    case CashewnutORMExceptionCode.DUPLICATE_ENTRY_DETECTED: {
      const duplicateKeyError: DuplicateKeyErrorWithMetadata = error;

      const extensions: Record<string, unknown> = {
        userFriendlyMessage: error.userFriendlyMessage,
        ...(isDefined(duplicateKeyError.conflictingRecordId) &&
        isDefined(duplicateKeyError.conflictingObjectNameSingular)
          ? {
              conflictingRecordId: duplicateKeyError.conflictingRecordId,
              conflictingObjectNameSingular:
                duplicateKeyError.conflictingObjectNameSingular,
            }
          : {}),
      };

      throw new UserInputError(error.message, extensions);
    }

    case CashewnutORMExceptionCode.INVALID_INPUT:
    case CashewnutORMExceptionCode.CONNECT_RECORD_NOT_FOUND:
    case CashewnutORMExceptionCode.CONNECT_NOT_ALLOWED:
    case CashewnutORMExceptionCode.CONNECT_UNIQUE_CONSTRAINT_ERROR:
    case CashewnutORMExceptionCode.RLS_VALIDATION_FAILED:
    case CashewnutORMExceptionCode.TOO_MANY_RECORDS_TO_UPDATE:
      throw new UserInputError(error.message, {
        userFriendlyMessage: error.userFriendlyMessage,
      });
    default: {
      throw error;
    }
  }
};
