// Copyright 2022 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

const CI_CONFIG = JSON.parse(process.env.Spartann_CI_CONFIG || '');

const config = require('./app/config').default;

config.util.extendDeep(config, CI_CONFIG);

require('./app/main');
