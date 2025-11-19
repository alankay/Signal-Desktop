// Copyright 2023 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import './applyTheme';
import { setupI18n } from '../util/setupI18n';

document.body.classList.add(window.SpartannContext.OS.getClassName());
if (window.SpartannContext.OS.hasCustomTitleBar()) {
  document.body.classList.add('os-has-custom-titlebar');
}

export const i18n = setupI18n(
  window.SpartannContext.getI18nLocale(),
  window.SpartannContext.getI18nLocaleMessages()
);

window.i18n = i18n;
