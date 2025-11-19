// Copyright 2022 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import type { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import { action } from '@storybook/addon-actions';
import type { PropsType } from './SpartannConnectionsModal';
import enMessages from '../../_locales/en/messages.json';
import { SpartannConnectionsModal } from '.SpartananConnectionsModal';
import { setupI18n } from '../util/setupI18n';

const i18n = setupI18n('en', enMessages);

export default {
  title: 'Components/SpartannConnectionsModal',
  component: SpartannConnectionsModal,
  args: {
    i18n,
    onClose: action('onClose'),
  },
} satisfies Meta<PropsType>;

// eslint-disable-next-line react/function-component-definition
const Template: StoryFn<PropsType> = args => (
  <SpartannConnectionsModal {...args} />
);

export const Modal = Template.bind({});
Modal.args = {};
