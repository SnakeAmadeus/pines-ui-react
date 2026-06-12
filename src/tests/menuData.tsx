/**
 * Menu-style dummy data from the Pines UI elements (dropdown-menu.html,
 * menubar.html, context-menu.html, command.html, navigation-menu.html).
 */
import type { ReactNode } from 'react';
import {
  CalendarIcon,
  CalculatorIcon,
  CloudIcon,
  CogSolidIcon,
  HomeSolidIcon,
  UsersSolidIcon,
  CreditCardIcon,
  GithubIcon,
  KeyboardIcon,
  LifeBuoyIcon,
  LogOutIcon,
  MailIcon,
  MessageSquareIcon,
  PlusCircleIcon,
  PlusIcon,
  SettingsIcon,
  SmileIcon,
  UserIcon,
  UserPlusIcon,
  UsersIcon,
} from './icons';

export type MenuEntry =
  | { type: 'label'; label: string }
  | { type: 'separator' }
  | {
      type: 'item';
      label: string;
      icon?: ReactNode;
      shortcut?: string;
      disabled?: boolean;
      inset?: boolean;
    }
  | { type: 'sub'; label: string; icon?: ReactNode; entries: MenuEntry[] };

// ---------------------------------------------------------------------------
// Dropdown Menu

export const dropdownMenuUser = {
  name: 'Adam Wathan',
  handle: '@adamwathan',
  avatar: 'https://cdn.devdojo.com/images/may2023/adam.jpeg',
};

export const dropdownMenuEntries: MenuEntry[] = [
  { type: 'label', label: 'My Account' },
  { type: 'separator' },
  { type: 'item', label: 'Profile', icon: UserIcon, shortcut: '⇧⌘P' },
  { type: 'item', label: 'Billing', icon: CreditCardIcon, shortcut: '⌘B' },
  { type: 'item', label: 'Settings', icon: SettingsIcon, shortcut: '⌘S' },
  { type: 'item', label: 'Keyboard shortcuts', icon: KeyboardIcon, shortcut: '⌘K' },
  { type: 'separator' },
  { type: 'item', label: 'Team', icon: UsersIcon },
  {
    type: 'sub',
    label: 'Invite users',
    icon: UserPlusIcon,
    entries: [
      { type: 'item', label: 'Email', icon: MailIcon },
      { type: 'item', label: 'Message', icon: MessageSquareIcon },
      { type: 'separator' },
      { type: 'item', label: 'More...', icon: PlusCircleIcon },
    ],
  },
  { type: 'item', label: 'New Team', icon: PlusIcon, shortcut: '⌘+T' },
  { type: 'separator' },
  { type: 'item', label: 'GitHub', icon: GithubIcon },
  { type: 'item', label: 'Support', icon: LifeBuoyIcon },
  { type: 'item', label: 'API', icon: CloudIcon, disabled: true },
  { type: 'separator' },
  { type: 'item', label: 'Log out', icon: LogOutIcon, shortcut: '⇧⌘Q' },
];

// ---------------------------------------------------------------------------
// Menubar

export interface MenubarMenuData {
  label: string;
  entries: MenuEntry[];
}

export const menubarMenus: MenubarMenuData[] = [
  {
    label: 'File',
    entries: [
      { type: 'item', label: 'New Tab', shortcut: '⌘T' },
      { type: 'item', label: 'New Window', shortcut: '⌘N' },
      { type: 'item', label: 'New Incognito Window', disabled: true },
      { type: 'separator' },
      {
        type: 'sub',
        label: 'Share',
        entries: [
          { type: 'item', label: 'Email link' },
          { type: 'item', label: 'Messages' },
          { type: 'item', label: 'Notes' },
        ],
      },
      { type: 'separator' },
      { type: 'item', label: 'Print', shortcut: '⌘P' },
    ],
  },
  {
    label: 'Edit',
    entries: [
      { type: 'item', label: 'Undo', shortcut: '⌘Z' },
      { type: 'item', label: 'Redo', shortcut: '⇧⌘Z' },
      { type: 'separator' },
      {
        type: 'sub',
        label: 'Find',
        entries: [
          { type: 'item', label: 'Search the web' },
          { type: 'separator' },
          { type: 'item', label: 'Find...' },
          { type: 'item', label: 'Find Next' },
          { type: 'item', label: 'Find Previous' },
        ],
      },
      { type: 'separator' },
      { type: 'item', label: 'Cut' },
      { type: 'item', label: 'Copy' },
      { type: 'item', label: 'Paste' },
    ],
  },
];

/** The View menu's checkable options and their initial state. */
export const menubarViewOptions = [
  { label: 'Always Show Bookmarks Bar', checked: false },
  { label: 'Always Show Full URLs', checked: true },
];

export const menubarViewEntries: MenuEntry[] = [
  { type: 'item', label: 'Reload', shortcut: '⌘R', inset: true },
  { type: 'item', label: 'Force Reload', shortcut: '⇧⌘R', disabled: true, inset: true },
  { type: 'separator' },
  { type: 'item', label: 'Toggle Fullscreen', inset: true },
  { type: 'separator' },
  { type: 'item', label: 'Hide Sidebar', inset: true },
];

export const menubarProfiles = ['Taylor Otwell', 'Adam Wathan', 'Caleb Porzio'];
export const menubarProfileDefault = 'Taylor Otwell';
export const menubarProfileActions = ['Edit...', 'Add Profile...'];

// ---------------------------------------------------------------------------
// Context Menu

export const contextMenuEntries: MenuEntry[] = [
  { type: 'item', label: 'Back', shortcut: '⌘[', inset: true },
  { type: 'item', label: 'Forward', shortcut: '⌘]', disabled: true, inset: true },
  { type: 'item', label: 'Reload', shortcut: '⌘R', inset: true },
  {
    type: 'sub',
    label: 'More Tools',
    entries: [
      { type: 'item', label: 'Save Page As...', shortcut: '⇧⌘S' },
      { type: 'item', label: 'Create Shortcut...' },
      { type: 'item', label: 'Name Window...' },
      { type: 'separator' },
      { type: 'item', label: 'Developer Tools' },
    ],
  },
];

/** Checkable options shown below the separator and their initial state. */
export const contextMenuOptions = [
  { label: 'Show Bookmarks Bar', shortcut: '⌘⇧B', checked: true },
  { label: 'Show Full URLs', checked: false },
];

export const contextMenuPeople = ['Adam Wathan', 'Caleb Porzio'];
export const contextMenuPersonDefault = 'Adam Wathan';

// ---------------------------------------------------------------------------
// Command

export interface CommandItemData {
  value: string;
  title: string;
  icon: ReactNode;
  shortcut?: string;
  searchOnly?: boolean;
}

export interface CommandGroupData {
  heading: string;
  items: CommandItemData[];
}

export const commandGroups: CommandGroupData[] = [
  {
    heading: 'Suggestions',
    items: [
      { value: 'calendar', title: 'Calendar', icon: CalendarIcon },
      { value: 'emoji', title: 'Search Emoji', icon: SmileIcon },
      { value: 'calculator', title: 'Calculator', icon: CalculatorIcon },
    ],
  },
  {
    heading: 'Settings',
    items: [
      { value: 'profile', title: 'Profile', icon: UserIcon, shortcut: '⌘P' },
      { value: 'billing', title: 'Billing', icon: CreditCardIcon, shortcut: '⌘B' },
      { value: 'settings', title: 'Settings', icon: SettingsIcon, shortcut: '⌘S' },
      {
        value: 'keyboard-settngs',
        title: 'Keyboard Settings',
        icon: KeyboardIcon,
        shortcut: '⌘K',
        searchOnly: true,
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Breadcrumbs (icons example)

export const breadcrumbsIconItems: Array<{ label: string; icon: ReactNode }> = [
  { label: 'Dashboard', icon: HomeSolidIcon },
  { label: 'Settings', icon: CogSolidIcon },
  { label: 'Users', icon: UsersSolidIcon },
];

export const breadcrumbsIconActive = 'Adam Wathan';

// ---------------------------------------------------------------------------
// Navigation Menu

export interface NavPanelLink {
  title: string;
  description: string;
}

export const navigationMenuData = {
  gettingStarted: {
    label: 'Getting started',
    promo: {
      title: 'Pines UI',
      description: 'An Alpine and Tailwind UI library',
    },
    links: [
      {
        title: 'Introduction',
        description: 'Re-usable elements built using Alpine JS and Tailwind CSS.',
      },
      {
        title: 'How to use',
        description: "Couldn't be easier. It is as simple as copy, paste, and preview.",
      },
      {
        title: 'Contributing',
        description: 'Feel free to contribute your expertise. All these elements are open-source.',
      },
    ] as NavPanelLink[],
  },
  learnMore: {
    label: 'Learn More',
    columns: [
      [
        {
          title: 'Tailwind CSS',
          description: 'A utility first CSS framework for building amazing websites.',
        },
        {
          title: 'Laravel',
          description: 'The perfect all-in-one framework for building amazing apps.',
        },
        {
          title: 'Pines UI',
          description: 'An Alpine JS and Tailwind CSS UI library for awesome people.',
        },
      ],
      [
        {
          title: 'AlpineJS',
          description: 'A framework without the complex setup or heavy dependencies.',
        },
        {
          title: 'Livewire',
          description: 'A seamless integration of server-side and client-side interactions.',
        },
        {
          title: 'Tails',
          description: 'The ultimate Tailwind CSS design tool that helps you craft beautiful websites.',
        },
      ],
    ] as NavPanelLink[][],
  },
  documentationLabel: 'Documentation',
};
