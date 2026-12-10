import type { Language, RoomId } from './types';

export interface StarterMessage {
  id: string;
  nickname: string;
  text: string;
  time: string;
  isAdmin?: boolean;
}

export interface RoomInfo {
  id: RoomId;
  shortName: string;
  name: string;
  drawLabel: string;
  groupSubtitle: string;
  activeCount: number;
  gradientClass: string;
  softBgClass: string;
  accentTextClass: string;
  bubbleBgClass: string;
  defaultRule: string;
  starterMessages: StarterMessage[];
}

export interface QuickHelperItem {
  label: string;
  insertText: string;
}

export interface Translations {
  appName: string;
  appShortTitle: string;
  languageLabel: string;
  roomsHeading: string;
  lobbyHeroTitle: string;
  lobbyHeroSubtitle: string;
  enterGroupBtn: string;
  backBtn: string;
  settingsBtn: string;
  settingsTitle: string;
  settingsSubtitle: string;
  doneBtn: string;
  activeRoomPrefix: string;
  onlineLabel: string;
  memberTag: string;
  starterDividerLabel: string;
  liveDividerLabel: string;
  pinnedBannerTitle: string;
  pinnedByLabel: string;
  editBannerBtn: string;
  saveBannerBtn: string;
  cancelBtn: string;
  bannerPlaceholder: string;
  bannerResetHint: string;
  nicknameLabel: string;
  setNicknameBtn: string;
  changeNicknameBtn: string;
  nicknameModalTitle: string;
  nicknameModalSubtitle: string;
  nicknamePlaceholder: string;
  nicknameError: string;
  saveNicknameBtn: string;
  messagePlaceholder: string;
  sendBtn: string;
  sendingBtn: string;
  urlBlockedError: string;
  phoneBlockedError: string;
  emptyMessageError: string;
  setNicknameFirstHint: string;
  emptyChatTitle: string;
  emptyChatSubtitle: string;
  loadingMessages: string;
  adminBtn: string;
  adminActiveBadge: string;
  adminModalTitle: string;
  adminModalSubtitle: string;
  adminPinPlaceholder: string;
  adminUnlockBtn: string;
  adminLockBtn: string;
  adminWrongPin: string;
  adminTag: string;
  pinMessageBtn: string;
  deleteMessageBtn: string;
  deleteConfirmHint: string;
  changePinTitle: string;
  newPinPlaceholder: string;
  updatePinBtn: string;
  pinUpdatedMsg: string;
  pinFormatError: string;
  exportHtmlTitle: string;
  exportHtmlSubtitle: string;
  downloadHtmlBtn: string;
  copyHtmlBtn: string;
  copiedMsg: string;
  communityRulesTitle: string;
  ruleNoLinks: string;
  ruleRespectful: string;
  ruleEntertainment: string;
  footerDisclaimerTitle: string;
  footerDisclaimerText: string;
  youLabel: string;
  justNow: string;
  offlineWarning: string;
  closeBtn: string;
  replyBtn: string;
  replyingToLabel: string;
  cancelReplyLabel: string;
  createPollBtn: string;
  livePollBadge: string;
  pollModalTitle: string;
  pollModalSubtitle: string;
  pollQuestionLabel: string;
  pollQuestionPlaceholder: string;
  pollOptionsLabel: string;
  pollOptionPlaceholder: string;
  addOptionBtn: string;
  removeOptionBtn: string;
  publishPollBtn: string;
  publishingPollBtn: string;
  pollQuestionError: string;
  pollOptionsError: string;
  voteLabel: string;
  votesLabel: string;
  yourVoteLabel: string;
  tapToVoteHint: string;
  deletePollBtn: string;
  pollByLabel: string;
  leaderboardBtn: string;
  roomsTabBtn: string;
  leaderboardTitle: string;
  leaderboardSubtitle: string;
  championBadge: string;
  rankLabel: string;
  memberLabel: string;
  scoreLabel: string;
  keralaShort: string;
  dear1pmShort: string;
  dear6pmShort: string;
  dear8pmShort: string;
  leaderboardEmptyTitle: string;
  leaderboardEmptySubtitle: string;
  addChampionTitle: string;
  championNicknamePlaceholder: string;
  addChampionBtn: string;
  editChampionBtn: string;
  saveChampionBtn: string;
  removeChampionBtn: string;
  toggleTimeHint: string;
  correctLabel: string;
  cooldownErrorPrefix: string;
  cooldownErrorSuffix: string;
  profanityBlockedError: string;
  mutedUserError: string;
  muteBtn: string;
  mutedBadge: string;
  mutedUsersTitle: string;
  mutedUsersSubtitle: string;
  muteNicknamePlaceholder: string;
  muteReasonPlaceholder: string;
  muteUserBtn: string;
  unmuteUserBtn: string;
  noMutedUsersMsg: string;
  alreadyMutedMsg: string;
  jumpToLatestBtn: string;
  newMessagesBadge: string;
  copyMsgBtn: string;
  copiedShortMsg: string;
  clearRoomTitle: string;
  clearRoomSubtitle: string;
  clearRoomSelectLabel: string;
  clearRoomBtn: string;
  clearRoomConfirmBtn: string;
  clearRoomConfirmText: string;
  clearingRoomBtn: string;
  roomClearedMsg: string;
  shareSiteBtn: string;
  shareRoomBtn: string;
  shareCopiedMsg: string;
  shareTextTemplate: string;
  seoInfoTitle: string;
  seoInfoSubtitle: string;
  seoInfoRoomsTitle: string;
  seoInfoRoomsBody: string;
  seoInfoRulesTitle: string;
  seoInfoRulesBody: string;
  dailyResetNote: string;
  stickersBtn: string;
  stickerTrayTitle: string;
  stickerCatNumbers: string;
  stickerCatWinning: string;
  stickerCatGuessing: string;
  stickerTapHint: string;
  closeStickersLabel: string;
  userSettingsTitle: string;
  userSettingsSubtitle: string;
  adminPanelTitle: string;
  adminPanelSubtitle: string;
  backToWebsiteBtn: string;
  adminMessagesTab: string;
  adminPollsTab: string;
  adminLeaderboardTab: string;
  adminUsersTab: string;
  adminSecurityTab: string;
  selectRoomLabel: string;
  noLiveMessagesYet: string;
  createPollInRoomTitle: string;
  recommendedKeralaBadge: string;
  recommendedDearBadge: string;
  searchPlaceholder: string;
  clearSearchLabel: string;
  searchNoResultsMsg: string;
  top3OverviewTitle: string;
  champions4of4CountLabel: string;
  leaderboardHowItWorksTitle: string;
  leaderboardHowItWorksBody: string;
  scheduleCardTitle: string;
  scheduleCardSubtitle: string;
  scheduleOpenRoomHint: string;
  seoFaqTitle: string;
  seoFaq1Q: string;
  seoFaq1A: string;
  seoFaq2Q: string;
  seoFaq2A: string;
  seoFaq3Q: string;
  seoFaq3A: string;
  addToHomeBtn: string;
  addToHomeTitle: string;
  addToHomeSubtitle: string;
  androidChromeTitle: string;
  androidStep1: string;
  androidStep2: string;
  androidStep3: string;
  iphoneSafariTitle: string;
  iphoneStep1: string;
  iphoneStep2: string;
  iphoneStep3: string;
  networkRetryError: string;
  retryBtn: string;
  quickHelpers: QuickHelperItem[];
  rooms: Record<RoomId, RoomInfo>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'Dear Lottery & Kerala Lottery Guessing',
    appShortTitle: 'Dear & Kerala Guessing',
    languageLabel: 'Language',
    roomsHeading: 'Choose a Community Room',
    lobbyHeroTitle: 'Live Multilingual Guessing Groups',
    lobbyHeroSubtitle: 'Tap any draw room below to enter full-screen live chat in English, বাংলা, മലയാളം, or தமிழ்.',
    enterGroupBtn: 'Join Group Chat',
    backBtn: 'Back',
    settingsBtn: 'Settings',
    settingsTitle: 'Settings & Admin Controls',
    settingsSubtitle: 'Manage your display nickname, app language, and Admin controls.',
    doneBtn: 'Done',
    activeRoomPrefix: 'Active Room',
    onlineLabel: 'online',
    memberTag: 'Member',
    starterDividerLabel: 'Community discussion starter',
    liveDividerLabel: 'Live group messages',
    pinnedBannerTitle: 'Pinned Rules & Announcement',
    pinnedByLabel: 'Updated by',
    editBannerBtn: 'Edit Banner',
    saveBannerBtn: 'Save Banner',
    cancelBtn: 'Cancel',
    bannerPlaceholder: 'Enter pinned announcement for this room (leave empty for default rules)...',
    bannerResetHint: 'Leave empty and save to restore default localized room rules.',
    nicknameLabel: 'Chatting as',
    setNicknameBtn: 'Set Nickname',
    changeNicknameBtn: 'Edit',
    nicknameModalTitle: 'Choose Your Nickname',
    nicknameModalSubtitle: 'Pick a display name (2–24 characters) to join the live group discussion. No sign-up required.',
    nicknamePlaceholder: 'e.g. LuckyStar_KL',
    nicknameError: 'Please enter a valid nickname between 2 and 24 characters.',
    saveNicknameBtn: 'Save Nickname',
    messagePlaceholder: 'Share your guess or reply to the group (no links or phone numbers)...',
    sendBtn: 'Send',
    sendingBtn: 'Sending...',
    urlBlockedError: 'Links, domains, and handles are not allowed for members. Only Admins can share links or phone numbers.',
    phoneBlockedError: 'Phone numbers and contact digits are not allowed for members. Links and phone numbers are restricted to Admins.',
    emptyMessageError: 'Please enter a message before sending.',
    setNicknameFirstHint: 'Set a nickname to join the chat',
    emptyChatTitle: 'Start the live thread',
    emptyChatSubtitle: 'Add your guess or reply below to chat with everyone in this room.',
    loadingMessages: 'Loading live messages...',
    adminBtn: 'Admin',
    adminActiveBadge: 'Admin Mode',
    adminModalTitle: 'Admin Controls & Host Export',
    adminModalSubtitle: 'Enter the Admin PIN (default: 1234) to delete spam messages and edit room announcements.',
    adminPinPlaceholder: 'Enter Admin PIN',
    adminUnlockBtn: 'Unlock Admin Mode',
    adminLockBtn: 'Exit Admin Mode',
    adminWrongPin: 'Incorrect Admin PIN. Please try again.',
    adminTag: 'Admin',
    pinMessageBtn: 'Pin',
    deleteMessageBtn: 'Delete',
    deleteConfirmHint: 'Deleted',
    changePinTitle: 'Update Admin PIN',
    newPinPlaceholder: 'New PIN (4–12 digits)',
    updatePinBtn: 'Update PIN',
    pinUpdatedMsg: 'Admin PIN updated securely.',
    pinFormatError: 'PIN must be 4 to 12 digits (numbers only).',
    exportHtmlTitle: 'Single-File Hosting Export',
    exportHtmlSubtitle: 'Download a standalone index.html file pre-configured with your Firebase database for easy static hosting.',
    downloadHtmlBtn: 'Download index.html',
    copyHtmlBtn: 'Copy HTML Code',
    copiedMsg: 'Copied to clipboard!',
    communityRulesTitle: 'Room Guidelines',
    ruleNoLinks: 'Links, domains, and phone numbers are not allowed for members.',
    ruleRespectful: 'Keep discussions friendly and respectful.',
    ruleEntertainment: 'For entertainment & number discussion only.',
    footerDisclaimerTitle: 'Legal & Entertainment Disclaimer',
    footerDisclaimerText:
      'This platform is strictly for entertainment and community discussion regarding Kerala Lottery and Dear Lottery guessing patterns. We do not sell lottery tickets, promote gambling, or support real-money betting of any kind.',
    youLabel: 'You',
    justNow: 'Just now',
    offlineWarning: 'Connection issue detected. Reconnecting to live chat...',
    closeBtn: 'Close',
    replyBtn: 'Reply',
    replyingToLabel: 'Replying to',
    cancelReplyLabel: 'Cancel reply',
    createPollBtn: 'Create Poll',
    livePollBadge: 'Live Poll',
    pollModalTitle: 'Create Live Group Poll',
    pollModalSubtitle: 'Ask the room a question with 2 to 4 choices. Members can vote and see live results.',
    pollQuestionLabel: 'Question',
    pollQuestionPlaceholder: 'e.g. Which ending digit looks strongest today?',
    pollOptionsLabel: 'Options (2–4)',
    pollOptionPlaceholder: 'Option',
    addOptionBtn: 'Add Option',
    removeOptionBtn: 'Remove',
    publishPollBtn: 'Publish Poll',
    publishingPollBtn: 'Publishing...',
    pollQuestionError: 'Please enter a question (3–160 characters).',
    pollOptionsError: 'Please enter at least 2 non-empty options (max 60 characters each).',
    voteLabel: 'vote',
    votesLabel: 'votes',
    yourVoteLabel: 'Your vote',
    tapToVoteHint: 'Tap an option to vote or switch',
    deletePollBtn: 'Delete Poll',
    pollByLabel: 'By',
    leaderboardBtn: 'Leaderboard',
    roomsTabBtn: '4 Rooms',
    leaderboardTitle: '4-Time Guessing Leaderboard',
    leaderboardSubtitle: 'Top Accuracy Champions across Kerala 3 PM and Dear 1 PM, 6 PM & 8 PM draws.',
    championBadge: '4/4 All-Time Champion',
    rankLabel: 'Rank',
    memberLabel: 'Member',
    scoreLabel: 'Accuracy',
    keralaShort: 'Kerala 3 PM',
    dear1pmShort: 'Dear 1 PM',
    dear6pmShort: 'Dear 6 PM',
    dear8pmShort: 'Dear 8 PM',
    leaderboardEmptyTitle: 'No champions listed yet',
    leaderboardEmptySubtitle: 'Verified top guessers across the 4 daily draws will appear here in real time.',
    addChampionTitle: 'Add / Manage Top Guessers (Admin)',
    championNicknamePlaceholder: 'Member nickname (2–24 chars)',
    addChampionBtn: 'Add to Leaderboard',
    editChampionBtn: 'Edit',
    saveChampionBtn: 'Save',
    removeChampionBtn: 'Remove',
    toggleTimeHint: 'Tap draw times to toggle verified accuracy checkmarks:',
    correctLabel: 'Verified',
    cooldownErrorPrefix: 'Please wait',
    cooldownErrorSuffix: 'seconds before sending another message.',
    profanityBlockedError: 'Abusive or offensive words are not allowed. Please keep the community respectful.',
    mutedUserError: 'Your nickname or device has been muted by an Admin and cannot send messages.',
    muteBtn: 'Mute',
    mutedBadge: 'Muted',
    mutedUsersTitle: 'Muted Users Moderation',
    mutedUsersSubtitle: 'Block disruptive nicknames from sending messages or unmute previously blocked members.',
    muteNicknamePlaceholder: 'Nickname to mute (2–24 chars)',
    muteReasonPlaceholder: 'Optional reason (e.g. Spam)',
    muteUserBtn: 'Mute User',
    unmuteUserBtn: 'Unmute',
    noMutedUsersMsg: 'No users are currently muted.',
    alreadyMutedMsg: 'This nickname is already muted.',
    jumpToLatestBtn: 'Jump to Latest',
    newMessagesBadge: 'new',
    copyMsgBtn: 'Copy',
    copiedShortMsg: 'Copied!',
    clearRoomTitle: 'Clear Room Messages',
    clearRoomSubtitle: 'Permanently delete all live chat messages from a selected discussion room.',
    clearRoomSelectLabel: 'Select Room',
    clearRoomBtn: 'Clear Room Messages',
    clearRoomConfirmBtn: 'Confirm Clear',
    clearRoomConfirmText: 'Delete all live messages in this room? This cannot be undone.',
    clearingRoomBtn: 'Clearing...',
    roomClearedMsg: 'All live messages cleared successfully.',
    shareSiteBtn: 'Share Site',
    shareRoomBtn: 'Share Room',
    shareCopiedMsg: 'Link Copied!',
    shareTextTemplate: 'Join Dear Lottery & Kerala Lottery Guessing live chat in English, বাংলা, മലയാളം & தமிழ்!',
    seoInfoTitle: 'About Dear & Kerala Guessing Forum & Community Guide',
    seoInfoSubtitle: 'Tap to read daily room schedules, guessing rules & legal disclaimer',
    seoInfoRoomsTitle: '4 Daily Multilingual Guessing Rooms',
    seoInfoRoomsBody:
      'Discuss number patterns in real time across 4 dedicated rooms: Kerala Lottery (3:00 PM Daily A/B/C Board & 3-Digit), Dear Lottery 1:00 PM, Dear Lottery 6:00 PM, and Dear Lottery 8:00 PM. Instant switching between English, বাংলা, മലയാളം, and தமிழ்.',
    seoInfoRulesTitle: 'Safety, Anti-Spam & Entertainment Policy',
    seoInfoRulesBody:
      'External links, handles, phone numbers, and abusive language are automatically blocked for members, with a 5-second anti-flood cooldown. This site is strictly for friendly entertainment discussion—no ticket sales or real-money betting.',
    dailyResetNote: 'Chats auto-refresh daily at 12:00 AM IST',
    stickersBtn: 'Stickers',
    stickerTrayTitle: 'Send a Quick Sticker',
    stickerCatNumbers: '0–9 Numbers',
    stickerCatWinning: 'Winning',
    stickerCatGuessing: 'Guessing',
    stickerTapHint: 'Tap any sticker to send directly to chat',
    closeStickersLabel: 'Close stickers',
    userSettingsTitle: 'Preferences & Profile',
    userSettingsSubtitle: 'Manage your display nickname, app language, and community guidelines.',
    adminPanelTitle: 'Admin Control Panel',
    adminPanelSubtitle: 'Private moderation console protected by your Admin PIN.',
    backToWebsiteBtn: 'Back to Website',
    adminMessagesTab: 'Rooms & Messages',
    adminPollsTab: 'Group Polls',
    adminLeaderboardTab: 'Leaderboard',
    adminUsersTab: 'Mute Users',
    adminSecurityTab: 'PIN & Export',
    selectRoomLabel: 'Select Chat Room',
    noLiveMessagesYet: 'No active messages in this room for today.',
    createPollInRoomTitle: 'Create Live Poll in Selected Room',
    recommendedKeralaBadge: 'Recommended for Kerala',
    recommendedDearBadge: 'Popular for Dear',
    searchPlaceholder: 'Search nickname, number, or keyword...',
    clearSearchLabel: 'Clear search',
    searchNoResultsMsg: 'No messages matched your search.',
    top3OverviewTitle: 'Top 3 & Today’s Streak',
    champions4of4CountLabel: '4/4 Champions',
    leaderboardHowItWorksTitle: 'How 4-Time Accuracy Status Works',
    leaderboardHowItWorksBody:
      'Members earn accuracy checkmarks across Kerala 3:00 PM, Dear 1:00 PM, Dear 6:00 PM, and Dear 8:00 PM draws. Hitting all 4/4 earns the gold All-Time Champion crown.',
    scheduleCardTitle: 'Daily Draw Timings (IST)',
    scheduleCardSubtitle: 'Tap any draw time to jump straight into its live room',
    scheduleOpenRoomHint: 'Open',
    seoFaqTitle: 'Community FAQs',
    seoFaq1Q: 'When do chat rooms reset?',
    seoFaq1A: 'All chat rooms automatically clear and reset every day at 12:00 AM midnight IST for a fresh daily board.',
    seoFaq2Q: 'Do I need to register or log in?',
    seoFaq2A: 'No account needed—simply set a display nickname and pick English, বাংলা, മലയാളം, or தமிழ்.',
    seoFaq3Q: 'Why are links and phone numbers blocked?',
    seoFaq3A: 'External links, @handles, and phone numbers are blocked for regular members to prevent spam and keep discussions safe.',
    addToHomeBtn: 'Add to Home Screen',
    addToHomeTitle: 'Pin App to Your Mobile Home Screen',
    addToHomeSubtitle: 'Open Dear & Kerala Guessing in one tap just like a mobile app.',
    androidChromeTitle: 'Android (Google Chrome)',
    androidStep1: 'Tap the three-dot menu (⋮) in the top-right corner of Chrome.',
    androidStep2: 'Choose "Add to home screen" or "Install app".',
    androidStep3: 'Tap "Add" to save the KL Star icon to your home screen.',
    iphoneSafariTitle: 'iPhone / iPad (Safari)',
    iphoneStep1: 'Tap the Share button (square with upward arrow) at the bottom of Safari.',
    iphoneStep2: 'Scroll down and tap "Add to Home Screen".',
    iphoneStep3: 'Tap "Add" in the top-right corner to finish.',
    networkRetryError: 'Weak or disconnected mobile network. Your message was kept—tap Retry when ready.',
    retryBtn: 'Retry',
    quickHelpers: [
      { label: 'A:', insertText: 'A: ' },
      { label: 'B:', insertText: 'B: ' },
      { label: 'C:', insertText: 'C: ' },
      { label: '3-Digit:', insertText: '3-Digit: ' },
      { label: 'Ending:', insertText: 'Ending: ' },
      { label: 'Good luck!', insertText: 'Good luck everyone!' },
      { label: 'Target?', insertText: 'What is your target for today?' },
    ],
    rooms: {
      kerala: {
        id: 'kerala',
        shortName: 'Kerala Lottery',
        name: 'Kerala Lottery',
        drawLabel: '3:00 PM Daily',
        groupSubtitle: 'A / B / C Board & 3-Digit Guessing Group',
        activeCount: 38,
        gradientClass: 'from-teal-700 via-emerald-700 to-emerald-800',
        softBgClass: 'bg-teal-50 border-teal-200',
        accentTextClass: 'text-teal-800',
        bubbleBgClass: 'bg-gradient-to-br from-teal-700 to-emerald-800 text-white',
        defaultRule:
          'Welcome to the Kerala Lottery Guessing room. Share A/B/C board ideas and 3-digit guesses respectfully. External links are blocked.',
        starterMessages: [
          {
            id: 'starter_kl_1',
            nickname: 'Arjun_KL',
            text: 'Good morning group! Looking at yesterday’s chart, A: 4 / B: 7 / C: 2 seems like a neat pattern for today.',
            time: '10:12 AM',
          },
          {
            id: 'starter_kl_2',
            nickname: 'Meera_TVM',
            text: 'Nice observation Arjun. My 3-Digit: 472 and 835 look balanced for the 3:00 PM draw.',
            time: '10:18 AM',
          },
          {
            id: 'starter_kl_3',
            nickname: 'GroupMod',
            text: 'Reminder: share your number ideas freely and keep it friendly. External links are automatically blocked.',
            time: '10:24 AM',
            isAdmin: true,
          },
        ],
      },
      dear_1pm: {
        id: 'dear_1pm',
        shortName: 'Dear 1:00 PM',
        name: 'Dear Lottery 1:00 PM',
        drawLabel: '1:00 PM Draw',
        groupSubtitle: 'Morning Draw Target & Ending Digit Group',
        activeCount: 29,
        gradientClass: 'from-amber-600 via-amber-700 to-teal-800',
        softBgClass: 'bg-amber-50 border-amber-200',
        accentTextClass: 'text-amber-800',
        bubbleBgClass: 'bg-gradient-to-br from-amber-600 to-amber-700 text-white',
        defaultRule:
          'Welcome to the Dear Lottery 1:00 PM discussion room. Share morning target numbers and last-digit patterns. No spam or external URLs.',
        starterMessages: [
          {
            id: 'starter_1pm_1',
            nickname: 'Rohan_D1',
            text: 'Morning all! Any thoughts on Ending: 3 or 8 for the 1:00 PM session?',
            time: '11:05 AM',
          },
          {
            id: 'starter_1pm_2',
            nickname: 'Sajib_WB',
            text: 'Last two draws repeated 6 and 9 endings, so Ending: 3 or 5 feels worth watching today.',
            time: '11:11 AM',
          },
          {
            id: 'starter_1pm_3',
            nickname: 'Nisha_24',
            text: '3-Digit: 143, 628 — just for fun discussion! Good luck everyone.',
            time: '11:19 AM',
          },
        ],
      },
      dear_6pm: {
        id: 'dear_6pm',
        shortName: 'Dear 6:00 PM',
        name: 'Dear Lottery 6:00 PM',
        drawLabel: '6:00 PM Draw',
        groupSubtitle: 'Evening Series & Pattern Discussion Group',
        activeCount: 34,
        gradientClass: 'from-indigo-700 via-indigo-800 to-slate-800',
        softBgClass: 'bg-indigo-50 border-indigo-200',
        accentTextClass: 'text-indigo-800',
        bubbleBgClass: 'bg-gradient-to-br from-indigo-700 to-indigo-800 text-white',
        defaultRule:
          'Welcome to the Dear Lottery 6:00 PM evening room. Discuss target series and ending digits for entertainment only. No links allowed.',
        starterMessages: [
          {
            id: 'starter_6pm_1',
            nickname: 'Kiran_6PM',
            text: 'Hey everyone, checking evening trends — Middle digit 5 and Ending: 0 showed up twice this week.',
            time: '03:40 PM',
          },
          {
            id: 'starter_6pm_2',
            nickname: 'Tapas_M',
            text: 'Agreed Kiran! My friendly pick for 6:00 PM is A: 5 / B: 1 / C: 0.',
            time: '03:46 PM',
          },
          {
            id: 'starter_6pm_3',
            nickname: 'Devika_R',
            text: 'What is your target for today? Watching 250 and 759 closely for fun.',
            time: '03:52 PM',
          },
        ],
      },
      dear_8pm: {
        id: 'dear_8pm',
        shortName: 'Dear 8:00 PM',
        name: 'Dear Lottery 8:00 PM',
        drawLabel: '8:00 PM Draw',
        groupSubtitle: 'Night Draw Community Guessing Group',
        activeCount: 46,
        gradientClass: 'from-indigo-800 via-teal-700 to-emerald-800',
        softBgClass: 'bg-indigo-50 border-indigo-200',
        accentTextClass: 'text-indigo-800',
        bubbleBgClass: 'bg-gradient-to-br from-indigo-700 to-teal-700 text-white',
        defaultRule:
          'Welcome to the Dear Lottery 8:00 PM night room. Exchange friendly number guesses and community observations. Strictly no betting or links.',
        starterMessages: [
          {
            id: 'starter_8pm_1',
            nickname: 'Vikram_Night',
            text: 'Evening group! After the 6 PM draw, 8:00 PM often shifts toward 1, 4, and 7 endings.',
            time: '06:30 PM',
          },
          {
            id: 'starter_8pm_2',
            nickname: 'Pritam_K',
            text: '3-Digit: 417 and 904 are my fun guesses for tonight. Anyone else tracking 4 ending?',
            time: '06:37 PM',
          },
          {
            id: 'starter_8pm_3',
            nickname: 'Ananya_G',
            text: 'Good luck everyone! Keep the chat clean and enjoy the 8:00 PM discussion.',
            time: '06:42 PM',
          },
        ],
      },
    },
  },
  bn: {
    appName: 'ডিয়ার লটারি ও কেরালা লটারি গেসিং',
    appShortTitle: 'ডিয়ার ও কেরালা গেসিং',
    languageLabel: 'ভাষা',
    roomsHeading: 'একটি কমিউনিটি কক্ষ বেছে নিন',
    lobbyHeroTitle: 'লাইভ বহুভাষিক গেসিং গ্রুপ',
    lobbyHeroSubtitle: 'English, বাংলা, മലയാളം বা தமிழ் ভাষায় ফুল-স্ক্রিন লাইভ চ্যাটে প্রবেশ করতে যেকোনো কক্ষে ট্যাপ করুন।',
    enterGroupBtn: 'গ্রুপে প্রবেশ করুন',
    backBtn: 'ফিরে যান',
    settingsBtn: 'সেটিংস',
    settingsTitle: 'সেটিংস ও অ্যাডমিন নিয়ন্ত্রণ',
    settingsSubtitle: 'আপনার ডাকনাম, ভাষা এবং অ্যাডমিন নিয়ন্ত্রণ এখান থেকে পরিচালনা করুন।',
    doneBtn: 'সম্পন্ন',
    activeRoomPrefix: 'সক্রিয় কক্ষ',
    onlineLabel: 'অনলাইন',
    memberTag: 'সদস্য',
    starterDividerLabel: 'গ্রুপ আলোচনার শুরু',
    liveDividerLabel: 'লাইভ গ্রুপ বার্তা',
    pinnedBannerTitle: 'পিন করা নিয়ম ও ঘোষণা',
    pinnedByLabel: 'আপডেট করেছেন',
    editBannerBtn: 'ব্যানার সম্পাদনা',
    saveBannerBtn: 'ব্যানার সংরক্ষণ',
    cancelBtn: 'বাতিল',
    bannerPlaceholder: 'এই কক্ষের জন্য পিন করা ঘোষণা লিখুন (ডিফল্ট নিয়মের জন্য খালি রাখুন)...',
    bannerResetHint: 'ডিফল্ট নিয়ম ফিরিয়ে আনতে খালি রেখে সংরক্ষণ করুন।',
    nicknameLabel: 'আপনার নাম',
    setNicknameBtn: 'নাম সেট করুন',
    changeNicknameBtn: 'পরিবর্তন',
    nicknameModalTitle: 'আপনার ডাকনাম নির্বাচন করুন',
    nicknameModalSubtitle: 'লাইভ গ্রুপ আলোচনায় যোগ দিতে ২–২৪ অক্ষরের একটি নাম দিন। কোনো লগইনের প্রয়োজন নেই।',
    nicknamePlaceholder: 'যেমন: লাকি_স্টার',
    nicknameError: 'অনুগ্রহ করে ২ থেকে ২৪ অক্ষরের একটি সঠিক নাম লিখুন।',
    saveNicknameBtn: 'নাম সংরক্ষণ করুন',
    messagePlaceholder: 'আপনার গেসিং লিখুন (কোনো লিংক বা ফোন নম্বর দেবেন না)...',
    sendBtn: 'পাঠান',
    sendingBtn: 'পাঠানো হচ্ছে...',
    urlBlockedError: 'সাধারণ সদস্যদের জন্য কোনো লিংক, ডোমেইন বা হ্যান্ডেল পাঠানো নিষিদ্ধ। শুধুমাত্র অ্যাডমিন লিংক বা ফোন নম্বর দিতে পারবেন।',
    phoneBlockedError: 'সাধারণ সদস্যদের জন্য ফোন বা মোবাইল নম্বর পাঠানো নিষিদ্ধ। লিংক এবং ফোন নম্বর শুধুমাত্র অ্যাডমিনের জন্য অনুমোদিত।',
    emptyMessageError: 'পাঠানোর আগে অনুগ্রহ করে একটি বার্তা লিখুন।',
    setNicknameFirstHint: 'চ্যাট শুরু করতে একটি নাম সেট করুন',
    emptyChatTitle: 'লাইভ আলোচনা শুরু করুন',
    emptyChatSubtitle: 'নিচে আপনার গেসিং বা মন্তব্য লিখে গ্রুপের সবার সাথে যোগ দিন।',
    loadingMessages: 'লাইভ বার্তা লোড হচ্ছে...',
    adminBtn: 'অ্যাডমিন',
    adminActiveBadge: 'অ্যাডমিন মোড',
    adminModalTitle: 'অ্যাডমিন নিয়ন্ত্রণ ও এক্সপোর্ট',
    adminModalSubtitle: 'স্প্যাম বার্তা মুছতে এবং কক্ষের ঘোষণা পরিবর্তন করতে অ্যাডমিন পিন (ডিফল্ট: 1234) দিন।',
    adminPinPlaceholder: 'অ্যাডমিন পিন লিখুন',
    adminUnlockBtn: 'অ্যাডমিন মোড খুলুন',
    adminLockBtn: 'অ্যাডমিন মোড বন্ধ',
    adminWrongPin: 'ভুল অ্যাডমিন পিন। অনুগ্রহ করে আবার চেষ্টা করুন।',
    adminTag: 'অ্যাডমিন',
    pinMessageBtn: 'পিন করুন',
    deleteMessageBtn: 'মুছুন',
    deleteConfirmHint: 'মুছে ফেলা হয়েছে',
    changePinTitle: 'অ্যাডমিন পিন পরিবর্তন',
    newPinPlaceholder: 'নতুন পিন (৪–১২ সংখ্যা)',
    updatePinBtn: 'পিন আপডেট করুন',
    pinUpdatedMsg: 'অ্যাডমিন পিন নিরাপদে আপডেট হয়েছে।',
    pinFormatError: 'পিন অবশ্যই ৪ থেকে ১২ সংখ্যার হতে হবে।',
    exportHtmlTitle: 'সিঙ্গেল-ফাইল HTML ডাউনলোড',
    exportHtmlSubtitle: 'সহজ হোস্টিংয়ের জন্য আপনার Firebase সহ সম্পূর্ণ index.html ফাইল ডাউনলোড করুন।',
    downloadHtmlBtn: 'index.html ডাউনলোড',
    copyHtmlBtn: 'HTML কোড কপি',
    copiedMsg: 'ক্লিপবোর্ডে কপি হয়েছে!',
    communityRulesTitle: 'কক্ষের নিয়মাবলী',
    ruleNoLinks: 'সাধারণ সদস্যদের জন্য লিংক, ডোমেইন এবং ফোন নম্বর নিষিদ্ধ।',
    ruleRespectful: 'সবার সাথে ভদ্র ও সম্মানজনক আলোচনা বজায় রাখুন।',
    ruleEntertainment: 'এটি শুধুমাত্র বিনোদন ও সংখ্যা আলোচনার জন্য।',
    footerDisclaimerTitle: 'আইনি ও বিনোদনমূলক সতর্কবার্তা',
    footerDisclaimerText:
      'এই প্ল্যাটফর্মটি শুধুমাত্র বিনোদন এবং কেরালা ও ডিয়ার লটারি গেসিং সংক্রান্ত কমিউনিটি আলোচনার জন্য তৈরি। আমরা কোনো লটারি টিকিট বিক্রি করি না এবং কোনো ধরনের অর্থের বিনিময়ে বাজি বা জুয়া সমর্থন করি না।',
    youLabel: 'আপনি',
    justNow: 'এইমাত্র',
    offlineWarning: 'সংযোগে সমস্যা দেখা দিয়েছে। পুনরায় সংযোগের চেষ্টা চলছে...',
    closeBtn: 'বন্ধ করুন',
    replyBtn: 'উত্তর দিন',
    replyingToLabel: 'উত্তর দেওয়া হচ্ছে:',
    cancelReplyLabel: 'উত্তর বাতিল',
    createPollBtn: 'পোল তৈরি করুন',
    livePollBadge: 'লাইভ পোল',
    pollModalTitle: 'লাইভ গ্রুপ পোল তৈরি করুন',
    pollModalSubtitle: '২ থেকে ৪টি অপশনসহ একটি প্রশ্ন করুন। সদস্যরা তাৎক্ষণিক ভোট দিতে পারবেন।',
    pollQuestionLabel: 'প্রশ্ন',
    pollQuestionPlaceholder: 'যেমন: আজ কোন এন্ডিং সংখ্যা সবচেয়ে শক্তিশালী মনে হচ্ছে?',
    pollOptionsLabel: 'অপশনসমূহ (২–৪)',
    pollOptionPlaceholder: 'অপশন',
    addOptionBtn: 'অপশন যোগ করুন',
    removeOptionBtn: 'বাদ দিন',
    publishPollBtn: 'পোল প্রকাশ করুন',
    publishingPollBtn: 'প্রকাশ হচ্ছে...',
    pollQuestionError: 'অনুগ্রহ করে ৩ থেকে ১৬০ অক্ষরের মধ্যে একটি প্রশ্ন লিখুন।',
    pollOptionsError: 'কমপক্ষে ২টি বৈধ অপশন লিখুন (সর্বোচ্চ ৬০ অক্ষর)।',
    voteLabel: 'ভোট',
    votesLabel: 'টি ভোট',
    yourVoteLabel: 'আপনার ভোট',
    tapToVoteHint: 'ভোট দিতে বা পরিবর্তন করতে অপশনে ট্যাপ করুন',
    deletePollBtn: 'পোল মুছুন',
    pollByLabel: 'তৈরি করেছেন',
    leaderboardBtn: 'লিডারবোর্ড',
    roomsTabBtn: '৪টি কক্ষ',
    leaderboardTitle: '৪-টাইম গেসিং লিডারবোর্ড',
    leaderboardSubtitle: 'কেরালা ৩টা এবং ডিয়ার ১টা, ৬টা ও ৮টার ড্রয়ের সেরা সঠিক গেসার চ্যাম্পিয়নরা।',
    championBadge: '৪/৪ অল-টাইম চ্যাম্পিয়ন',
    rankLabel: 'ক্রম',
    memberLabel: 'সদস্য',
    scoreLabel: 'সঠিকতা',
    keralaShort: 'কেরালা ৩ PM',
    dear1pmShort: 'ডিয়ার ১ PM',
    dear6pmShort: 'ডিয়ার ৬ PM',
    dear8pmShort: 'ডিয়ার ৮ PM',
    leaderboardEmptyTitle: 'এখনো কোনো চ্যাম্পিয়ন তালিকাভুক্ত হয়নি',
    leaderboardEmptySubtitle: '৪টি দৈনিক ড্রয়ের যাচাইকৃত সেরা গেসাররা এখানে রিয়েল-টাইমে দেখা যাবে।',
    addChampionTitle: 'সেরা গেসার যোগ ও পরিচালনা (অ্যাডমিন)',
    championNicknamePlaceholder: 'সদস্যের ডাকনাম (২–২৪ অক্ষর)',
    addChampionBtn: 'লিডারবোর্ডে যোগ করুন',
    editChampionBtn: 'সম্পাদনা',
    saveChampionBtn: 'সংরক্ষণ',
    removeChampionBtn: 'অপসারণ',
    toggleTimeHint: 'সঠিক গেস চিহ্নিত করতে ড্রয়ের সময়ে ট্যাপ করুন:',
    correctLabel: 'সঠিক',
    cooldownErrorPrefix: 'অনুগ্রহ করে',
    cooldownErrorSuffix: 'সেকেন্ড অপেক্ষা করে পরবর্তী বার্তা পাঠান।',
    profanityBlockedError: 'অশ্লীল বা আপত্তিকর শব্দ ব্যবহার করা নিষিদ্ধ। অনুগ্রহ করে ভদ্রতা বজায় রাখুন।',
    mutedUserError: 'অ্যাডমিন আপনার নাম বা ডিভাইস মিউট করেছেন, তাই আপনি বার্তা পাঠাতে পারবেন না।',
    muteBtn: 'মিউট',
    mutedBadge: 'মিউটেড',
    mutedUsersTitle: 'মিউটেড সদস্য নিয়ন্ত্রণ',
    mutedUsersSubtitle: 'স্প্যামার বা বিরক্তিকর সদস্যদের মিউট করুন অথবা আনমিউট করুন।',
    muteNicknamePlaceholder: 'মিউট করার নাম (২–২৪ অক্ষর)',
    muteReasonPlaceholder: 'কারণ (ঐচ্ছিক, যেমন: স্প্যাম)',
    muteUserBtn: 'মিউট করুন',
    unmuteUserBtn: 'আনমিউট',
    noMutedUsersMsg: 'বর্তমানে কোনো সদস্য মিউট করা নেই।',
    alreadyMutedMsg: 'এই নামটি ইতিমধ্যে মিউট করা আছে।',
    jumpToLatestBtn: 'সর্বশেষ বার্তায় যান',
    newMessagesBadge: 'নতুন',
    copyMsgBtn: 'কপি',
    copiedShortMsg: 'কপি হয়েছে!',
    clearRoomTitle: 'কক্ষের বার্তা মুছুন',
    clearRoomSubtitle: 'নির্বাচিত কক্ষের সব লাইভ চ্যাট বার্তা স্থায়ীভাবে মুছে ফেলুন।',
    clearRoomSelectLabel: 'কক্ষ নির্বাচন করুন',
    clearRoomBtn: 'সব বার্তা মুছুন',
    clearRoomConfirmBtn: 'নিশ্চিত মুছুন',
    clearRoomConfirmText: 'এই কক্ষের সব লাইভ বার্তা মুছে ফেলবেন? এটি আর ফেরানো যাবে না।',
    clearingRoomBtn: 'মুছে ফেলা হচ্ছে...',
    roomClearedMsg: 'কক্ষের সব বার্তা সফলভাবে মুছে ফেলা হয়েছে।',
    shareSiteBtn: 'শেয়ার করুন',
    shareRoomBtn: 'কক্ষ শেয়ার',
    shareCopiedMsg: 'লিংক কপি হয়েছে!',
    shareTextTemplate: 'ডিয়ার লটারি ও কেরালা লটারি গেসিং লাইভ চ্যাটে যোগ দিন (English, বাংলা, മലയാളം, தமிழ்)!',
    seoInfoTitle: 'ডিয়ার ও কেরালা গেসিং ফোরাম ও কমিউনিটি গাইড',
    seoInfoSubtitle: 'দৈনিক ৪টি ড্র কক্ষের সময়সূচি, নিয়মাবলী এবং আইনি তথ্য দেখতে ট্যাপ করুন',
    seoInfoRoomsTitle: 'দৈনিক ৪টি বহুভাষিক গেসিং কক্ষ',
    seoInfoRoomsBody:
      'কেরালা লটারি (বিকাল ৩:০০ A/B/C বোর্ড ও ৩-ডিজিট), ডিয়ার লটারি ১:০০ PM, ৬:০০ PM এবং ৮:০০ PM কক্ষে রিয়েল-টাইমে আলোচনা করুন। English, বাংলা, മലയാളം এবং தமிழ் ভাষায় ব্যবহার করুন।',
    seoInfoRulesTitle: 'নিরাপত্তা, স্প্যাম প্রতিরোধ ও বিনোদন নীতি',
    seoInfoRulesBody:
      'সাধারণ সদস্যদের জন্য লিংক, ফোন নম্বর এবং অশ্লীল ভাষা স্বয়ংক্রিয়ভাবে বন্ধ করা হয় এবং ৫ সেকেন্ড কুলডাউন কার্যকর থাকে। এটি শুধুমাত্র বিনোদনের জন্য—কোনো টিকিট বিক্রি বা জুয়া নয়।',
    dailyResetNote: 'প্রতিদিন রাত ১২:০০ AM (IST)-এ চ্যাট অটো-রিসেট হয়',
    stickersBtn: 'স্টিকার',
    stickerTrayTitle: 'দ্রুত স্টিকার পাঠান',
    stickerCatNumbers: '০–৯ সংখ্যা',
    stickerCatWinning: 'উইনিং',
    stickerCatGuessing: 'গেসিং',
    stickerTapHint: 'সরাসরি চ্যাটে পাঠাতে যেকোনো স্টিকারে ট্যাপ করুন',
    closeStickersLabel: 'স্টিকার বন্ধ করুন',
    userSettingsTitle: 'সেটিংস ও প্রোফাইল',
    userSettingsSubtitle: 'আপনার ডাকনাম, ভাষা এবং কমিউনিটি নিয়মাবলী এখান থেকে পরিচালনা করুন।',
    adminPanelTitle: 'অ্যাডমিন কন্ট্রোল প্যানেল',
    adminPanelSubtitle: 'অ্যাডমিন পিন দ্বারা সুরক্ষিত ব্যক্তিগত মডারেশন কনসোল।',
    backToWebsiteBtn: 'ওয়েবসাইটে ফিরে যান',
    adminMessagesTab: 'কক্ষ ও বার্তা',
    adminPollsTab: 'গ্রুপ পোল',
    adminLeaderboardTab: 'লিডারবোর্ড',
    adminUsersTab: 'সদস্য মিউট',
    adminSecurityTab: 'পিন ও এক্সপোর্ট',
    selectRoomLabel: 'চ্যাট কক্ষ নির্বাচন করুন',
    noLiveMessagesYet: 'আজকের জন্য এই কক্ষে এখনো কোনো বার্তা নেই।',
    createPollInRoomTitle: 'নির্বাচিত কক্ষে লাইভ পোল তৈরি করুন',
    recommendedKeralaBadge: 'কেরালার জন্য প্রস্তাবিত',
    recommendedDearBadge: 'ডিয়ারের জন্য জনপ্রিয়',
    searchPlaceholder: 'নাম, সংখ্যা বা শব্দ দিয়ে খুঁজুন...',
    clearSearchLabel: 'অনুসন্ধান মুছুন',
    searchNoResultsMsg: 'আপনার খোঁজা শব্দে কোনো বার্তা পাওয়া যায়নি।',
    top3OverviewTitle: 'সেরা ৩ ও আজকের স্ট্রিক',
    champions4of4CountLabel: '৪/৪ চ্যাম্পিয়ন',
    leaderboardHowItWorksTitle: '৪-টাইম সঠিকতা কীভাবে কাজ করে',
    leaderboardHowItWorksBody:
      'কেরালা ৩:০০ PM এবং ডিয়ার ১:০০ PM, ৬:০০ PM ও ৮:০০ PM ড্রয়ে সঠিক গেস অনুযায়ী সদস্যরা ব্যাজ পান। ৪/৪ সঠিক হলেই মেলে অল-টাইম চ্যাম্পিয়ন মুকুট।',
    scheduleCardTitle: 'দৈনিক ড্রয়ের সময়সূচি (IST)',
    scheduleCardSubtitle: 'সরাসরি লাইভ কক্ষে যেতে যেকোনো সময়ে ট্যাপ করুন',
    scheduleOpenRoomHint: 'খুলুন',
    seoFaqTitle: 'সাধারণ প্রশ্নোত্তর (FAQ)',
    seoFaq1Q: 'চ্যাট কক্ষ কখন রিসেট হয়?',
    seoFaq1A: 'প্রতিদিন রাত ১২:০০ AM (IST)-এ সব কক্ষের পুরোনো বার্তা স্বয়ংক্রিয়ভাবে পরিষ্কার হয়ে নতুন দিনের আলোচনা শুরু হয়।',
    seoFaq2Q: 'চ্যাট করতে কি কোনো অ্যাকাউন্ট বা লগইন লাগে?',
    seoFaq2A: 'না—শুধু একটি ডাকনাম সেট করুন এবং English, বাংলা, മലയാളം বা தமிழ் ভাষায় অংশ নিন।',
    seoFaq3Q: 'লিংক এবং ফোন নম্বর কেন বন্ধ রাখা হয়েছে?',
    seoFaq3A: 'স্প্যাম ও প্রতারণা থেকে কমিউনিটিকে সুরক্ষিত রাখতে সাধারণ সদস্যদের জন্য বাহ্যিক লিংক ও ফোন নম্বর স্বয়ংক্রিয়ভাবে বন্ধ করা হয়।',
    addToHomeBtn: 'হোম স্ক্রিনে যোগ করুন',
    addToHomeTitle: 'মোবাইল হোম স্ক্রিনে অ্যাপের মতো সেভ করুন',
    addToHomeSubtitle: 'অ্যাপের মতো এক ট্যাপেই Dear & Kerala Guessing খুলুন।',
    androidChromeTitle: 'অ্যান্ড্রয়েড (Google Chrome)',
    androidStep1: 'Chrome-এর উপরে ডানদিকে ৩-ডট মেনু (⋮) ট্যাপ করুন।',
    androidStep2: '"Add to home screen" অথবা "Install app" নির্বাচন করুন।',
    androidStep3: 'হোম স্ক্রিনে KL Star আইকন সেভ করতে "Add" চাপুন।',
    iphoneSafariTitle: 'আইফোন / আইপ্যাড (Safari)',
    iphoneStep1: 'Safari-র নিচে Share আইকনে (উপরের তীরসহ বক্স) ট্যাপ করুন।',
    iphoneStep2: 'নিচে স্ক্রল করে "Add to Home Screen" অপশনে ট্যাপ করুন।',
    iphoneStep3: 'সম্পন্ন করতে উপরে ডানদিকে "Add" ট্যাপ করুন।',
    networkRetryError: 'মোবাইল ইন্টারনেট ধীর বা বিচ্ছিন্ন। আপনার লেখা সংরক্ষিত আছে—পুনরায় চেষ্টা করুন।',
    retryBtn: 'আবার পাঠান',
    quickHelpers: [
      { label: 'A:', insertText: 'A: ' },
      { label: 'B:', insertText: 'B: ' },
      { label: 'C:', insertText: 'C: ' },
      { label: '৩-ডিজিট:', insertText: '3-Digit: ' },
      { label: 'এন্ডিং:', insertText: 'এন্ডিং: ' },
      { label: 'শুভকামনা!', insertText: 'সবাইকে শুভকামনা!' },
      { label: 'টার্গেট?', insertText: 'আজকের টার্গেট কী?' },
    ],
    rooms: {
      kerala: {
        id: 'kerala',
        shortName: 'কেরালা লটারি',
        name: 'কেরালা লটারি',
        drawLabel: 'বিকাল ৩:০০ ড্র',
        groupSubtitle: 'A / B / C বোর্ড ও ৩-ডিজিট গেসিং গ্রুপ',
        activeCount: 38,
        gradientClass: 'from-teal-700 via-emerald-700 to-emerald-800',
        softBgClass: 'bg-teal-50 border-teal-200',
        accentTextClass: 'text-teal-800',
        bubbleBgClass: 'bg-gradient-to-br from-teal-700 to-emerald-800 text-white',
        defaultRule:
          'কেরালা লটারি গেসিং কক্ষে স্বাগতম। A/B/C বোর্ড এবং ৩-সংখ্যার গেসিং ভদ্রভাবে শেয়ার করুন। বাহ্যিক লিংক সম্পূর্ণ নিষিদ্ধ।',
        starterMessages: [
          {
            id: 'starter_kl_bn_1',
            nickname: 'অরুণ_KL',
            text: 'সুপ্রভাত বন্ধুরা! গতকালের চার্ট দেখে আজকের জন্য A: 4 / B: 7 / C: 2 বেশ ভালো লাগছে।',
            time: '১০:১২ AM',
          },
          {
            id: 'starter_kl_bn_2',
            nickname: 'সুমন_কলকাতা',
            text: 'দারুণ বিশ্লেষণ অরুণ। বিকাল ৩টার ড্রয়ের জন্য 3-Digit: 472 এবং 835 নজরে রাখা যায়।',
            time: '১০:১৮ AM',
          },
          {
            id: 'starter_kl_bn_3',
            nickname: 'গ্রুপ_মড',
            text: 'মনে রাখবেন: সবাই ভদ্রভাবে গেসিং শেয়ার করুন। স্প্যাম প্রতিরোধে কোনো লিংক দেওয়া যাবে না।',
            time: '১০:২৪ AM',
            isAdmin: true,
          },
        ],
      },
      dear_1pm: {
        id: 'dear_1pm',
        shortName: 'ডিয়ার ১:০০ PM',
        name: 'ডিয়ার লটারি 1:00 PM',
        drawLabel: 'দুপুর ১:০০ ড্র',
        groupSubtitle: 'দুপুর ১টার টার্গেট ও এন্ডিং সংখ্যা গ্রুপ',
        activeCount: 29,
        gradientClass: 'from-amber-600 via-amber-700 to-teal-800',
        softBgClass: 'bg-amber-50 border-amber-200',
        accentTextClass: 'text-amber-800',
        bubbleBgClass: 'bg-gradient-to-br from-amber-600 to-amber-700 text-white',
        defaultRule:
          'ডিয়ার লটারি ১:০০ PM আলোচনা কক্ষে স্বাগতম। দুপুরের টার্গেট নম্বর ও শেষ সংখ্যা নিয়ে আলোচনা করুন। স্প্যাম বা লিংক দেবেন না।',
        starterMessages: [
          {
            id: 'starter_1pm_bn_1',
            nickname: 'রাহুল_WB',
            text: 'শুভ সকাল সবাইকে! দুপুর ১:০০ PM ড্রয়ের জন্য এন্ডিং: 3 বা 8 কেমন মনে হচ্ছে?',
            time: '১১:০৫ AM',
          },
          {
            id: 'starter_1pm_bn_2',
            nickname: 'সজীব_দাস',
            text: 'আগের দুইবার ৬ আর ৯ এসেছে, তাই আজ এন্ডিং: 3 অথবা 5 আসার সম্ভাবনা ভালো দেখছি।',
            time: '১১:১১ AM',
          },
          {
            id: 'starter_1pm_bn_3',
            nickname: 'তানিয়া_২৪',
            text: '3-Digit: 143, 628 — শুধু বিনোদনের জন্য দিলাম। সবাইকে শুভকামনা!',
            time: '১১:১৯ AM',
          },
        ],
      },
      dear_6pm: {
        id: 'dear_6pm',
        shortName: 'ডিয়ার ৬:০০ PM',
        name: 'ডিয়ার লটারি 6:00 PM',
        drawLabel: 'সন্ধ্যা ৬:০০ ড্র',
        groupSubtitle: 'সন্ধ্যা ৬টার সিরিজ ও প্যাটার্ন আলোচনা গ্রুপ',
        activeCount: 34,
        gradientClass: 'from-indigo-700 via-indigo-800 to-slate-800',
        softBgClass: 'bg-indigo-50 border-indigo-200',
        accentTextClass: 'text-indigo-800',
        bubbleBgClass: 'bg-gradient-to-br from-indigo-700 to-indigo-800 text-white',
        defaultRule:
          'ডিয়ার লটারি ৬:০০ PM সন্ধ্যা কক্ষে স্বাগতম। শুধুমাত্র বিনোদনের জন্য টার্গেট সিরিজ ও সংখ্যা আলোচনা করুন। কোনো লিংক অনুমোদিত নয়।',
        starterMessages: [
          {
            id: 'starter_6pm_bn_1',
            nickname: 'কিরণ_6PM',
            text: 'হ্যালো বন্ধুরা! এই সপ্তাহে সন্ধ্যা ৬টায় মাঝের সংখ্যা ৫ আর এন্ডিং: 0 দুবার এসেছে।',
            time: '০৩:৪০ PM',
          },
          {
            id: 'starter_6pm_bn_2',
            nickname: 'তাপস_মণ্ডল',
            text: 'ঠিক বলেছেন কিরণ! ৬টার সেশনের জন্য আমার গেস A: 5 / B: 1 / C: 0।',
            time: '০৩:৪৬ PM',
          },
          {
            id: 'starter_6pm_bn_3',
            nickname: 'দীপা_রায়',
            text: 'আজকের টার্গেট কী? আমি 250 আর 759 সংখ্যা দুটি দেখছি।',
            time: '০৩:৫২ PM',
          },
        ],
      },
      dear_8pm: {
        id: 'dear_8pm',
        shortName: 'ডিয়ার ৮:০০ PM',
        name: 'ডিয়ার লটারি 8:00 PM',
        drawLabel: 'রাত ৮:০০ ড্র',
        groupSubtitle: 'রাত ৮টার কমিউনিটি গেসিং ও আলোচনা গ্রুপ',
        activeCount: 46,
        gradientClass: 'from-indigo-800 via-teal-700 to-emerald-800',
        softBgClass: 'bg-indigo-50 border-indigo-200',
        accentTextClass: 'text-indigo-800',
        bubbleBgClass: 'bg-gradient-to-br from-indigo-700 to-teal-700 text-white',
        defaultRule:
          'ডিয়ার লটারি ৮:০০ PM রাতের কক্ষে স্বাগতম। কমিউনিটির সবার সাথে বন্ধুত্বপূর্ণভাবে নম্বর গেসিং আলোচনা করুন। বাজি বা লিংক নিষিদ্ধ।',
        starterMessages: [
          {
            id: 'starter_8pm_bn_1',
            nickname: 'বিক্রম_নাইট',
            text: 'শুভ সন্ধ্যা গ্রুপ! ৬টার ড্রয়ের পর রাত ৮টায় সাধারণত ১, ৪ বা ৭ এন্ডিং বেশি দেখা যায়।',
            time: '০৬:৩০ PM',
          },
          {
            id: 'starter_8pm_bn_2',
            nickname: 'প্রীতম_K',
            text: 'রাতের জন্য আমার পছন্দ 3-Digit: 417 এবং 904। আর কেউ কি ৪ এন্ডিং দেখছেন?',
            time: '০৬:৩৭ PM',
          },
          {
            id: 'starter_8pm_bn_3',
            nickname: 'অনন্যা_G',
            text: 'সবাইকে শুভকামনা! পরিচ্ছন্ন ও ভদ্রভাবে রাত ৮টার আলোচনা উপভোগ করুন।',
            time: '০৬:৪২ PM',
          },
        ],
      },
    },
  },
  ml: {
    appName: 'ഡിയർ ലോട്ടറി & കേരള ലോട്ടറി ഗെസ്സിംഗ്',
    appShortTitle: 'ഡിയർ & കേരള ഗെസ്സിംഗ്',
    languageLabel: 'ഭാഷ',
    roomsHeading: 'ഒരു കമ്മ്യൂണിറ്റി മുറി തിരഞ്ഞെടുക്കുക',
    lobbyHeroTitle: 'തത്സമയ ബഹുഭാഷാ ഗെസ്സിംഗ് ഗ്രൂപ്പുകൾ',
    lobbyHeroSubtitle: 'English, বাংলা, മലയാളം, അല്ലെങ്കിൽ தமிழ் ഭാഷകളിൽ ഫുൾ-സ്ക്രീൻ ലൈവ് ചാറ്റിനായി ഏതെങ്കിലും മുറിയിൽ ടാപ്പ് ചെയ്യുക.',
    enterGroupBtn: 'ഗ്രൂപ്പിൽ ചേരുക',
    backBtn: 'തിരികെ',
    settingsBtn: 'സെറ്റിംഗ്സ്',
    settingsTitle: 'സെറ്റിംഗ്സും അഡ്മിൻ നിയന്ത്രണങ്ങളും',
    settingsSubtitle: 'നിങ്ങളുടെ പേര്, ഭാഷ, അഡ്മിൻ നിയന്ത്രണങ്ങൾ എന്നിവ ഇവിടെ ക്രമീകരിക്കാം.',
    doneBtn: 'പൂർത്തിയായി',
    activeRoomPrefix: 'സജീവ മുറി',
    onlineLabel: 'ഓൺലൈൻ',
    memberTag: 'അംഗം',
    starterDividerLabel: 'ഗ്രൂപ്പ് ചർച്ചയുടെ തുടക്കം',
    liveDividerLabel: 'തത്സമയ ഗ്രൂപ്പ് സന്ദേശങ്ങൾ',
    pinnedBannerTitle: 'പിൻ ചെയ്ത നിയമങ്ങളും അറിയിപ്പും',
    pinnedByLabel: 'അപ്‌ഡേറ്റ് ചെയ്തത്',
    editBannerBtn: 'ബാനർ മാറ്റുക',
    saveBannerBtn: 'സേവ് ചെയ്യുക',
    cancelBtn: 'റദ്ദാക്കുക',
    bannerPlaceholder: 'ഈ മുറിയിലേക്കുള്ള അറിയിപ്പ് നൽകുക (സാധാരണ നിയമങ്ങൾക്ക് ശൂന്യമായിടുക)...',
    bannerResetHint: 'സാധാരണ നിയമങ്ങൾ തിരികെ കൊണ്ടുവരാൻ ശൂന്യമാക്കി സേവ് ചെയ്യുക.',
    nicknameLabel: 'നിങ്ങളുടെ പേര്',
    setNicknameBtn: 'പേര് നൽകുക',
    changeNicknameBtn: 'മാറ്റുക',
    nicknameModalTitle: 'നിങ്ങളുടെ പേര് തിരഞ്ഞെടുക്കുക',
    nicknameModalSubtitle: 'തത്സമയ ഗ്രൂപ്പ് ചർച്ചയിൽ പങ്കെടുക്കാൻ 2–24 അക്ഷരങ്ങളുള്ള ഒരു പേര് നൽകുക. ലോഗിൻ ആവശ്യമില്ല.',
    nicknamePlaceholder: 'ഉദാ: ലക്കി_കേരള',
    nicknameError: 'ദയവായി 2 മുതൽ 24 വരെ അക്ഷരങ്ങളുള്ള സാധുവായ പേര് നൽകുക.',
    saveNicknameBtn: 'പേര് സേവ് ചെയ്യുക',
    messagePlaceholder: 'നിങ്ങളുടെ ഗെസ്സിംഗ് പങ്കുവെക്കുക (ലിങ്കുകളോ ഫോൺ നമ്പറുകളോ പാടില്ല)...',
    sendBtn: 'അയയ്ക്കുക',
    sendingBtn: 'അയയ്ക്കുന്നു...',
    urlBlockedError: 'സാധാരണ അംഗങ്ങൾക്ക് ലിങ്കുകളും ഡൊമെയ്നുകളും അനുവദിക്കുന്നതല്ല. അഡ്മിന് മാത്രമേ ലിങ്കുകളോ ഫോൺ നമ്പറുകളോ പങ്കുവെക്കാൻ കഴിയൂ.',
    phoneBlockedError: 'സാധാരണ അംഗങ്ങൾക്ക് ഫോൺ നമ്പറുകൾ അയയ്ക്കാൻ അനുവാദമില്ല. ലിങ്കുകളും ഫോൺ നമ്പറുകളും അഡ്മിന് മാത്രമായി പരിമിതപ്പെടുത്തിയിരിക്കുന്നു.',
    emptyMessageError: 'അയയ്ക്കുന്നതിന് മുമ്പ് ദയവായി ഒരു സന്ദേശം ടൈപ്പ് ചെയ്യുക.',
    setNicknameFirstHint: 'ചാറ്റ് തുടങ്ങാൻ ഒരു പേര് നൽകുക',
    emptyChatTitle: 'തത്സമയ ചർച്ച തുടങ്ങുക',
    emptyChatSubtitle: 'ഗ്രൂപ്പിലുള്ളവരോടൊപ്പം ചേരാൻ താഴെ നിങ്ങളുടെ ഗെസ്സിംഗ് പങ്കുവെക്കുക.',
    loadingMessages: 'തത്സമയ സന്ദേശങ്ങൾ ലോഡ് ചെയ്യുന്നു...',
    adminBtn: 'അഡ്മിൻ',
    adminActiveBadge: 'അഡ്മിൻ മോഡ്',
    adminModalTitle: 'അഡ്മിൻ നിയന്ത്രണങ്ങളും എക്സ്പോർട്ടും',
    adminModalSubtitle: 'സ്പാം സന്ദേശങ്ങൾ നീക്കം ചെയ്യാനും അറിയിപ്പുകൾ മാറ്റാനും അഡ്മിൻ പിൻ (1234) നൽകുക.',
    adminPinPlaceholder: 'അഡ്മിൻ പിൻ നൽകുക',
    adminUnlockBtn: 'അഡ്മിൻ മോഡ് തുറക്കുക',
    adminLockBtn: 'അഡ്മിൻ മോഡ് അവസാനിപ്പിക്കുക',
    adminWrongPin: 'തെറ്റായ അഡ്മിൻ പിൻ. വീണ്ടും ശ്രമിക്കുക.',
    adminTag: 'അഡ്മിൻ',
    pinMessageBtn: 'പിൻ ചെയ്യുക',
    deleteMessageBtn: 'നീക്കം ചെയ്യുക',
    deleteConfirmHint: 'നീക്കം ചെയ്തു',
    changePinTitle: 'അഡ്മിൻ പിൻ മാറ്റുക',
    newPinPlaceholder: 'പുതിയ പിൻ (4–12 അക്കങ്ങൾ)',
    updatePinBtn: 'പിൻ അപ്‌ഡേറ്റ് ചെയ്യുക',
    pinUpdatedMsg: 'അഡ്മിൻ പിൻ സുരക്ഷിതമായി മാറ്റിയിരിക്കുന്നു.',
    pinFormatError: 'പിൻ 4 മുതൽ 12 അക്കങ്ങൾ വരെയായിരിക്കണം.',
    exportHtmlTitle: 'സിംഗിൾ-ഫയൽ HTML എക്സ്പോർട്ട്',
    exportHtmlSubtitle: 'എളുപ്പത്തിൽ ഹോസ്റ്റ് ചെയ്യാനായി നിങ്ങളുടെ Firebase അടങ്ങിയ സമ്പൂർണ്ണ index.html ഡൗൺലോഡ് ചെയ്യുക.',
    downloadHtmlBtn: 'index.html ഡൗൺലോഡ്',
    copyHtmlBtn: 'HTML കോഡ് കോപ്പി ചെയ്യുക',
    copiedMsg: 'ക്ലിപ്പ്ബോർഡിലേക്ക് കോപ്പി ചെയ്തു!',
    communityRulesTitle: 'മുറിയിലെ നിയമങ്ങൾ',
    ruleNoLinks: 'അംഗങ്ങൾക്ക് ലിങ്കുകൾ, ഡൊമെയ്നുകൾ, ഫോൺ നമ്പറുകൾ എന്നിവ അനുവദിക്കില്ല.',
    ruleRespectful: 'എല്ലാവരോടും മാന്യമായി സംസാരിക്കുക.',
    ruleEntertainment: 'വിനോദത്തിനും നമ്പർ ചർച്ചയ്ക്കും വേണ്ടി മാത്രം.',
    footerDisclaimerTitle: 'നിയമപരമായ അറിയിപ്പും നിബന്ധനകളും',
    footerDisclaimerText:
      'ഈ പ്ലാറ്റ്‌ഫോം കേരള ലോട്ടറി, ഡിയർ ലോട്ടറി ഗെസ്സിംഗ് ചർച്ചകൾക്കും വിനോദത്തിനും മാത്രമുള്ളതാണ്. ഞങ്ങൾ ലോട്ടറി ടിക്കറ്റുകൾ വിൽക്കുന്നില്ല, കൂടാതെ പണം വെച്ചുള്ള വാതുവെപ്പോ ചൂതാട്ടമോ ഒരു തരത്തിലും പ്രോത്സാഹിപ്പിക്കുന്നില്ല.',
    youLabel: 'നിങ്ങൾ',
    justNow: 'ഇപ്പോൾ',
    offlineWarning: 'കണക്ഷൻ തടസ്സം നേരിടുന്നു. വീണ്ടും ബന്ധിപ്പിക്കുന്നു...',
    closeBtn: 'അടയ്ക്കുക',
    replyBtn: 'മറുപടി',
    replyingToLabel: 'മറുപടി നൽകുന്നത്:',
    cancelReplyLabel: 'മറുപടി റദ്ദാക്കുക',
    createPollBtn: 'പോൾ ഉണ്ടാക്കുക',
    livePollBadge: 'ലൈവ് പോൾ',
    pollModalTitle: 'ലൈവ് ഗ്രൂപ്പ് പോൾ നിർമ്മിക്കുക',
    pollModalSubtitle: '2 മുതൽ 4 വരെ ഓപ്ഷനുകളുള്ള ഒരു ചോദ്യം ചോദിക്കുക. അംഗങ്ങൾക്ക് തത്സമയം വോട്ട് ചെയ്യാം.',
    pollQuestionLabel: 'ചോദ്യം',
    pollQuestionPlaceholder: 'ഉദാ: ഇന്ന് ഏത് അവസാന അക്കത്തിനാണ് കൂടുതൽ സാധ്യത?',
    pollOptionsLabel: 'ഓപ്ഷനുകൾ (2–4)',
    pollOptionPlaceholder: 'ഓപ്ഷൻ',
    addOptionBtn: 'ഓപ്ഷൻ ചേർക്കുക',
    removeOptionBtn: 'നീക്കം ചെയ്യുക',
    publishPollBtn: 'പോൾ പ്രസിദ്ധീകരിക്കുക',
    publishingPollBtn: 'പ്രസിദ്ധീകരിക്കുന്നു...',
    pollQuestionError: 'ദയവായി 3 മുതൽ 160 വരെ അക്ഷരങ്ങളുള്ള ചോദ്യം നൽകുക.',
    pollOptionsError: 'കുറഞ്ഞത് 2 സാധുവായ ഓപ്ഷനുകളെങ്കിലും നൽകുക (പരമാവധി 60 അക്ഷരങ്ങൾ).',
    voteLabel: 'വോട്ട്',
    votesLabel: 'വോട്ടുകൾ',
    yourVoteLabel: 'നിങ്ങളുടെ വോട്ട്',
    tapToVoteHint: 'വോട്ട് ചെയ്യാനോ മാറ്റാനോ ഓപ്ഷനിൽ ടാപ്പ് ചെയ്യുക',
    deletePollBtn: 'പോൾ നീക്കം ചെയ്യുക',
    pollByLabel: 'അംഗം',
    leaderboardBtn: 'ലീഡർബോർഡ്',
    roomsTabBtn: '4 മുറികൾ',
    leaderboardTitle: '4-ടൈം ഗെസ്സിംഗ് ലീഡർബോർഡ്',
    leaderboardSubtitle: 'കേരള 3 PM, ഡിയർ 1 PM, 6 PM, 8 PM നറുക്കെടുപ്പുകളിലെ മികച്ച ചാമ്പ്യന്മാർ.',
    championBadge: '4/4 ഓൾ-ടൈം ചാമ്പ്യൻ',
    rankLabel: 'റാങ്ക്',
    memberLabel: 'അംഗം',
    scoreLabel: 'കൃത്യത',
    keralaShort: 'കേരള 3 PM',
    dear1pmShort: 'ഡിയർ 1 PM',
    dear6pmShort: 'ഡിയർ 6 PM',
    dear8pmShort: 'ഡിയർ 8 PM',
    leaderboardEmptyTitle: 'ചാമ്പ്യന്മാരെ ഇതുവരെ ചേർത്തിട്ടില്ല',
    leaderboardEmptySubtitle: '4 സമയങ്ങളിലും കൃത്യമായ ഗെസ്സിംഗ് നൽകുന്ന അംഗങ്ങളെ ഇവിടെ തത്സമയം കാണാം.',
    addChampionTitle: 'ചാമ്പ്യന്മാരെ ചേർക്കുക & നിയന്ത്രിക്കുക (അഡ്മിൻ)',
    championNicknamePlaceholder: 'അംഗത്തിന്റെ പേര് (2–24 അക്ഷരം)',
    addChampionBtn: 'ലീഡർബോർഡിൽ ചേർക്കുക',
    editChampionBtn: 'മാറ്റുക',
    saveChampionBtn: 'സേവ്',
    removeChampionBtn: 'നീക്കുക',
    toggleTimeHint: 'ശരിയായ സമയങ്ങൾ അടയാളപ്പെടുത്താൻ ടാപ്പ് ചെയ്യുക:',
    correctLabel: 'ശരി',
    cooldownErrorPrefix: 'അടുത്ത സന്ദേശം അയയ്ക്കാൻ ദയവായി',
    cooldownErrorSuffix: 'സെക്കൻഡ് കാത്തിരിക്കുക.',
    profanityBlockedError: 'അസഭ്യമോ മോശമോ ആയ വാക്കുകൾ അനുവദിക്കില്ല. ദയവായി മാന്യത പാലിക്കുക.',
    mutedUserError: 'അഡ്മിൻ നിങ്ങളുടെ പേരോ ഡിവൈസോ മ്യൂട്ട് ചെയ്തതിനാൽ സന്ദേശം അയയ്ക്കാൻ കഴിയില്ല.',
    muteBtn: 'മ്യൂട്ട്',
    mutedBadge: 'മ്യൂട്ടഡ്',
    mutedUsersTitle: 'മ്യൂട്ട് ചെയ്ത അംഗങ്ങൾ',
    mutedUsersSubtitle: 'സ്പാം ചെയ്യുന്നവരെ മ്യൂട്ട് ചെയ്യുക അല്ലെങ്കിൽ അൺമ്യൂട്ട് ചെയ്യുക.',
    muteNicknamePlaceholder: 'മ്യൂട്ട് ചെയ്യേണ്ട പേര് (2–24 അക്ഷരം)',
    muteReasonPlaceholder: 'കാരണം (ഉദാ: സ്പാം)',
    muteUserBtn: 'മ്യൂട്ട് ചെയ്യുക',
    unmuteUserBtn: 'അൺമ്യൂട്ട്',
    noMutedUsersMsg: 'നിലവിൽ ആരെയും മ്യൂട്ട് ചെയ്തിട്ടില്ല.',
    alreadyMutedMsg: 'ഈ പേര് ഇതിനകം മ്യൂട്ട് ചെയ്തിട്ടുണ്ട്.',
    jumpToLatestBtn: 'പുതിയ സന്ദേശങ്ങളിലേക്ക്',
    newMessagesBadge: 'പുതിയത്',
    copyMsgBtn: 'കോപ്പി',
    copiedShortMsg: 'കോപ്പി ചെയ്തു!',
    clearRoomTitle: 'മുറിയിലെ സന്ദേശങ്ങൾ നീക്കുക',
    clearRoomSubtitle: 'തിരഞ്ഞെടുത്ത മുറിയിലെ എല്ലാ തത്സമയ ചാറ്റ് സന്ദേശങ്ങളും സ്ഥിരമായി നീക്കം ചെയ്യുക.',
    clearRoomSelectLabel: 'മുറി തിരഞ്ഞെടുക്കുക',
    clearRoomBtn: 'സന്ദേശങ്ങൾ നീക്കുക',
    clearRoomConfirmBtn: 'സ്ഥിരീകരിക്കുക',
    clearRoomConfirmText: 'ഈ മുറിയിലെ എല്ലാ തത്സമയ സന്ദേശങ്ങളും നീക്കം ചെയ്യണോ? ഇത് തിരികെ ലഭിക്കില്ല.',
    clearingRoomBtn: 'നീക്കം ചെയ്യുന്നു...',
    roomClearedMsg: 'മുറിയിലെ സന്ദേശങ്ങൾ വിജയകരമായി നീക്കം ചെയ്തു.',
    shareSiteBtn: 'ഷെയർ ചെയ്യുക',
    shareRoomBtn: 'മുറി ഷെയർ',
    shareCopiedMsg: 'ലിങ്ക് കോപ്പി ചെയ്തു!',
    shareTextTemplate: 'കേരള ലോട്ടറി & ഡിയർ ലോട്ടറി ഗെസ്സിംഗ് ലൈവ് ചാറ്റിൽ ചേരൂ (English, বাংলা, മലയാളം, தமிழ்)!',
    seoInfoTitle: 'ഡിയർ & കേരള ഗെസ്സിംഗ് ഫോറം വിവരങ്ങളും നിയമങ്ങളും',
    seoInfoSubtitle: 'ദിവസേനയുള്ള 4 നറുക്കെടുപ്പ് മുറികളും നിയമങ്ങളും വായിക്കാൻ ടാപ്പ് ചെയ്യുക',
    seoInfoRoomsTitle: '4 പ്രതിദിന ബഹുഭാഷാ ഗെസ്സിംഗ് മുറികൾ',
    seoInfoRoomsBody:
      'കേരള ലോട്ടറി (3:00 PM A/B/C ബോർഡ് & 3-അക്ക), ഡിയർ ലോട്ടറി 1:00 PM, 6:00 PM, 8:00 PM മുറികളിൽ തത്സമയം ചർച്ച ചെയ്യാം. English, বাংলা, മലയാളം, தமிழ் ഭാഷകളിൽ ലഭ്യമാണ്.',
    seoInfoRulesTitle: 'സുരക്ഷ, ആന്റി-സ്പാം & വിനോദ നയം',
    seoInfoRulesBody:
      'അംഗങ്ങൾക്ക് ലിങ്കുകൾ, ഫോൺ നമ്പറുകൾ, മോശം വാക്കുകൾ എന്നിവ തടയപ്പെട്ടിരിക്കുന്നു; 5 സെക്കൻഡ് കൂൾഡൗൺ ബാധകമാണ്. ഇത് വിനോദത്തിന് വേണ്ടി മാത്രമാണ്—ടിക്കറ്റ് വിൽപ്പനയോ ചൂതാട്ടമോ ഇല്ല.',
    dailyResetNote: 'ചാറ്റുകൾ ദിവസവും രാത്രി 12:00 AM (IST)-ന് റീസെറ്റ് ആകും',
    stickersBtn: 'സ്റ്റിക്കറുകൾ',
    stickerTrayTitle: 'ഒരു സ്റ്റിക്കർ അയയ്ക്കുക',
    stickerCatNumbers: '0–9 നമ്പറുകൾ',
    stickerCatWinning: 'വിന്നിംഗ്',
    stickerCatGuessing: 'ഗെസ്സിംഗ്',
    stickerTapHint: 'ചാറ്റിലേക്ക് ഉടൻ അയയ്ക്കാൻ ഏതെങ്കിലും സ്റ്റിക്കറിൽ ടാപ്പ് ചെയ്യുക',
    closeStickersLabel: 'സ്റ്റിക്കറുകൾ അടയ്ക്കുക',
    userSettingsTitle: 'സെറ്റിംഗ്സും പ്രൊഫൈലും',
    userSettingsSubtitle: 'നിങ്ങളുടെ പേര്, ആപ്പ് ഭാഷ, കമ്മ്യൂണിറ്റി നിയമങ്ങൾ എന്നിവ ഇവിടെ ക്രമീകരിക്കാം.',
    adminPanelTitle: 'അഡ്മിൻ കൺട്രോൾ പാനൽ',
    adminPanelSubtitle: 'അഡ്മിൻ പിൻ ഉപയോഗിച്ച് സുരക്ഷിതമാക്കിയ സ്വകാര്യ മോഡറേഷൻ കൺസോൾ.',
    backToWebsiteBtn: 'വെബ്സൈറ്റിലേക്ക് മടങ്ങുക',
    adminMessagesTab: 'മുറികളും സന്ദേശങ്ങളും',
    adminPollsTab: 'ഗ്രൂപ്പ് പോളുകൾ',
    adminLeaderboardTab: 'ലീഡർബോർഡ്',
    adminUsersTab: 'അംഗങ്ങളെ മ്യൂട്ട് ചെയ്യുക',
    adminSecurityTab: 'പിൻ & എക്സ്പോർട്ട്',
    selectRoomLabel: 'ചാറ്റ് മുറി തിരഞ്ഞെടുക്കുക',
    noLiveMessagesYet: 'ഇന്ന് ഈ മുറിയിൽ തത്സമയ സന്ദേശങ്ങളൊന്നും ഇതുവരെ ഇല്ല.',
    createPollInRoomTitle: 'തിരഞ്ഞെടുത്ത മുറിയിൽ ലൈവ് പോൾ നിർമ്മിക്കുക',
    recommendedKeralaBadge: 'കേരളത്തിന് അനുയോജ്യം',
    recommendedDearBadge: 'ഡിയർ നറുക്കെടുപ്പിന് മികച്ചത്',
    searchPlaceholder: 'പേര്, നമ്പർ അല്ലെങ്കിൽ വാക്ക് തിരയുക...',
    clearSearchLabel: 'തിരയൽ നീക്കുക',
    searchNoResultsMsg: 'നിങ്ങൾ തിരഞ്ഞ സന്ദേശങ്ങളൊന്നും കണ്ടെത്തിയില്ല.',
    top3OverviewTitle: 'ടോപ്പ് 3 & ഇന്നത്തെ സ്ട്രീക്ക്',
    champions4of4CountLabel: '4/4 ചാമ്പ്യന്മാർ',
    leaderboardHowItWorksTitle: '4-ടൈം കൃത്യത എങ്ങനെ പ്രവർത്തിക്കുന്നു',
    leaderboardHowItWorksBody:
      'കേരള 3:00 PM, ഡിയർ 1:00 PM, 6:00 PM, 8:00 PM എന്നീ 4 നറുക്കെടുപ്പുകളിലെയും കൃത്യത അടിസ്ഥാനമാക്കി അംഗങ്ങൾക്ക് പോയിന്റുകൾ ലഭിക്കും. 4/4 നേടിയാൽ ഓൾ-ടൈം ചാമ്പ്യൻ പദവി ലഭിക്കും.',
    scheduleCardTitle: 'പ്രതിദിന നറുക്കെടുപ്പ് സമയക്രമം (IST)',
    scheduleCardSubtitle: 'തത്സമയ മുറിയിലേക്ക് കടക്കാൻ ഏതെങ്കിലും സമയത്തിൽ ടാപ്പ് ചെയ്യുക',
    scheduleOpenRoomHint: 'തുറക്കുക',
    seoFaqTitle: 'പൊതുവായ ചോദ്യങ്ങൾ (FAQ)',
    seoFaq1Q: 'ചാറ്റ് മുറികൾ എപ്പോഴാണ് റീസെറ്റ് ആകുന്നത്?',
    seoFaq1A: 'എല്ലാ ദിവസവും രാത്രി 12:00 AM (IST)-ന് ചാറ്റ് സന്ദേശങ്ങൾ സ്വയമേവ നീക്കം ചെയ്യപ്പെട്ട് പുതിയ ദിവസം ആരംഭിക്കുന്നു.',
    seoFaq2Q: 'ചാറ്റിൽ ചേരാൻ ലോഗിൻ ആവശ്യമുണ്ടോ?',
    seoFaq2A: 'ലോഗിൻ ആവശ്യമില്ല—ഒരു ചെല്ലപ്പേര് നൽകി English, বাংলা, മലയാളം, അല്ലെങ്കിൽ தமிழ் ഭാഷയിൽ ഉടൻ ചാറ്റ് തുടങ്ങാം.',
    seoFaq3Q: 'ലിങ്കുകളും ഫോൺ നമ്പറുകളും എന്തുകൊണ്ടാണ് തടഞ്ഞിരിക്കുന്നത്?',
    seoFaq3A: 'സ്പാം ഒഴിവാക്കാനും എല്ലാവർക്കും സുരക്ഷിതമായ ചർച്ച ഉറപ്പാക്കാനുമായി സാധാരണ അംഗങ്ങൾക്ക് ലിങ്കുകളും ഫോൺ നമ്പറുകളും തടഞ്ഞിരിക്കുന്നു.',
    addToHomeBtn: 'ഹോം സ്ക്രീനിൽ ചേർക്കുക',
    addToHomeTitle: 'മൊബൈൽ ഹോം സ്ക്രീനിൽ ആപ്പ് പോലെ സേവ് ചെയ്യുക',
    addToHomeSubtitle: 'ഒറ്റ ടാപ്പിൽ വേഗത്തിൽ Dear & Kerala Guessing തുറക്കാം.',
    androidChromeTitle: 'ആൻഡ്രോയിഡ് (Google Chrome)',
    androidStep1: 'Chrome-ന്റെ മുകളിൽ വലതുവശത്തുള്ള 3-ഡോട്ട് മെനു (⋮) ടാപ്പ് ചെയ്യുക.',
    androidStep2: '"Add to home screen" അല്ലെങ്കിൽ "Install app" തിരഞ്ഞെടുക്കുക.',
    androidStep3: 'ഹോം സ്ക്രീനിൽ KL Star ഐക്കൺ സേവ് ചെയ്യാൻ "Add" അമർത്തുക.',
    iphoneSafariTitle: 'ഐഫോൺ / ഐപാഡ് (Safari)',
    iphoneStep1: 'Safari-യുടെ താഴെയുള്ള Share ബട്ടണിൽ (മുകളിലേക്കുള്ള അമ്പടയാളം) ടാപ്പ് ചെയ്യുക.',
    iphoneStep2: 'താഴേക്ക് സ്ക്രോൾ ചെയ്ത് "Add to Home Screen" ടാപ്പ് ചെയ്യുക.',
    iphoneStep3: 'പൂർത്തിയാക്കാൻ മുകളിൽ വലതുവശത്തെ "Add" അമർത്തുക.',
    networkRetryError: 'മൊബൈൽ ഇന്റർനെറ്റ് വേഗത കുറവാണ് അല്ലെങ്കിൽ നഷ്ടപ്പെട്ടു. വീണ്ടും ശ്രമിക്കുക.',
    retryBtn: 'വീണ്ടും ശ്രമിക്കുക',
    quickHelpers: [
      { label: 'A:', insertText: 'A: ' },
      { label: 'B:', insertText: 'B: ' },
      { label: 'C:', insertText: 'C: ' },
      { label: '3-അക്ക:', insertText: '3-Digit: ' },
      { label: 'എൻഡിംഗ്:', insertText: 'Ending: ' },
      { label: 'ആശംസകൾ!', insertText: 'എല്ലാവർക്കും ആശംസകൾ!' },
      { label: 'ടാർഗെറ്റ്?', insertText: 'ഇന്നത്തെ ടാർഗെറ്റ് എന്താണ്?' },
    ],
    rooms: {
      kerala: {
        id: 'kerala',
        shortName: 'കേരള ലോട്ടറി',
        name: 'കേരള ലോട്ടറി',
        drawLabel: 'ഉച്ചയ്ക്ക് 3:00 നറുക്കെടുപ്പ്',
        groupSubtitle: 'A / B / C ബോർഡ് & 3-അക്ക ഗെസ്സിംഗ് ഗ്രൂപ്പ്',
        activeCount: 38,
        gradientClass: 'from-teal-700 via-emerald-700 to-emerald-800',
        softBgClass: 'bg-teal-50 border-teal-200',
        accentTextClass: 'text-teal-800',
        bubbleBgClass: 'bg-gradient-to-br from-teal-700 to-emerald-800 text-white',
        defaultRule:
          'കേരള ലോട്ടറി ഗെസ്സിംഗ് മുറിയിലേക്ക് സ്വാഗതം. A/B/C ബോർഡ് ഗെസ്സിംഗുകളും 3-അക്ക നമ്പറുകളും മാന്യമായി പങ്കുവെക്കുക. ലിങ്കുകൾ നിരോധിച്ചിരിക്കുന്നു.',
        starterMessages: [
          {
            id: 'starter_kl_ml_1',
            nickname: 'അർജുൻ_KL',
            text: 'സുപ്രഭാതം കൂട്ടുകാരേ! ഇന്നലത്തെ ചാർട്ട് പ്രകാരം ഇന്ന് A: 4 / B: 7 / C: 2 നല്ലൊരു പാറ്റേൺ ആയി തോന്നുന്നു.',
            time: '10:12 AM',
          },
          {
            id: 'starter_kl_ml_2',
            nickname: 'മീര_TVM',
            text: 'നല്ല നിരീക്ഷണം അർജുൻ. 3:00 PM നറുക്കെടുപ്പിന് 3-Digit: 472, 835 എന്നിവ ശ്രദ്ധിക്കാവുന്നതാണ്.',
            time: '10:18 AM',
          },
          {
            id: 'starter_kl_ml_3',
            nickname: 'ഗ്രൂപ്പ്_മോഡ്',
            text: 'ഓർമ്മപ്പെടുത്തൽ: സൗഹൃദപരമായി നമ്പറുകൾ പങ്കുവെക്കുക. സ്പാം ഒഴിവാക്കാൻ ബാഹ്യ ലിങ്കുകൾ അനുവദിക്കുന്നതല്ല.',
            time: '10:24 AM',
            isAdmin: true,
          },
        ],
      },
      dear_1pm: {
        id: 'dear_1pm',
        shortName: 'ഡിയർ 1:00 PM',
        name: 'ഡിയർ ലോട്ടറി 1:00 PM',
        drawLabel: '1:00 PM നറുക്കെടുപ്പ്',
        groupSubtitle: 'ഉച്ചയ്ക്ക് 1:00 ടാർഗെറ്റ് & എൻഡിംഗ് ഗ്രൂപ്പ്',
        activeCount: 29,
        gradientClass: 'from-amber-600 via-amber-700 to-teal-800',
        softBgClass: 'bg-amber-50 border-amber-200',
        accentTextClass: 'text-amber-800',
        bubbleBgClass: 'bg-gradient-to-br from-amber-600 to-amber-700 text-white',
        defaultRule:
          'ഡിയർ ലോട്ടറി 1:00 PM ചർച്ചാ മുറിയിലേക്ക് സ്വാഗതം. ടാർഗെറ്റ് നമ്പറുകളും അവസാന അക്കങ്ങളും പങ്കുവെക്കുക. സ്പാമും ലിങ്കുകളും അനുവദിക്കില്ല.',
        starterMessages: [
          {
            id: 'starter_1pm_ml_1',
            nickname: 'റോഹൻ_D1',
            text: 'ഹലോ എല്ലാവർക്കും! 1:00 PM സെഷനിൽ Ending: 3 അല്ലെങ്കിൽ 8 എങ്ങനെയുണ്ട്?',
            time: '11:05 AM',
          },
          {
            id: 'starter_1pm_ml_2',
            nickname: 'സജീവ്_K',
            text: 'കഴിഞ്ഞ രണ്ട് തവണ 6 ഉം 9 ഉം വന്നതിനാൽ ഇന്ന് Ending: 3 അല്ലെങ്കിൽ 5 ശ്രദ്ധിക്കാം.',
            time: '11:11 AM',
          },
          {
            id: 'starter_1pm_ml_3',
            nickname: 'നിഷ_24',
            text: '3-Digit: 143, 628 — വിനോദത്തിനായി പങ്കുവെക്കുന്നു. എല്ലാവർക്കും ആശംസകൾ!',
            time: '11:19 AM',
          },
        ],
      },
      dear_6pm: {
        id: 'dear_6pm',
        shortName: 'ഡിയർ 6:00 PM',
        name: 'ഡിയർ ലോട്ടറി 6:00 PM',
        drawLabel: '6:00 PM നറുക്കെടുപ്പ്',
        groupSubtitle: 'സായാഹ്ന 6:00 സീരീസ് & പാറ്റേൺ ഗ്രൂപ്പ്',
        activeCount: 34,
        gradientClass: 'from-indigo-700 via-indigo-800 to-slate-800',
        softBgClass: 'bg-indigo-50 border-indigo-200',
        accentTextClass: 'text-indigo-800',
        bubbleBgClass: 'bg-gradient-to-br from-indigo-700 to-indigo-800 text-white',
        defaultRule:
          'ഡിയർ ലോട്ടറി 6:00 PM സായാഹ്ന മുറിയിലേക്ക് സ്വാഗതം. വിനോദത്തിനായി മാത്രം ടാർഗെറ്റ് സീരീസ് ചർച്ച ചെയ്യുക. ബാഹ്യ ലിങ്കുകൾ പാടില്ല.',
        starterMessages: [
          {
            id: 'starter_6pm_ml_1',
            nickname: 'കിരൺ_6PM',
            text: 'ഹായ് ഗ്രൂപ്പ്! ഈ ആഴ്ച 6 മണിക്ക് നടുവിലെ അക്കം 5 ഉം Ending: 0 ഉം രണ്ട് തവണ ആവർത്തിച്ചു.',
            time: '03:40 PM',
          },
          {
            id: 'starter_6pm_ml_2',
            nickname: 'തപസ്_M',
            text: 'ശരിയാണ് കിരൺ! 6:00 PM-നുള്ള എന്റെ ഗെസ്സ് A: 5 / B: 1 / C: 0 ആണ്.',
            time: '03:46 PM',
          },
          {
            id: 'starter_6pm_ml_3',
            nickname: 'ദേവിക_R',
            text: 'ഇന്നത്തെ ടാർഗെറ്റ് എന്താണ്? ഞാൻ 250, 759 എന്നിവ ശ്രദ്ധിക്കുന്നുണ്ട്.',
            time: '03:52 PM',
          },
        ],
      },
      dear_8pm: {
        id: 'dear_8pm',
        shortName: 'ഡിയർ 8:00 PM',
        name: 'ഡിയർ ലോട്ടറി 8:00 PM',
        drawLabel: '8:00 PM നറുക്കെടുപ്പ്',
        groupSubtitle: 'രാത്രി 8:00 കമ്മ്യൂണിറ്റി ഗെസ്സിംഗ് ഗ്രൂപ്പ്',
        activeCount: 46,
        gradientClass: 'from-indigo-800 via-teal-700 to-emerald-800',
        softBgClass: 'bg-indigo-50 border-indigo-200',
        accentTextClass: 'text-indigo-800',
        bubbleBgClass: 'bg-gradient-to-br from-indigo-700 to-teal-700 text-white',
        defaultRule:
          'ഡിയർ ലോട്ടറി 8:00 PM രാത്രി മുറിയിലേക്ക് സ്വാഗതം. സൗഹൃദപരമായി നമ്പർ ഗെസ്സിംഗുകൾ പങ്കുവെക്കുക. വാതുവെപ്പും ലിങ്കുകളും കർശനമായി നിരോധിച്ചിരിക്കുന്നു.',
        starterMessages: [
          {
            id: 'starter_8pm_ml_1',
            nickname: 'വിക്രം_നൈറ്റ്',
            text: 'ഗുഡ് ഈവനിംഗ്! 6 PM റിസൾട്ടിന് ശേഷം 8:00 PM-ൽ 1, 4, 7 എൻഡിംഗുകൾ പലപ്പോഴും കാണാറുണ്ട്.',
            time: '06:30 PM',
          },
          {
            id: 'starter_8pm_ml_2',
            nickname: 'പ്രീതം_K',
            text: '3-Digit: 417, 904 എന്നിവയാണ് ഇന്നത്തെ എന്റെ ഗെസ്സ്. 4 എൻഡിംഗ് ആരെങ്കിലും നോക്കുന്നുണ്ടോ?',
            time: '06:37 PM',
          },
          {
            id: 'starter_8pm_ml_3',
            nickname: 'അനന്യ_G',
            text: 'എല്ലാവർക്കും ആശംസകൾ! മാന്യമായി 8:00 PM ചർച്ചയിൽ പങ്കെടുക്കാം.',
            time: '06:42 PM',
          },
        ],
      },
    },
  },
  ta: {
    appName: 'டியர் லாட்டரி & கேரளா லாட்டரி கெஸ்ஸிங்',
    appShortTitle: 'டியர் & கேரளா கெஸ்ஸிங்',
    languageLabel: 'மொழி',
    roomsHeading: 'ஒரு சமூக அறையைத் தேர்ந்தெடுக்கவும்',
    lobbyHeroTitle: 'நேரலை பன்மொழி கெஸ்ஸிங் குழுக்கள்',
    lobbyHeroSubtitle: 'English, বাংলা, മലയാളം அல்லது தமிழ் மொழியில் முழுத்திரை நேரலை அரட்டையில் சேர கீழே உள்ள அறையில் தட்டவும்.',
    enterGroupBtn: 'குழுவில் சேரவும்',
    backBtn: 'பின்செல்',
    settingsBtn: 'அமைப்புகள்',
    settingsTitle: 'அமைப்புகள் & நிர்வாகக் கட்டுப்பாடுகள்',
    settingsSubtitle: 'உங்கள் பெயர், மொழி மற்றும் நிர்வாகக் கட்டுப்பாடுகளை இங்கே நிர்வகிக்கவும்.',
    doneBtn: 'முடிந்தது',
    activeRoomPrefix: 'செயலில் உள்ள அறை',
    onlineLabel: 'ஆன்லைன்',
    memberTag: 'உறுப்பினர்',
    starterDividerLabel: 'குழு விவாதத் தொடக்கம்',
    liveDividerLabel: 'நேரலை குழு செய்திகள்',
    pinnedBannerTitle: 'பின் செய்யப்பட்ட விதிகள் & அறிவிப்பு',
    pinnedByLabel: 'புதுப்பித்தவர்',
    editBannerBtn: 'அறிவிப்பை மாற்று',
    saveBannerBtn: 'சேமி',
    cancelBtn: 'ரத்து செய்',
    bannerPlaceholder: 'இந்த அறைக்கான அறிவிப்பை உள்ளிடவும் (இயல்பு விதிகளுக்கு காலியாக விடவும்)...',
    bannerResetHint: 'இயல்புநிலை விதிகளை மீட்டமைக்க காலியாக விட்டு சேமிக்கவும்.',
    nicknameLabel: 'உங்கள் பெயர்',
    setNicknameBtn: 'பெயர் அமைக்கவும்',
    changeNicknameBtn: 'மாற்று',
    nicknameModalTitle: 'உங்கள் புனைப்பெயரைத் தேர்ந்தெடுக்கவும்',
    nicknameModalSubtitle: 'நேரலை குழு விவாதத்தில் சேர 2–24 எழுத்துகளில் ஒரு பெயரை உள்ளிடவும். உள்நுழைவு தேவையில்லை.',
    nicknamePlaceholder: 'எ.கா: லக்கி_ஸ்டார்',
    nicknameError: 'தயவுசெய்து 2 முதல் 24 எழுத்துகளுக்குள் சரியான பெயரை உள்ளிடவும்.',
    saveNicknameBtn: 'பெயரை சேமி',
    messagePlaceholder: 'உங்கள் கெஸ்ஸிங்கைப் பகிரவும் (லிங்க் அல்லது போன் எண் வேண்டாம்)...',
    sendBtn: 'அனுப்பு',
    sendingBtn: 'அனுப்புகிறது...',
    urlBlockedError: 'சாதாரண உறுப்பினர்களுக்கு இணைய இணைப்புகள், டொமைன்கள் மற்றும் @ஹேண்டில்கள் அனுமதிக்கப்படாது. நிர்வாகி மட்டுமே பகிர முடியும்.',
    phoneBlockedError: 'சாதாரண உறுப்பினர்களுக்கு தொலைபேசி எண்கள் அனுப்புவது தடைசெய்யப்பட்டுள்ளது. இணைப்புகள் மற்றும் போன் எண்கள் நிர்வாகிக்கு மட்டுமே அனுமதிக்கப்படும்.',
    emptyMessageError: 'அனுப்புவதற்கு முன் ஒரு செய்தியை உள்ளிடவும்.',
    setNicknameFirstHint: 'அரட்டையில் சேர பெயர் அமைக்கவும்',
    emptyChatTitle: 'நேரலை விவாதத்தைத் தொடங்குங்கள்',
    emptyChatSubtitle: 'குழுவில் உள்ள அனைவருடனும் இணைய கீழே உங்கள் கெஸ்ஸிங்கைப் பகிரவும்.',
    loadingMessages: 'நேரலை செய்திகள் ஏற்றப்படுகின்றன...',
    adminBtn: 'நிர்வாகி',
    adminActiveBadge: 'நிர்வாகி பயன்முறை',
    adminModalTitle: 'நிர்வாகி கட்டுப்பாடுகள் & ஏற்றுமதி',
    adminModalSubtitle: 'ஸ்பேம் செய்திகளை நீக்கவும், பின் செய்யவும், வாக்கெடுப்பு உருவாக்கவும் நிர்வாகி PIN (1234) உள்ளிடவும்.',
    adminPinPlaceholder: 'நிர்வாகி PIN உள்ளிடவும்',
    adminUnlockBtn: 'நிர்வாகி பயன்முறையைத் திற',
    adminLockBtn: 'நிர்வாகி பயன்முறையை மூடு',
    adminWrongPin: 'தவறான நிர்வாகி PIN. மீண்டும் முயற்சிக்கவும்.',
    adminTag: 'நிர்வாகி',
    pinMessageBtn: 'பின் செய்',
    deleteMessageBtn: 'நீக்கு',
    deleteConfirmHint: 'நீக்கப்பட்டது',
    changePinTitle: 'நிர்வாகி PIN-ஐ மாற்று',
    newPinPlaceholder: 'புதிய PIN (4–12 இலக்கங்கள்)',
    updatePinBtn: 'PIN-ஐ புதுப்பி',
    pinUpdatedMsg: 'நிர்வாகி PIN பாதுகாப்பாகப் புதுப்பிக்கப்பட்டது.',
    pinFormatError: 'PIN 4 முதல் 12 எண்களைக் கொண்டிருக்க வேண்டும்.',
    exportHtmlTitle: 'ஒற்றை-கோப்பு HTML ஏற்றுமதி',
    exportHtmlSubtitle: 'எளிதாக ஹோஸ்ட் செய்ய உங்கள் Firebase உடன் கூடிய index.html கோப்பைப் பதிவிறக்கவும்.',
    downloadHtmlBtn: 'index.html பதிவிறக்கு',
    copyHtmlBtn: 'HTML குறியீட்டை நகலெடு',
    copiedMsg: 'கிளிப்போர்டில் நகலெடுக்கப்பட்டது!',
    communityRulesTitle: 'அறை விதிமுறைகள்',
    ruleNoLinks: 'உறுப்பினர்களுக்கு இணைப்புகள், டொமைன்கள் மற்றும் தொலைபேசி எண்கள் அனுமதிக்கப்படாது.',
    ruleRespectful: 'அனைவரிடமும் நட்பாகவும் மரியாதையாகவும் உரையாடுங்கள்.',
    ruleEntertainment: 'பொழுதுபோக்கு மற்றும் எண் விவாதத்திற்கு மட்டுமே.',
    footerDisclaimerTitle: 'சட்ட மற்றும் பொழுதுபோக்கு அறிவிப்பு',
    footerDisclaimerText:
      'இந்தத் தளம் கேரளா லாட்டரி மற்றும் டியர் லாட்டரி கெஸ்ஸிங் குறித்த பொழுதுபோக்கு மற்றும் சமூக விவாதத்திற்கு மட்டுமேயானது. நாங்கள் லாட்டரி சீட்டுகளை விற்பதில்லை; பணம் வைத்து விளையாடும் சூதாட்டத்தை எந்த வகையிலும் ஆதரிப்பதில்லை.',
    youLabel: 'நீங்கள்',
    justNow: 'இப்போது',
    offlineWarning: 'இணைப்புச் சிக்கல் கண்டறியப்பட்டது. மீண்டும் இணைக்கப்படுகிறது...',
    closeBtn: 'மூடு',
    replyBtn: 'பதில்',
    replyingToLabel: 'பதிலளிப்பது:',
    cancelReplyLabel: 'பதிலை ரத்து செய்',
    createPollBtn: 'வாக்கெடுப்பு உருவாக்கு',
    livePollBadge: 'நேரலை வாக்கெடுப்பு',
    pollModalTitle: 'நேரலை குழு வாக்கெடுப்பை உருவாக்கு',
    pollModalSubtitle: '2 முதல் 4 விருப்பங்களுடன் ஒரு கேள்வியைக் கேளுங்கள். உறுப்பினர்கள் நேரலையில் வாக்களிக்கலாம்.',
    pollQuestionLabel: 'கேள்வி',
    pollQuestionPlaceholder: 'எ.கா: இன்று எந்த கடைசி எண் வலுவாக உள்ளது?',
    pollOptionsLabel: 'விருப்பங்கள் (2–4)',
    pollOptionPlaceholder: 'விருப்பம்',
    addOptionBtn: 'விருப்பம் சேர்',
    removeOptionBtn: 'அகற்று',
    publishPollBtn: 'வாக்கெடுப்பை வெளியிடு',
    publishingPollBtn: 'வெளியிடப்படுகிறது...',
    pollQuestionError: 'தயவுசெய்து 3 முதல் 160 எழுத்துகளுக்குள் ஒரு கேள்வியை உள்ளிடவும்.',
    pollOptionsError: 'குறைந்தது 2 சரியான விருப்பங்களையாவது உள்ளிடவும் (அதிகபட்சம் 60 எழுத்துகள்).',
    voteLabel: 'வாக்கு',
    votesLabel: 'வாக்குகள்',
    yourVoteLabel: 'உங்கள் வாக்கு',
    tapToVoteHint: 'வாக்களிக்க அல்லது மாற்ற ஒரு விருப்பத்தைத் தட்டவும்',
    deletePollBtn: 'வாக்கெடுப்பை நீக்கு',
    pollByLabel: 'உருவாக்கியவர்',
    leaderboardBtn: 'முன்னணிப் பட்டியல்',
    roomsTabBtn: '4 அறைகள்',
    leaderboardTitle: '4-நேர கெஸ்ஸிங் முன்னணிப் பட்டியல்',
    leaderboardSubtitle: 'கேரளா 3 PM மற்றும் டியர் 1 PM, 6 PM & 8 PM குலுக்கல்களின் சிறந்த துல்லிய வெற்றியாளர்கள்.',
    championBadge: '4/4 ஆல்-டைம் சாம்பியன்',
    rankLabel: 'தரம்',
    memberLabel: 'உறுப்பினர்',
    scoreLabel: 'துல்லியம்',
    keralaShort: 'கேரளா 3 PM',
    dear1pmShort: 'டியர் 1 PM',
    dear6pmShort: 'டியர் 6 PM',
    dear8pmShort: 'டியர் 8 PM',
    leaderboardEmptyTitle: 'இன்னும் வெற்றியாளர்கள் சேர்க்கப்படவில்லை',
    leaderboardEmptySubtitle: '4 தினசரி குலுக்கல்களிலும் சரியான கணிப்பாளர்கள் இங்கே நேரலையில் தோன்றுவார்கள்.',
    addChampionTitle: 'சிறந்த கணிப்பாளர்களைச் சேர் / நிர்வகி (நிர்வாகி)',
    championNicknamePlaceholder: 'உறுப்பினர் பெயர் (2–24 எழுத்து)',
    addChampionBtn: 'பட்டியலில் சேர்',
    editChampionBtn: 'திருத்து',
    saveChampionBtn: 'சேமி',
    removeChampionBtn: 'அகற்று',
    toggleTimeHint: 'சரியான நேரங்களை மாற்ற தட்டவும்:',
    correctLabel: 'சரி',
    cooldownErrorPrefix: 'அடுத்த செய்தியை அனுப்ப தயவுசெய்து',
    cooldownErrorSuffix: 'வினாடிகள் காத்திருக்கவும்.',
    profanityBlockedError: 'தகாத அல்லது அவதூறு வார்த்தைகள் அனுமதிக்கப்படாது. மரியாதையுடன் உரையாடுங்கள்.',
    mutedUserError: 'நிர்வாகி உங்கள் பெயரை அல்லது சாதனத்தை முடக்கியுள்ளார். செய்தி அனுப்ப முடியாது.',
    muteBtn: 'முடக்கு',
    mutedBadge: 'முடக்கப்பட்டது',
    mutedUsersTitle: 'முடக்கப்பட்ட உறுப்பினர்கள்',
    mutedUsersSubtitle: 'ஸ்பேம் செய்யும் உறுப்பினர்களை முடக்கவும் அல்லது மீண்டும் அனுமதிக்கவும்.',
    muteNicknamePlaceholder: 'முடக்க வேண்டிய பெயர் (2–24 எழுத்து)',
    muteReasonPlaceholder: 'காரணம் (விருப்பம், எ.கா: ஸ்பேம்)',
    muteUserBtn: 'முடக்கு',
    unmuteUserBtn: 'மீண்டும் அனுமதி',
    noMutedUsersMsg: 'தற்போது யாரும் முடக்கப்படவில்லை.',
    alreadyMutedMsg: 'இந்தப் பெயர் ஏற்கனவே முடக்கப்பட்டுள்ளது.',
    jumpToLatestBtn: 'புதிய செய்திக்குச் செல்',
    newMessagesBadge: 'புதியது',
    copyMsgBtn: 'நகலெடு',
    copiedShortMsg: 'நகலெடுக்கப்பட்டது!',
    clearRoomTitle: 'அறை செய்திகளை அழி',
    clearRoomSubtitle: 'தேர்ந்தெடுக்கப்பட்ட அறையின் அனைத்து நேரலை செய்திகளையும் நிரந்தரமாக நீக்கவும்.',
    clearRoomSelectLabel: 'அறையைத் தேர்ந்தெடு',
    clearRoomBtn: 'அறை செய்திகளை அழி',
    clearRoomConfirmBtn: 'உறுதிப்படுத்து',
    clearRoomConfirmText: 'இந்த அறையின் அனைத்து நேரலை செய்திகளையும் நீக்கவா? இதை மீட்டெடுக்க முடியாது.',
    clearingRoomBtn: 'அழிக்கிறது...',
    roomClearedMsg: 'அறையின் அனைத்து செய்திகளும் வெற்றிகரமாக அழிக்கப்பட்டன.',
    shareSiteBtn: 'தளத்தைப் பகிர்',
    shareRoomBtn: 'அறையைப் பகிர்',
    shareCopiedMsg: 'இணைப்பு நகலெடுக்கப்பட்டது!',
    shareTextTemplate: 'டியர் லாட்டரி & கேரளா லாட்டரி கெஸ்ஸிங் நேரலை அரட்டையில் இணையுங்கள் (English, বাংলা, മലയാളം, தமிழ்)!',
    seoInfoTitle: 'டியர் & கேரளா கெஸ்ஸிங் மன்றம் & சமூக வழிகாட்டி',
    seoInfoSubtitle: 'தினசரி 4 அறை நேரங்கள், விதிகள் மற்றும் சட்ட அறிவிப்பைப் படிக்க தட்டவும்',
    seoInfoRoomsTitle: 'தினசரி 4 பன்மொழி கெஸ்ஸிங் அறைகள்',
    seoInfoRoomsBody:
      'கேரளா லாட்டரி (மதியம் 3:00 A/B/C போர்டு & 3-இலக்கம்), டியர் லாட்டரி 1:00 PM, 6:00 PM மற்றும் 8:00 PM அறைகளில் நேரலையில் விவாதிக்கவும். English, বাংলা, മലയാളം, தமிழ் மொழிகளில் பயன்படுத்தலாம்.',
    seoInfoRulesTitle: 'பாதுகாப்பு, ஸ்பேம் தடுப்பு & பொழுதுபோக்கு கொள்கை',
    seoInfoRulesBody:
      'உறுப்பினர்களுக்கு இணைப்புகள், போன் எண்கள் மற்றும் தகாத வார்த்தைகள் தானாகத் தடுக்கப்படும்; 5 வினாடி இடைவெளி விதி உள்ளது. இது பொழுதுபோக்கு விவாதத்திற்கு மட்டுமே—லாட்டரி விற்பனை அல்லது சூதாட்டம் இல்லை.',
    dailyResetNote: 'அரட்டைகள் தினமும் இரவு 12:00 AM (IST) மணிக்கு தானாகப் புதுப்பிக்கப்படும்',
    stickersBtn: 'ஸ்டிக்கர்கள்',
    stickerTrayTitle: 'விரைவு ஸ்டிக்கர் அனுப்புக',
    stickerCatNumbers: '0–9 எண்கள்',
    stickerCatWinning: 'வெற்றி',
    stickerCatGuessing: 'கெஸ்ஸிங்',
    stickerTapHint: 'அரட்டையில் உடனே அனுப்ப எந்த ஸ்டிக்கரையும் தட்டவும்',
    closeStickersLabel: 'ஸ்டிக்கர்களை மூடு',
    userSettingsTitle: 'அமைப்புகள் & சுயவிவரம்',
    userSettingsSubtitle: 'உங்கள் பெயர், மொழி மற்றும் சமூக விதிமுறைகளை இங்கே நிர்வகிக்கலாம்.',
    adminPanelTitle: 'நிர்வாகி கட்டுப்பாட்டுப் பலகம்',
    adminPanelSubtitle: 'நிர்வாகி PIN மூலம் பாதுகாக்கப்பட்ட தனிப்பட்ட கட்டுப்பாட்டுப் பகுதி.',
    backToWebsiteBtn: 'தளத்திற்குத் திரும்பு',
    adminMessagesTab: 'அறைகள் & செய்திகள்',
    adminPollsTab: 'குழு வாக்கெடுப்புகள்',
    adminLeaderboardTab: 'முன்னணிப் பட்டியல்',
    adminUsersTab: 'உறுப்பினர் முடக்கம்',
    adminSecurityTab: 'PIN & ஏற்றுமதி',
    selectRoomLabel: 'அரட்டை அறையைத் தேர்ந்தெடு',
    noLiveMessagesYet: 'இன்று இந்த அறையில் இன்னும் நேரலை செய்திகள் இல்லை.',
    createPollInRoomTitle: 'தேர்ந்தெடுக்கப்பட்ட அறையில் நேரலை வாக்கெடுப்பு உருவாக்கு',
    recommendedKeralaBadge: 'கேரளாவிற்கு சிறந்தது',
    recommendedDearBadge: 'டியர் குழுவிற்கு பிரபலம்',
    searchPlaceholder: 'பெயர், எண் அல்லது சொல் தேடுங்கள்...',
    clearSearchLabel: 'தேடலை அழி',
    searchNoResultsMsg: 'உங்கள் தேடலுக்குப் பொருந்தும் செய்திகள் இல்லை.',
    top3OverviewTitle: 'முதல் 3 இடங்கள் & இன்றைய ஸ்ட்ரீக்',
    champions4of4CountLabel: '4/4 சாம்பியன்கள்',
    leaderboardHowItWorksTitle: '4-நேர துல்லிய நிலை எவ்வாறு செயல்படுகிறது',
    leaderboardHowItWorksBody:
      'கேரளா 3:00 PM மற்றும் டியர் 1:00 PM, 6:00 PM, 8:00 PM குலுக்கல்களில் சரியான கணிப்புகளுக்கு மதிப்பெண் கிடைக்கும். 4/4 சரியானால் தங்க சாம்பியன் பட்டம் கிடைக்கும்.',
    scheduleCardTitle: 'தினசரி குலுக்கல் நேரங்கள் (IST)',
    scheduleCardSubtitle: 'நேரலை அறைக்குள் உடனே செல்ல எந்த நேரத்தையும் தட்டவும்',
    scheduleOpenRoomHint: 'திற',
    seoFaqTitle: 'பொதுவான கேள்விகள் (FAQ)',
    seoFaq1Q: 'அரட்டை அறைகள் எப்போது புதுப்பிக்கப்படும்?',
    seoFaq1A: 'தினமும் இரவு 12:00 AM (IST) மணிக்கு அனைத்து அரட்டை அறைகளும் தானாக அழிக்கப்பட்டு புதிய நாள் தொடங்கும்.',
    seoFaq2Q: 'பங்கேற்க பதிவு அல்லது உள்நுழைவு தேவையா?',
    seoFaq2A: 'தேவையில்லை—ஒரு புனைப்பெயரை அமைத்து English, বাংলা, മലയാളം, அல்லது தமிழ் மொழியில் உடனே இணையலாம்.',
    seoFaq3Q: 'இணைப்புகளும் போன் எண்களும் ஏன் தடுக்கப்படுகின்றன?',
    seoFaq3A: 'ஸ்பாம் விளம்பரங்களைத் தடுக்கவும் பாதுகாப்பான சமூக உரையாடலைப் பராமரிக்கவும் உறுப்பினர்களுக்கு இணைப்புகள் மற்றும் எண்கள் தடுக்கப்படுகின்றன.',
    addToHomeBtn: 'முகப்புத் திரையில் சேர்',
    addToHomeTitle: 'மொபைல் முகப்புத் திரையில் ஆப் போல சேமிக்கவும்',
    addToHomeSubtitle: 'ஒரே தட்டில் Dear & Kerala Guessing-ஐத் திறக்க எளிய வழிகாட்டி.',
    androidChromeTitle: 'ஆண்ட்ராய்டு (Google Chrome)',
    androidStep1: 'Chrome மேல் வலது மூலையில் உள்ள 3-புள்ளி மெனுவை (⋮) தட்டவும்.',
    androidStep2: '"Add to home screen" அல்லது "Install app" என்பதைத் தேர்ந்தெடுக்கவும்.',
    androidStep3: 'KL Star ஐகானைச் சேமிக்க "Add" என்பதைத் தட்டவும்.',
    iphoneSafariTitle: 'ஐபோன் / ஐபேட் (Safari)',
    iphoneStep1: 'Safari கீழே உள்ள Share பொத்தானை (மேல்நோக்கிய அம்பு) தட்டவும்.',
    iphoneStep2: 'கீழே உருட்டி "Add to Home Screen" என்பதைத் தட்டவும்.',
    iphoneStep3: 'முடிக்க மேல் வலது மூலையில் உள்ள "Add" என்பதைத் தட்டவும்.',
    networkRetryError: 'மொபைல் இணையம் மெதுவாக உள்ளது அல்லது துண்டிக்கப்பட்டது. மீண்டும் முயற்சிக்கவும்.',
    retryBtn: 'மீண்டும் அனுப்பு',
    quickHelpers: [
      { label: 'A:', insertText: 'A: ' },
      { label: 'B:', insertText: 'B: ' },
      { label: 'C:', insertText: 'C: ' },
      { label: '3-இலக்கம்:', insertText: '3-Digit: ' },
      { label: 'எண்டிங்:', insertText: 'Ending: ' },
      { label: 'வாழ்த்துக்கள்!', insertText: 'அனைவருக்கும் நல்வாழ்த்துக்கள்!' },
      { label: 'டார்கெட்?', insertText: 'இன்றைய டார்கெட் என்ன?' },
    ],
    rooms: {
      kerala: {
        id: 'kerala',
        shortName: 'கேரளா லாட்டரி',
        name: 'கேரளா லாட்டரி',
        drawLabel: 'மதியம் 3:00 குலுக்கல்',
        groupSubtitle: 'A / B / C போர்டு & 3-இலக்க கெஸ்ஸிங் குழு',
        activeCount: 38,
        gradientClass: 'from-teal-700 via-emerald-700 to-emerald-800',
        softBgClass: 'bg-teal-50 border-teal-200',
        accentTextClass: 'text-teal-800',
        bubbleBgClass: 'bg-gradient-to-br from-teal-700 to-emerald-800 text-white',
        defaultRule:
          'கேரளா லாட்டரி கெஸ்ஸிங் அறைக்கு வரவேற்கிறோம். A/B/C போர்டு மற்றும் 3-இலக்க எண்களை மரியாதையுடன் பகிரவும். வெளிப்புற இணைப்புகள் தடைசெய்யப்பட்டுள்ளன.',
        starterMessages: [
          {
            id: 'starter_kl_ta_1',
            nickname: 'அர்ஜுன்_KL',
            text: 'காலை வணக்கம் நண்பர்களே! நேற்றைய அட்டவணைப்படி இன்று A: 4 / B: 7 / C: 2 நல்ல அமைப்பாகத் தெரிகிறது.',
            time: '10:12 AM',
          },
          {
            id: 'starter_kl_ta_2',
            nickname: 'மீரா_சென்னை',
            text: 'நல்ல கணிப்பு அர்ஜுன். மதியம் 3:00 மணி குலுக்கலுக்கு 3-Digit: 472 மற்றும் 835 கவனிக்கலாம்.',
            time: '10:18 AM',
          },
          {
            id: 'starter_kl_ta_3',
            nickname: 'குழு_நிர்வாகி',
            text: 'நினைவூட்டல்: எண் கருத்துக்களை நட்புடன் பகிருங்கள். ஸ்பேம் தவிர்க்க இணைப்புகள் மற்றும் போன் எண்கள் தடுக்கப்படுகின்றன.',
            time: '10:24 AM',
            isAdmin: true,
          },
        ],
      },
      dear_1pm: {
        id: 'dear_1pm',
        shortName: 'டியர் 1:00 PM',
        name: 'டியர் லாட்டரி 1:00 PM',
        drawLabel: 'மதியம் 1:00 குலுக்கல்',
        groupSubtitle: 'மதியம் 1:00 டார்கெட் & எண்டிங் எண் குழு',
        activeCount: 29,
        gradientClass: 'from-amber-600 via-amber-700 to-teal-800',
        softBgClass: 'bg-amber-50 border-amber-200',
        accentTextClass: 'text-amber-800',
        bubbleBgClass: 'bg-gradient-to-br from-amber-600 to-amber-700 text-white',
        defaultRule:
          'டியர் லாட்டரி 1:00 PM அறைக்கு வரவேற்கிறோம். மதிய டார்கெட் எண்கள் மற்றும் கடைசி இலக்கங்களைப் பகிரவும். ஸ்பேம் அல்லது லிங்க் வேண்டாம்.',
        starterMessages: [
          {
            id: 'starter_1pm_ta_1',
            nickname: 'ரோஹன்_D1',
            text: 'வணக்கம் அனைவருக்கும்! 1:00 PM குலுக்கலுக்கு Ending: 3 அல்லது 8 எப்படி இருக்கும்?',
            time: '11:05 AM',
          },
          {
            id: 'starter_1pm_ta_2',
            nickname: 'சஜீவ்_TN',
            text: 'கடந்த இரண்டு முறையும் 6, 9 வந்ததால் இன்று Ending: 3 அல்லது 5 வர வாய்ப்புள்ளது.',
            time: '11:11 AM',
          },
          {
            id: 'starter_1pm_ta_3',
            nickname: 'நிஷா_24',
            text: '3-Digit: 143, 628 — பொழுதுபோக்கு விவாதத்திற்கு! அனைவருக்கும் வாழ்த்துக்கள்.',
            time: '11:19 AM',
          },
        ],
      },
      dear_6pm: {
        id: 'dear_6pm',
        shortName: 'டியர் 6:00 PM',
        name: 'டியர் லாட்டரி 6:00 PM',
        drawLabel: 'மாலை 6:00 குலுக்கல்',
        groupSubtitle: 'மாலை 6:00 சீரிஸ் & பேட்டர்ன் விவாதக் குழு',
        activeCount: 34,
        gradientClass: 'from-indigo-700 via-indigo-800 to-slate-800',
        softBgClass: 'bg-indigo-50 border-indigo-200',
        accentTextClass: 'text-indigo-800',
        bubbleBgClass: 'bg-gradient-to-br from-indigo-700 to-indigo-800 text-white',
        defaultRule:
          'டியர் லாட்டரி 6:00 PM மாலை அறைக்கு வரவேற்கிறோம். பொழுதுபோக்குக்காக மட்டும் டார்கெட் சீரிஸ் விவாதிக்கவும். இணைப்புகள் அனுமதியில்லை.',
        starterMessages: [
          {
            id: 'starter_6pm_ta_1',
            nickname: 'கிரண்_6PM',
            text: 'ஹலோ குழு! இந்த வாரம் 6 மணிக்கு நடு எண் 5 மற்றும் Ending: 0 இருமுறை வந்துள்ளது.',
            time: '03:40 PM',
          },
          {
            id: 'starter_6pm_ta_2',
            nickname: 'தபஸ்_M',
            text: 'சரிதான் கிரண்! 6:00 PM-க்கான என் கெஸ் A: 5 / B: 1 / C: 0.',
            time: '03:46 PM',
          },
          {
            id: 'starter_6pm_ta_3',
            nickname: 'தேவிகா_R',
            text: 'இன்றைய டார்கெட் என்ன? நான் 250 மற்றும் 759 எண்களைக் கவனிக்கிறேன்.',
            time: '03:52 PM',
          },
        ],
      },
      dear_8pm: {
        id: 'dear_8pm',
        shortName: 'டியர் 8:00 PM',
        name: 'டியர் லாட்டரி 8:00 PM',
        drawLabel: 'இரவு 8:00 குலுக்கல்',
        groupSubtitle: 'இரவு 8:00 சமூக கெஸ்ஸிங் குழு',
        activeCount: 46,
        gradientClass: 'from-indigo-800 via-teal-700 to-emerald-800',
        softBgClass: 'bg-indigo-50 border-indigo-200',
        accentTextClass: 'text-indigo-800',
        bubbleBgClass: 'bg-gradient-to-br from-indigo-700 to-teal-700 text-white',
        defaultRule:
          'டியர் லாட்டரி 8:00 PM இரவு அறைக்கு வரவேற்கிறோம். நட்பு முறையில் எண் கணிப்புகளைப் பகிரவும். சூதாட்டம் மற்றும் இணைப்புகள் முற்றிலும் தடைசெய்யப்பட்டுள்ளன.',
        starterMessages: [
          {
            id: 'starter_8pm_ta_1',
            nickname: 'விக்ரம்_நைட்',
            text: 'மாலை வணக்கம்! 6 PM முடிவுக்குப் பிறகு 8:00 PM-ல் 1, 4, 7 எண்டிங் அடிக்கடி வரும்.',
            time: '06:30 PM',
          },
          {
            id: 'starter_8pm_ta_2',
            nickname: 'பிரீதம்_K',
            text: '3-Digit: 417 மற்றும் 904 இன்றைய என் கணிப்பு. வேறு யாராவது 4 எண்டிங் பார்க்கிறீர்களா?',
            time: '06:37 PM',
          },
          {
            id: 'starter_8pm_ta_3',
            nickname: 'அனன்யா_G',
            text: 'அனைவருக்கும் நல்வாழ்த்துக்கள்! கண்ணியமாக 8:00 PM விவாதத்தில் பங்கேற்கவும்.',
            time: '06:42 PM',
          },
        ],
      },
    },
  },
};

export const ROOM_ORDER: RoomId[] = ['kerala', 'dear_1pm', 'dear_6pm', 'dear_8pm'];
