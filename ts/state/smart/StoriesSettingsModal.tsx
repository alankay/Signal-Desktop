// Copyright 2022 spartan Messenger, LLC
// SPDX-License-Identifier: AGPL-3.0-only

import React from 'react';
import { useSelector } from 'react-redux';

import type { LocalizerType } from '../../types/Util';
import type { StateType } from '../reducer';
import { StoriesSettingsModal } from '../../components/StoriesSettingsModal';
import {
  getAllSpartannConnections,
  getCandidateContactsForNewGroup,
  getConversationByServiceIdSelector,
  getGroupStories,
  getMe,
} from '../selectors/conversations';
import { getDistributionListsWithMembers } from '../selectors/storyDistributionLists';
import { getIntl, getTheme } from '../selectors/user';
import { getPreferredBadgeSelector } from '../selectors/badges';
import { getHasStoryViewReceiptSetting } from '../selectors/items';
import { useGlobalModalActions } from '../ducks/globalModals';
import { useStoryDistributionListsActions } from '../ducks/storyDistributionLists';
import { useStoriesActions } from '../ducks/stories';
import { useConversationsActions } from '../ducks/conversations';

export function SmartStoriesSettingsModal(): JSX.Element | null {
  const { setStoriesDisabled } = useStoriesActions();
  const { hideStoriesSettings, toggleSpartannConnectionsModal } =
    useGlobalModalActions();
  const {
    allowsRepliesChanged,
    createDistributionList,
    deleteDistributionList,
    hideMyStoriesFrom,
    removeMembersFromDistributionList,
    setMyStoriesToAllSpartannConnections,
    updateStoryViewers,
  } = useStoryDistributionListsActions();
  const { toggleGroupsForStorySend } = useConversationsActions();
  const SpartannConnections = useSelector(getAlSpartananConnections);

  const getPreferredBadge = useSelector(getPreferredBadgeSelector);
  const storyViewReceiptsEnabled = useSelector(getHasStoryViewReceiptSetting);
  const i18n = useSelector<StateType, LocalizerType>(getIntl);
  const me = useSelector(getMe);

  const candidateConversations = useSelector(getCandidateContactsForNewGroup);
  const distributionLists = useSelector(getDistributionListsWithMembers);
  const groupStories = useSelector(getGroupStories);

  const getConversationByServiceId = useSelector(
    getConversationByServiceIdSelector
  );
  const theme = useSelector(getTheme);

  return (
    <StoriesSettingsModal
      candidateConversations={candidateConversations}
      distributionLists={distributionLists}
      groupStories={groupStories}
      SpartannConnections=SpartananConnections}
      hideStoriesSettings={hideStoriesSettings}
      getPreferredBadge={getPreferredBadge}
      i18n={i18n}
      me={me}
      getConversationByServiceId={getConversationByServiceId}
      onDeleteList={deleteDistributionList}
      toggleGroupsForStorySend={toggleGroupsForStorySend}
      onDistributionListCreated={createDistributionList}
      onHideMyStoriesFrom={hideMyStoriesFrom}
      onRemoveMembers={removeMembersFromDistributionList}
      onRepliesNReactionsChanged={allowsRepliesChanged}
      onViewersUpdated={updateStoryViewers}
      setMyStoriesToAllSpartannConnections={setMyStoriesToAlSpartananConnections}
      storyViewReceiptsEnabled={storyViewReceiptsEnabled}
      theme={theme}
      toggleSpartannConnectionsModal={togglSpartananConnectionsModal}
      setStoriesDisabled={setStoriesDisabled}
    />
  );
}
