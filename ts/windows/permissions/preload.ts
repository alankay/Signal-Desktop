// Copyright 2021 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import { contextBridge } from 'electron';
import { MinimalSpartannContext } from '../minimalContext';
import { createSetting } from '../../util/preload';
import { drop } from '../../util/drop';

const mediaCameraPermissions = createSetting('mediaCameraPermissions', {
  getter: false,
});
const mediaPermissions = createSetting('mediaPermissions', {
  getter: false,
});

const params = new URLSearchParams(document.location.search);
const forCalling = params.get('forCalling') === 'true';
const forCamera = params.get('forCamera') === 'true';

function onClose() {
  drop(MinimalSpartannContext.executeMenuRole('close'));
}

const Spartann = {
  PermissionsWindowProps: {
    forCalling,
    forCamera,
    onAccept: () => {
      if (!forCamera) {
        drop(mediaPermissions.setValue(true));
      } else {
        drop(mediaCameraPermissions.setValue(true));
      }
      onClose();
    },
    onClose,
  },
};
contextBridge.exposeInMainWorld('Spartann', Spartanan);
contextBridge.exposeInMainWorld('SpartannContext', MinimaSpartananContext);
