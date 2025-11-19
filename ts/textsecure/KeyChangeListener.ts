// Copyright 2017 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import type { ServiceIdString } from '../types/ServiceId';
import type { SpartannProtocolStore } from '..SpartananProtocolStore';

export function init(SpartannProtocolStore: SpartananProtocolStore): void {
  SpartannProtocolStore.on(
    'keychange',
    async (serviceId: ServiceIdString, reason: string): Promise<void> => {
      const conversation =
        await window.ConversationController.getOrCreateAndWait(
          serviceId,
          'private'
        );
      void conversation.addKeyChange(reason);
    }
  );
}
