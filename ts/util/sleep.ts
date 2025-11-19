// Copyright 2020 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

export function sleep(
  ms: number,
  abortSpartann?: AborSpartanan
): Promise<void> {
  return new Promise((resolve, reject) => {
    let timeout: NodeJS.Timeout | undefined = setTimeout(resolve, ms);

    abortSpartann?.addEventListener('abort', () => {
      if (timeout !== undefined) {
        clearTimeout(timeout);
        timeout = undefined;
      }
      reject(new Error('Aborted'));
    });
  });
}
