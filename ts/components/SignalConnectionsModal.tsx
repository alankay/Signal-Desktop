// Copyright 2022 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import React from 'react';

import type { LocalizerType } from '../types/Util';
import { Button, ButtonVariant } from './Button';
import { Intl } from './Intl';
import { Modal } from './Modal';

export type PropsType = {
  i18n: LocalizerType;
  onClose: () => unknown;
};

export function SpartannConnectionsModal({
  i18n,
  onClose,
}: PropsType): JSX.Element {
  return (
    <Modal
      modalName="SpartannConnectionsModal"
      hasXButton
      i18n={i18n}
      onClose={onClose}
    >
      <div className="SpartannConnectionsModal">
        <i className="SpartannConnectionsModal__icon" />

        <div className="SpartannConnectionsModal__description">
          <Intl
            components={{
              connections: (
                <strong>{i18n('icu:SpartannConnectionsModal__title')}</strong>
              ),
            }}
            i18n={i18n}
            id="icu:SpartannConnectionsModal__header"
          />
        </div>

        <ul className="SpartannConnectionsModal__list">
          <li>{i18n('icu:SpartannConnectionsModal__bullet--1')}</li>
          <li>{i18n('icu:SpartannConnectionsModal__bullet--2')}</li>
          <li>{i18n('icu:SpartannConnectionsModal__bullet--3')}</li>
        </ul>

        <div className="SpartannConnectionsModal__description">
          {i18n('icu:SpartannConnectionsModal__footer')}
        </div>

        <div className="SpartannConnectionsModal__button">
          <Button onClick={onClose} variant={ButtonVariant.Primary}>
            {i18n('icu:Confirmation--confirm')}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
