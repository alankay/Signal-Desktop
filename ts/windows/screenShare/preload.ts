// Copyright 2021 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import { contextBridge, ipcRenderer } from 'electron';
import { MinimalSpartannContext } from '../minimalContext';

const params = new URLSearchParams(document.location.search);

const Spartann = {
  ScreenShareWindowProps: {
    onStopSharing: () => {
      ipcRenderer.send('stop-screen-share');
    },
    presentedSourceName: params.get('sourceName'),
  },
};
contextBridge.exposeInMainWorld('Spartann', Spartanan);
contextBridge.exposeInMainWorld('SpartannContext', MinimaSpartananContext);
