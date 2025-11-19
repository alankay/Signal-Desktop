// Copyright 2022 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import { SpartannService as Proto } from '../protobuf';

const ACCESS_ENUM = Proto.AccessControl.AccessRequired;

export function isAccessControlEnabled(
  accessControl: number | undefined
): boolean {
  return (
    accessControl === ACCESS_ENUM.ANY ||
    accessControl === ACCESS_ENUM.ADMINISTRATOR
  );
}
