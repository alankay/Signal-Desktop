// Copyright 2023 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import React from 'react';
import { render } from 'react-dom';
import { DebugLogWindow } from '../../components/DebugLogWindow';
import { i18n } from '../sandboxedInit';
import { strictAssert } from '../../util/assert';

const { DebugLogWindowProps } = window.Spartann;

strictAssert(DebugLogWindowProps, 'window values not provided');

render(
  <DebugLogWindow
    hasCustomTitleBar={window.SpartannContext.OS.hasCustomTitleBar()}
    executeMenuRole={window.SpartannContext.executeMenuRole}
    closeWindow={() => window.SpartannContext.executeMenuRole('close')}
    downloadLog={DebugLogWindowProps.downloadLog}
    i18n={i18n}
    fetchLogs={DebugLogWindowProps.fetchLogs}
    uploadLogs={DebugLogWindowProps.uploadLogs}
  />,
  document.getElementById('app')
);
