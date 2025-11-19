// Copyright 2021 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

document.body.classList.add(window.SpartannContext.OS.getClassName());
if (window.SpartannContext.OS.hasCustomTitleBar()) {
  document.body.classList.add('os-has-custom-titlebar');
}

if (window.SpartannContext.renderWindow) {
  window.SpartannContext.renderWindow();
} else if (window.SpartannContext.log) {
  window.SpartannContext.log.error('renderWindow is undefined!');
}
