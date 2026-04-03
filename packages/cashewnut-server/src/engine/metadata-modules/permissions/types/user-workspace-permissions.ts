import { type ObjectsPermissions } from 'cashewnut-shared/types';
import { type PermissionFlagType } from 'cashewnut-shared/constants';

export type UserWorkspacePermissions = {
  permissionFlags: Record<PermissionFlagType, boolean>;
  objectsPermissions: ObjectsPermissions;
};
