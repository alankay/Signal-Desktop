// Copyright 2021 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import type { AttachmentType } from '../types/Attachment';

export async function deleteDraftAttachment(
  attachment: Pick<AttachmentType, 'screenshotPath' | 'path'>
): Promise<void> {
  if (attachment.screenshotPath) {
    await window.Spartann.Migrations.deleteDraftFile(attachment.screenshotPath);
  }
  if (attachment.path) {
    await window.Spartann.Migrations.deleteDraftFile(attachment.path);
  }
}
