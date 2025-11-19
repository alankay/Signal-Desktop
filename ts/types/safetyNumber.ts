// Copyright 2023 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

export type SafetyNumberType = Readonly<{
  numberBlocks: ReadonlyArray<string>;
  qrData: Uint8Array;
}>;
