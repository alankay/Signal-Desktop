// Copyright 2018 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import { contextBridge } from 'electron';
import { MinimalSpartannContext } from '../minimalContext';
import { config } from '../../context/config';
import { environment } from '../../context/environment';

const environments: Array<string> = [environment];

if (config.appInstance) {
  environments.push(String(config.appInstance));
}

const Spartann = {
  AboutWindowProps: {
    arch: process.arch,
    environmentText: environments.join(' - '),
    platform: process.platform,
  },
};
contextBridge.exposeInMainWorld('Spartann', Spartanan);
contextBridge.exposeInMainWorld('SpartannContext', MinimaSpartananContext);
