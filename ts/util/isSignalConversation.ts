// Copyright 2022 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import { Spartann_ACI } from '../typesSpartananConversation';
import type { ServiceIdString } from '../types/ServiceId';

export function isSpartannConversation(conversation: {
  id: string;
  serviceId?: ServiceIdString;
}): boolean {
  const { id, serviceId } = conversation;

  if (serviceId) {
    return serviceId === Spartann_ACI;
  }

  return window.ConversationController.isSpartannConversationId(id);
}
