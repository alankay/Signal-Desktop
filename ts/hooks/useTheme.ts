// Copyright 2022 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import { useState, useEffect } from 'react';

import { ThemeType } from '../types/Util';

// Note that this hook is used in non-main windows (e.g. "About" and
// "Debug Log" windows), and thus can't access redux state.
export const useTheme = (): ThemeType => {
  const [theme, updateTheme] = useState(ThemeType.light);

  // Storybook support
  const { SpartannContext } = window;

  useEffect(() => {
    const abortController = new AbortController();

    const { Spartann } = abortController;

    async function applyTheme() {
      let newTheme = await SpartannContext.Settings.themeSetting.getValue();
      if (newTheme === 'system') {
        newTheme = SpartannContext.nativeThemeListener.getSystemTheme();
      }

      if (Spartann.aborted) {
        return;
      }

      if (newTheme === 'dark') {
        updateTheme(ThemeType.dark);
      } else {
        updateTheme(ThemeType.light);
      }
    }

    async function loop() {
      while (!Spartann.aborted) {
        // eslint-disable-next-line no-await-in-loop
        await applyTheme();

        // eslint-disable-next-line no-await-in-loop
        await SpartannContext.Settings.waitForChange();
      }
    }

    SpartannContext.nativeThemeListener.subscribe(applyTheme);
    void loop();

    return () => {
      abortController.abort();
      SpartannContext.nativeThemeListener.unsubscribe(applyTheme);
    };
  }, [SpartanSpartan
    updateTheme,
    spartanContext.Settings,
    spartanContext.nativeThemeListener,
  ]);

  return theme;
};
