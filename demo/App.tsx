import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Accordion,
  AccordionItem,
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Banner,
  Breadcrumbs,
  BreadcrumbsItem,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardImage,
  CardTitle,
  Checkbox,
  Command,
  CommandGroup,
  CommandItem,
  ContextMenu,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSubmenu,
  CopyToClipboard,
  DatePicker,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSubmenu,
  DropdownMenuTrigger,
  FullScreenModal,
  FullScreenModalContent,
  FullScreenModalTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  ImageGallery,
  type ImageGalleryHandle,
  Marquee,
  MarqueeTrack,
  Menubar,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarSubmenu,
  Modal,
  ModalContent,
  ModalTitle,
  ModalTrigger,
  MonacoEditor,
  NavigationMenu,
  NavigationMenuContentLink,
  NavigationMenuItem,
  NavigationMenuLink,
  Pagination,
  Popover,
  PopoverButton,
  PopoverContent,
  PopoverTrigger,
  Progress,
  Quote,
  QuoteAuthor,
  RadioGroup,
  RadioGroupItem,
  RangeSlider,
  Rating,
  RetroGrid,
  Select,
  SelectItem,
  SlideOver,
  SlideOverContent,
  SlideOverTrigger,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextAnimation,
  TextInput,
  Textarea,
  ToastProvider,
  Tooltip,
  TypingEffect,
  Video,
  useToast,
  type BadgeSize,
  type BreadcrumbsSeparator,
  type ButtonProps,
  type ContextMenuVariant,
  type FullScreenModalVariant,
  type ModalVariant,
  type MonacoEditorHandle,
  type ProgressSize,
  type RangeSliderSize,
  type RangeSliderValuePosition,
  type RatingLabelPosition,
  type RatingVariant,
  type SlideOverPosition,
  type TableVariant,
  type TabsVariant,
  type TextAnimationHandle,
  type TextAnimationVariant,
  type ToastPosition,
  type ToastType,
  type TooltipPosition,
} from '../src';
import {
  CalendarDaysIcon,
  HomeCartIcon,
  MagicWandIcon,
  TerminalIcon,
  accordionItems,
  alertData,
  badgeText as defaultBadgeText,
  bannerData,
  breadcrumbActive,
  breadcrumbItems,
  breadcrumbsIconActive,
  breadcrumbsIconItems,
  PlusIcon,
  SlidersIcon,
  buttonText as defaultButtonText,
  cardData,
  checkboxLabel,
  commandGroups,
  contextMenuEntries,
  contextMenuOptions,
  contextMenuPeople,
  contextMenuPersonDefault,
  datePickerLabel,
  datePickerPlaceholder,
  dropdownMenuEntries,
  dropdownMenuUser,
  fullScreenModalData,
  galleryImages,
  hoverCardData,
  marqueeItems,
  menubarMenus,
  menubarProfileActions,
  menubarProfileDefault,
  menubarProfiles,
  menubarViewEntries,
  menubarViewOptions,
  modalData,
  navigationMenuData,
  paginationData,
  popoverData,
  quoteData,
  radioGroupOptions,
  retroGridTitle,
  selectItems,
  selectPlaceholder,
  selectSearchPlaceholder,
  slideOverTitle,
  switchLabel as defaultSwitchLabel,
  tableAction,
  tableHeaders,
  tablePeople,
  tabsData,
  textInputPlaceholder,
  textareaPlaceholder,
  toastData,
  tooltipData,
  typingTexts,
  videoSources,
  type MenuEntry,
} from '../src/tests';
import { codeSamples } from './codeSamples';

function Section({
  id,
  title,
  description,
  children,
  knobs,
  tall,
  plain,
}: {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
  knobs?: ReactNode;
  tall?: boolean;
  plain?: boolean;
}) {
  const [showCode, setShowCode] = useState(false);
  const code = codeSamples[id];

  return (
    <section id={id} className="section">
      <div className="section__header">
        <h2 className="section__title">{title}</h2>
        {code && (
          <div className="section__view-toggle" role="group" aria-label="View">
            <button
              type="button"
              className={!showCode ? 'is-active' : undefined}
              onClick={() => setShowCode(false)}
            >
              Preview
            </button>
            <button
              type="button"
              className={showCode ? 'is-active' : undefined}
              onClick={() => setShowCode(true)}
            >
              {'</> Code'}
            </button>
          </div>
        )}
      </div>
      <p className="section__description">{description}</p>
      {showCode && code ? (
        <pre className="section__code">
          <code>{code}</code>
        </pre>
      ) : (
        <>
          <div
            className={[
              'section__preview',
              tall && 'section__preview--tall',
              plain && 'section__preview--plain',
            ]
              .filter(Boolean)
              .join(' ')}
            style={knobs ? undefined : { borderRadius: '0.75rem' }}
          >
            {children}
          </div>
          {knobs && <div className="section__knobs">{knobs}</div>}
        </>
      )}
    </section>
  );
}

/** The white bordered trigger button used across demo sections. */
function SecondaryButton({ className, ...rest }: ButtonProps) {
  return (
    <Button
      className={['demo-btn-light', className].filter(Boolean).join(' ')}
      bgColor="#ffffff"
      textColor="#171717"
      {...rest}
    />
  );
}

function Knob({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="knob">
      <label>{label}</label>
      {children}
    </div>
  );
}

const NAV: Array<[string, string]> = [
  ['accordion', 'Accordion'],
  ['alert', 'Alert'],
  ['badge', 'Badge'],
  ['banner', 'Banner'],
  ['breadcrumbs', 'Breadcrumbs'],
  ['button', 'Button'],
  ['card', 'Card'],
  ['checkbox', 'Checkbox'],
  ['command', 'Command'],
  ['context-menu', 'Context Menu'],
  ['copy-to-clipboard', 'Copy to Clipboard'],
  ['date-picker', 'Date Picker'],
  ['dropdown-menu', 'Dropdown Menu'],
  ['full-screen-modal', 'Full Screen Modal'],
  ['hover-card', 'Hover Card'],
  ['image-gallery', 'Image Gallery'],
  ['marquee', 'Marquee'],
  ['menubar', 'Menubar'],
  ['modal', 'Modal'],
  ['monaco-editor', 'Monaco Editor'],
  ['navigation-menu', 'Navigation Menu'],
  ['pagination', 'Pagination'],
  ['popover', 'Popover'],
  ['progress', 'Progress'],
  ['quote', 'Quote'],
  ['radio-group', 'Radio Group'],
  ['range-slider', 'Range Slider'],
  ['rating', 'Rating'],
  ['retro-grid', 'Retro Grid'],
  ['select', 'Select'],
  ['slide-over', 'Slide Over'],
  ['switch', 'Switch'],
  ['table', 'Table'],
  ['tabs', 'Tabs'],
  ['text-animation', 'Text Animation'],
  ['text-input', 'Text Input'],
  ['textarea', 'Textarea'],
  ['toast', 'Toast'],
  ['tooltip', 'Tooltip'],
  ['typing-effect', 'Typing Effect'],
  ['video', 'Video'],
];

function renderDropdownEntries(entries: MenuEntry[]): ReactNode {
  return entries.map((entry, i) => {
    switch (entry.type) {
      case 'label':
        return <DropdownMenuLabel key={i}>{entry.label}</DropdownMenuLabel>;
      case 'separator':
        return <DropdownMenuSeparator key={i} />;
      case 'sub':
        return (
          <DropdownMenuSubmenu key={i} label={entry.label} icon={entry.icon}>
            {renderDropdownEntries(entry.entries)}
          </DropdownMenuSubmenu>
        );
      case 'item':
        return (
          <DropdownMenuItem key={i} icon={entry.icon} shortcut={entry.shortcut} disabled={entry.disabled}>
            {entry.label}
          </DropdownMenuItem>
        );
    }
  });
}

function renderMenubarEntries(entries: MenuEntry[]): ReactNode {
  return entries.map((entry, i) => {
    switch (entry.type) {
      case 'separator':
        return <MenubarSeparator key={i} />;
      case 'sub':
        return (
          <MenubarSubmenu key={i} label={entry.label}>
            {renderMenubarEntries(entry.entries)}
          </MenubarSubmenu>
        );
      case 'item':
        // no inset needed — items align automatically when any sibling
        // carries a gutter adornment
        return (
          <MenubarItem key={i} shortcut={entry.shortcut} disabled={entry.disabled}>
            {entry.label}
          </MenubarItem>
        );
      default:
        return null;
    }
  });
}

function renderContextEntries(entries: MenuEntry[]): ReactNode {
  return entries.map((entry, i) => {
    switch (entry.type) {
      case 'separator':
        return <ContextMenuSeparator key={i} />;
      case 'sub':
        return (
          <ContextMenuSubmenu key={i} label={entry.label}>
            {renderContextEntries(entry.entries)}
          </ContextMenuSubmenu>
        );
      case 'item':
        // no inset needed — items align automatically when any sibling
        // carries a gutter adornment
        return (
          <ContextMenuItem key={i} shortcut={entry.shortcut} disabled={entry.disabled}>
            {entry.label}
          </ContextMenuItem>
        );
      default:
        return null;
    }
  });
}

function ContextMenuSection() {
  const [options, setOptions] = useState(contextMenuOptions.map((o) => o.checked));
  const [person, setPerson] = useState(contextMenuPersonDefault);
  const [variant, setVariant] = useState<ContextMenuVariant>('normal');
  const [hoverBg, setHoverBg] = useState('#f5f5f5');
  const [hoverText, setHoverText] = useState('#404040');

  return (
    <Section
      id="context-menu"
      title="Context Menu"
      description="Right-click the dashed area. Items auto-align when any sibling has a gutter mark; the People radio group binds to a React state."
      knobs={
        <>
          <Knob label="variant">
            <select value={variant} onChange={(e) => setVariant(e.target.value as ContextMenuVariant)}>
              <option>normal</option>
              <option>compact</option>
            </select>
          </Knob>
          <Knob label="hoverBgColor (options + people)">
            <input type="color" value={hoverBg} onChange={(e) => setHoverBg(e.target.value)} />
          </Knob>
          <Knob label="hoverTextColor (options + people)">
            <input type="color" value={hoverText} onChange={(e) => setHoverText(e.target.value)} />
          </Knob>
          <Knob label="selected person (state)">
            <code>{person}</code>
          </Knob>
        </>
      }
      tall
    >
      <ContextMenu
        variant={variant}
        trigger={<div className="demo-context-area">Right click here</div>}
      >
        {renderContextEntries(contextMenuEntries)}
        <ContextMenuSeparator />
        {contextMenuOptions.map((option, i) => (
          <ContextMenuItem
            key={option.label}
            shortcut={option.shortcut}
            checked={options[i]}
            keepOpen
            hoverBgColor={hoverBg}
            hoverTextColor={hoverText}
            onSelect={() =>
              setOptions((cur) => cur.map((checked, j) => (j === i ? !checked : checked)))
            }
          >
            {option.label}
          </ContextMenuItem>
        ))}
        <ContextMenuSeparator />
        <ContextMenuLabel>People</ContextMenuLabel>
        <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
          {contextMenuPeople.map((name) => (
            <ContextMenuRadioItem
              key={name}
              value={name}
              hoverBgColor={hoverBg}
              hoverTextColor={hoverText}
            >
              {name}
            </ContextMenuRadioItem>
          ))}
        </ContextMenuRadioGroup>
      </ContextMenu>
    </Section>
  );
}

function MenubarSection() {
  const [viewOptions, setViewOptions] = useState(menubarViewOptions.map((o) => o.checked));
  const [profile, setProfile] = useState(menubarProfileDefault);
  const [menuBarOpen, setMenuBarOpen] = useState(false);
  const [menuBarMenu, setMenuBarMenu] = useState<string | null>(null);
  const [hoverBg, setHoverBg] = useState('#f5f5f5');
  const [hoverText, setHoverText] = useState('#171717');

  return (
    <Section
      id="menubar"
      title="Menubar"
      description="A desktop-app style menu bar: click to open, hover to switch menus, with checks, radio groups, safe-triangle submenus, and auto-aligned items."
      knobs={
        <>
          <Knob label="menuBarOpen (state)">
            <input
              type="checkbox"
              checked={menuBarOpen}
              onChange={(e) => setMenuBarOpen(e.target.checked)}
            />
          </Knob>
          <Knob label="menuBarMenu (state)">
            <code>{menuBarMenu ?? 'null'}</code>
          </Knob>
          <Knob label="hover colors (profiles)">
            <input type="color" value={hoverBg} onChange={(e) => setHoverBg(e.target.value)} />
            <input type="color" value={hoverText} onChange={(e) => setHoverText(e.target.value)} />
          </Knob>
        </>
      }
      tall
    >
      <Menubar
        menuBarOpen={menuBarOpen}
        onOpenChange={setMenuBarOpen}
        menuBarMenu={menuBarMenu}
        onMenuChange={setMenuBarMenu}
      >
        {menubarMenus.map((menu) => (
          <MenubarMenu key={menu.label} label={menu.label} value={menu.label.toLowerCase()}>
            {renderMenubarEntries(menu.entries)}
          </MenubarMenu>
        ))}
        <MenubarMenu label="View" value="view">
          {menubarViewOptions.map((option, i) => (
            <MenubarItem
              key={option.label}
              checked={viewOptions[i]}
              onSelect={() =>
                setViewOptions((cur) => cur.map((checked, j) => (j === i ? !checked : checked)))
              }
            >
              {option.label}
            </MenubarItem>
          ))}
          <MenubarSeparator />
          {renderMenubarEntries(menubarViewEntries)}
        </MenubarMenu>
        <MenubarMenu label="Profiles" value="profiles">
          <MenubarLabel>Switch profile</MenubarLabel>
          <MenubarRadioGroup value={profile} onValueChange={setProfile}>
            {menubarProfiles.map((name) => (
              <MenubarRadioItem
                key={name}
                value={name}
                hoverBgColor={hoverBg}
                hoverTextColor={hoverText}
              >
                {name}
              </MenubarRadioItem>
            ))}
          </MenubarRadioGroup>
          <MenubarSeparator />
          <MenubarItem>{menubarProfileActions[0]}</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>{menubarProfileActions[1]}</MenubarItem>
        </MenubarMenu>
      </Menubar>
    </Section>
  );
}

function ToastSection() {
  const { toast } = useToast();
  const [type, setType] = useState<ToastType>('default');
  const [position, setPosition] = useState<ToastPosition>('top-center');

  return (
    <Section
      id="toast"
      title="Toast"
      description="Stacked notifications via ToastProvider + useToast(). Pass a per-toast position to summon it anywhere on screen; each position gets its own stack."
      knobs={
        <>
          <Knob label="type">
            <select value={type} onChange={(e) => setType(e.target.value as ToastType)}>
              {['default', 'success', 'info', 'warning', 'danger'].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Knob>
          <Knob label="position">
            <select value={position} onChange={(e) => setPosition(e.target.value as ToastPosition)}>
              {['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'].map(
                (p) => (
                  <option key={p}>{p}</option>
                ),
              )}
            </select>
          </Knob>
        </>
      }
    >
      <SecondaryButton
        onClick={() =>
          toast({
            title: toastData.titles[type],
            description: toastData.description,
            type,
            position,
          })
        }
      >
        Show Toast
      </SecondaryButton>
    </Section>
  );
}

function ProgressSection() {
  const [value, setValue] = useState(0);
  const [running, setRunning] = useState(true);
  const [size, setSize] = useState<ProgressSize>('normal');
  const [color, setColor] = useState('');
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    if (!running) return;
    timer.current = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 1)), 100);
    return () => clearInterval(timer.current);
  }, [running]);

  return (
    <Section
      id="progress"
      title="Progress"
      description="A progress bar with an animated fill, adjustable size and color."
      knobs={
        <>
          <Knob label="animate">
            <input type="checkbox" checked={running} onChange={(e) => setRunning(e.target.checked)} />
          </Knob>
          <Knob label="value">
            <input
              type="range"
              min={0}
              max={100}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
            />
          </Knob>
          <Knob label="size">
            <select value={size} onChange={(e) => setSize(e.target.value as ProgressSize)}>
              <option>normal</option>
              <option>small</option>
            </select>
          </Knob>
          <Knob label="color (empty = default)">
            <input type="color" value={color || '#000000'} onChange={(e) => setColor(e.target.value)} />
            <button onClick={() => setColor('')}>reset</button>
          </Knob>
        </>
      }
    >
      <div style={{ width: '100%', maxWidth: '24rem' }}>
        <Progress value={value} size={size} color={color || undefined} />
      </div>
    </Section>
  );
}

export function App() {
  // knob state
  const [buttonText, setButtonText] = useState(defaultButtonText);
  const [buttonBgColor, setButtonBgColor] = useState('#0a0a0a');
  const [buttonTextColor, setButtonTextColor] = useState('#ffffff');
  const [buttonIcon, setButtonIcon] = useState<'none' | 'before' | 'after'>('none');
  const [bannerVisible, setBannerVisible] = useState(true);
  const [checkboxChecked, setCheckboxChecked] = useState(true);
  const [selectSearchable, setSelectSearchable] = useState(false);
  const [clipboardText, setClipboardText] = useState('npm install pines-ui-react');
  const [clipboardSuccessBg, setClipboardSuccessBg] = useState('#ffffff');
  const [clipboardSuccessText, setClipboardSuccessText] = useState('#22c55e');
  const [clipboardShowText, setClipboardShowText] = useState(true);
  const [dropdownTheme, setDropdownTheme] = useState('light');
  const [fsmOpen, setFsmOpen] = useState(false);
  const [fsmVariant, setFsmVariant] = useState<FullScreenModalVariant>('default');
  const [fsmSideImage, setFsmSideImage] = useState(true);
  const [fsmSidePos, setFsmSidePos] = useState<'left' | 'right'>('left');
  const [hoverCardHovered, setHoverCardHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalVariant, setModalVariant] = useState<ModalVariant>('default');
  const [monacoRound, setMonacoRound] = useState(false);
  const monacoRef = useRef<MonacoEditorHandle>(null);
  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const [navMenu, setNavMenu] = useState<string | null>(null);
  const [pagHoverBg, setPagHoverBg] = useState('#f9fafb');
  const [pagHoverText, setPagHoverText] = useState('#171717');
  const [pagHoverUnderline, setPagHoverUnderline] = useState(true);
  const [popoverArrowKnob, setPopoverArrowKnob] = useState(true);
  const [popoverOpenState, setPopoverOpenState] = useState(false);
  const [popoverButtonText, setPopoverButtonText] = useState('');
  const [popoverIconPos, setPopoverIconPos] = useState<'before' | 'after'>('before');
  const [radioHoverCursor, setRadioHoverCursor] = useState(true);
  const [slideOverPos, setSlideOverPos] = useState<SlideOverPosition>('right');
  const [slideOverDuration, setSlideOverDuration] = useState(500);
  const [switchOnColor, setSwitchOnColor] = useState('#2563eb');
  const [tableVariant, setTableVariant] = useState<TableVariant>('normal');
  const [tabsVariant, setTabsVariant] = useState<TabsVariant>('normal');
  const [textAnimVariant, setTextAnimVariant] = useState<TextAnimationVariant>('scale');
  const textAnimRef = useRef<TextAnimationHandle>(null);
  const [galleryOpened, setGalleryOpened] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(1);
  const galleryRef = useRef<ImageGalleryHandle>(null);
  const [dropdownHoverBg, setDropdownHoverBg] = useState('#f5f5f5');
  const [dropdownHoverText, setDropdownHoverText] = useState('#404040');
  const [breadcrumbsBorder, setBreadcrumbsBorder] = useState(true);
  const [breadcrumbsSeparator, setBreadcrumbsSeparator] = useState<BreadcrumbsSeparator>('>');
  const [badgeText, setBadgeText] = useState(defaultBadgeText);
  const [badgeBgColor, setBadgeBgColor] = useState('#000000');
  const [badgeTextColor, setBadgeTextColor] = useState('#ffffff');
  const [badgeSize, setBadgeSize] = useState<BadgeSize>('small');
  const [accordionHoverUnderline, setAccordionHoverUnderline] = useState(true);
  const [accordionHoverShade, setAccordionHoverShade] = useState(false);
  const [alertIcon, setAlertIcon] = useState(true);
  const [tooltipPos, setTooltipPos] = useState<TooltipPosition>('top');
  const [tooltipArrow, setTooltipArrow] = useState(true);
  const [tooltipText, setTooltipText] = useState(tooltipData.text);
  const [tooltipBgColor, setTooltipBgColor] = useState('#171717');
  const [tooltipTextColor, setTooltipTextColor] = useState('#ffffff');
  const [switchLabel, setSwitchLabel] = useState(defaultSwitchLabel);
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(paginationData.totalResults / paginationData.perPage);
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingValue, setRatingValue] = useState(0);
  const [ratingLabelPos, setRatingLabelPos] = useState<RatingLabelPosition>('top');
  const [ratingReset, setRatingReset] = useState(false);
  const [ratingVariant, setRatingVariant] = useState<RatingVariant>('default');
  const [sliderSize, setSliderSize] = useState<RangeSliderSize>('medium');
  const [sliderTrack, setSliderTrack] = useState('#e5e5e5');
  const [sliderThumb, setSliderThumb] = useState('#2563eb');
  const [sliderValuePos, setSliderValuePos] = useState<RangeSliderValuePosition | 'none'>('right');
  const [marqueeDuration, setMarqueeDuration] = useState(20);
  const [sliderValue, setSliderValue] = useState(50);
  const [textareaAutoResize, setTextareaAutoResize] = useState(false);
  const [textareaResizable, setTextareaResizable] = useState(true);
  const [textareaMinHeight, setTextareaMinHeight] = useState(80);
  const [textareaMaxHeight, setTextareaMaxHeight] = useState(200);

  const showingFrom = (page - 1) * paginationData.perPage + 1;
  const showingTo = Math.min(page * paginationData.perPage, paginationData.totalResults);

  return (
    <ToastProvider position="top-center">
      <div className="demo">
        <aside className="demo__sidebar">
          <span className="demo__logo">Pines UI · React</span>
          <p className="demo__tagline">React 19 port of the Pines UI library</p>
          <nav className="demo__nav">
            {NAV.map(([id, label]) => (
              <a key={id} className="demo__nav-link" href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <main className="demo__main">
          <div className="demo__intro">
            <h1>Pines UI React</h1>
            <p>
              A React 19 port of <a href="https://devdojo.com/pines">Pines UI</a> (originally Alpine
              JS + Tailwind CSS) rebuilt as pure <code>.tsx</code> + <code>.scss</code> components.
              Import from <code>pines-ui-react</code> and add{' '}
              <code>import 'pines-ui-react/styles.css'</code>. The previews use the same sample data
              as the official Pines demos, bound from <code>src/tests/</code>.
            </p>
          </div>

          <Section
            id="accordion"
            title="Accordion"
            description="Toggleable sections; opening one closes the others. Items handle rich text and centered images; no keys needed."
            knobs={
              <>
                <Knob label="hoverUnderline">
                  <input
                    type="checkbox"
                    checked={accordionHoverUnderline}
                    onChange={(e) => setAccordionHoverUnderline(e.target.checked)}
                  />
                </Knob>
                <Knob label="hoverShade">
                  <input
                    type="checkbox"
                    checked={accordionHoverShade}
                    onChange={(e) => setAccordionHoverShade(e.target.checked)}
                  />
                </Knob>
              </>
            }
          >
            <div style={{ width: '100%', maxWidth: '32rem' }}>
              <Accordion hoverUnderline={accordionHoverUnderline} hoverShade={accordionHoverShade}>
                {accordionItems.map((item) => (
                  <AccordionItem key={item.title} title={item.title}>
                    {item.content}
                  </AccordionItem>
                ))}
                {/* static items need no key — the Accordion assigns stable ones */}
                <AccordionItem title="Can items contain rich content?">
                  <p>
                    Yes — items handle <b>bold text</b>, <span>spans</span>,{' '}
                    <a href="https://devdojo.com/pines">links</a>,
                    <br />
                    line breaks, and paragraphs like this one.
                  </p>
                  <img
                    src={galleryImages[0].src}
                    alt={galleryImages[0].alt}
                    style={{ maxWidth: '14rem' }}
                  />
                  <p>Images render block-level and centered by default.</p>
                </AccordionItem>
              </Accordion>
            </div>
          </Section>

          <Section
            id="alert"
            title="Alert"
            description="A bordered message box with optional icon, title, and description."
            knobs={
              <Knob label="icon">
                <input
                  type="checkbox"
                  checked={alertIcon}
                  onChange={(e) => setAlertIcon(e.target.checked)}
                />
              </Knob>
            }
          >
            <div style={{ width: '100%', maxWidth: '32rem' }}>
              <Alert icon={alertIcon ? TerminalIcon : undefined}>
                <AlertTitle>{alertData.title}</AlertTitle>
                <AlertDescription>{alertData.description}</AlertDescription>
              </Alert>
            </div>
          </Section>

          <Section
            id="badge"
            title="Badge"
            description="A small pill for statuses and counts, with adjustable colors and size."
            knobs={
              <>
                <Knob label="text">
                  <input type="text" value={badgeText} onChange={(e) => setBadgeText(e.target.value)} />
                </Knob>
                <Knob label="bgColor">
                  <input
                    type="color"
                    value={badgeBgColor}
                    onChange={(e) => setBadgeBgColor(e.target.value)}
                  />
                </Knob>
                <Knob label="textColor">
                  <input
                    type="color"
                    value={badgeTextColor}
                    onChange={(e) => setBadgeTextColor(e.target.value)}
                  />
                </Knob>
                <Knob label="size">
                  <select value={badgeSize} onChange={(e) => setBadgeSize(e.target.value as BadgeSize)}>
                    <option>small</option>
                    <option>medium</option>
                    <option>large</option>
                  </select>
                </Knob>
              </>
            }
          >
            <Badge bgColor={badgeBgColor} textColor={badgeTextColor} size={badgeSize}>
              {badgeText}
            </Badge>
          </Section>

          <Section
            id="banner"
            title="Banner"
            description="An announcement bar that slides in within its container. Visibility is controlled via the bannerVisible prop."
            plain
            knobs={
              <Knob label="bannerVisible">
                <input
                  type="checkbox"
                  checked={bannerVisible}
                  onChange={(e) => setBannerVisible(e.target.checked)}
                />
              </Knob>
            }
          >
            <Banner bannerVisible={bannerVisible} lead={bannerData.lead} icon={MagicWandIcon}>
              {bannerData.message}
            </Banner>
          </Section>

          <Section
            id="breadcrumbs"
            title="Breadcrumbs"
            description="A navigation trail; separators are inserted automatically between items, which may combine an icon with text."
            knobs={
              <>
                <Knob label="showBorder">
                  <input
                    type="checkbox"
                    checked={breadcrumbsBorder}
                    onChange={(e) => setBreadcrumbsBorder(e.target.checked)}
                  />
                </Knob>
                <Knob label="separator">
                  <select
                    value={breadcrumbsSeparator}
                    onChange={(e) => setBreadcrumbsSeparator(e.target.value as BreadcrumbsSeparator)}
                  >
                    {['>', '/', '|', '\\'].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Knob>
              </>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
              <Breadcrumbs showBorder={breadcrumbsBorder} separator={breadcrumbsSeparator}>
                <BreadcrumbsItem href="#breadcrumbs" aria-label="Home">
                  {HomeCartIcon}
                </BreadcrumbsItem>
                {breadcrumbItems.map((item) => (
                  <BreadcrumbsItem key={item} href="#breadcrumbs">
                    {item}
                  </BreadcrumbsItem>
                ))}
                <BreadcrumbsItem active>{breadcrumbActive}</BreadcrumbsItem>
              </Breadcrumbs>
              <Breadcrumbs showBorder={breadcrumbsBorder} separator={breadcrumbsSeparator}>
                {breadcrumbsIconItems.map((item) => (
                  <BreadcrumbsItem key={item.label} href="#breadcrumbs" icon={item.icon}>
                    {item.label}
                  </BreadcrumbsItem>
                ))}
                <BreadcrumbsItem active>{breadcrumbsIconActive}</BreadcrumbsItem>
              </Breadcrumbs>
            </div>
          </Section>

          <Section
            id="button"
            title="Button"
            description="The standard Pines button with adjustable colors; add a single icon before or after the text."
            knobs={
              <>
                <Knob label="text">
                  <input
                    type="text"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                  />
                </Knob>
                <Knob label="bgColor">
                  <input
                    type="color"
                    value={buttonBgColor}
                    onChange={(e) => setButtonBgColor(e.target.value)}
                  />
                </Knob>
                <Knob label="textColor">
                  <input
                    type="color"
                    value={buttonTextColor}
                    onChange={(e) => setButtonTextColor(e.target.value)}
                  />
                </Knob>
                <Knob label="icon">
                  <select
                    value={buttonIcon}
                    onChange={(e) => setButtonIcon(e.target.value as 'none' | 'before' | 'after')}
                  >
                    <option>none</option>
                    <option>before</option>
                    <option>after</option>
                  </select>
                </Knob>
              </>
            }
          >
            <Button bgColor={buttonBgColor} textColor={buttonTextColor}>
              {buttonIcon === 'before' && PlusIcon}
              {buttonText}
              {buttonIcon === 'after' && PlusIcon}
            </Button>
          </Section>

          <Section id="card" title="Card" description="A content card with image, title, description, and action." tall>
            <Card>
              <CardImage src={cardData.image} alt={cardData.title} />
              <CardContent>
                <CardTitle>{cardData.title}</CardTitle>
                <CardDescription>{cardData.description}</CardDescription>
                <Button style={{ width: '100%', height: '2.5rem' }}>{cardData.button}</Button>
              </CardContent>
            </Card>
          </Section>

          <Section
            id="checkbox"
            title="Checkbox"
            description="A styled checkbox with a label; the checked value binds to a React state."
            knobs={
              <>
                <Knob label="checked (same state)">
                  <input
                    type="checkbox"
                    checked={checkboxChecked}
                    onChange={(e) => setCheckboxChecked(e.target.checked)}
                  />
                </Knob>
                <Knob label="state value">
                  <code>{String(checkboxChecked)}</code>
                </Knob>
              </>
            }
          >
            <Checkbox
              checked={checkboxChecked}
              onChange={(e) => setCheckboxChecked(e.target.checked)}
            >
              {checkboxLabel}
            </Checkbox>
          </Section>

          <Section
            id="command"
            title="Command"
            description="A command palette with search filtering, grouped items, and arrow-key navigation."
            tall
          >
            <div style={{ width: '100%', maxWidth: '36rem' }}>
              <Command onSelect={(value) => console.log('command:', value)}>
                {commandGroups.map((group) => (
                  <CommandGroup key={group.heading} heading={group.heading}>
                    {group.items.map((item) => (
                      <CommandItem
                        key={item.value}
                        value={item.value}
                        icon={item.icon}
                        shortcut={item.shortcut}
                        searchOnly={item.searchOnly}
                      >
                        {item.title}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
              </Command>
            </div>
          </Section>

          <ContextMenuSection />

          <Section
            id="copy-to-clipboard"
            title="Copy to Clipboard"
            description="Copies the given text and confirms with a temporary success state with customizable colors."
            knobs={
              <>
                <Knob label="text">
                  <input
                    type="text"
                    value={clipboardText}
                    onChange={(e) => setClipboardText(e.target.value)}
                  />
                </Knob>
                <Knob label="successBgColor">
                  <input
                    type="color"
                    value={clipboardSuccessBg}
                    onChange={(e) => setClipboardSuccessBg(e.target.value)}
                  />
                </Knob>
                <Knob label="successTextColor">
                  <input
                    type="color"
                    value={clipboardSuccessText}
                    onChange={(e) => setClipboardSuccessText(e.target.value)}
                  />
                </Knob>
                <Knob label="showText">
                  <input
                    type="checkbox"
                    checked={clipboardShowText}
                    onChange={(e) => setClipboardShowText(e.target.checked)}
                  />
                </Knob>
              </>
            }
          >
            <CopyToClipboard
              text={clipboardText}
              successBgColor={clipboardSuccessBg}
              successTextColor={clipboardSuccessText}
              showText={clipboardShowText}
            />
          </Section>

          <Section
            id="date-picker"
            title="Date Picker"
            description="A calendar dropdown with month navigation, today highlighting, and multiple output formats."
            tall
          >
            <div>
              <label className="demo-field-label">{datePickerLabel}</label>
              <DatePicker
                format="M d, Y"
                placeholder={datePickerPlaceholder}
                onValueChange={(date, formatted) => console.log('picked:', date, formatted)}
              />
            </div>
          </Section>

          <Section
            id="dropdown-menu"
            title="Dropdown Menu"
            description="A menu with labels, items, shortcuts, separators, a safe-triangle hover submenu, and a radio group bound to a React state."
            knobs={
              <>
                <Knob label="hoverBgColor (theme items)">
                  <input
                    type="color"
                    value={dropdownHoverBg}
                    onChange={(e) => setDropdownHoverBg(e.target.value)}
                  />
                </Knob>
                <Knob label="hoverTextColor (theme items)">
                  <input
                    type="color"
                    value={dropdownHoverText}
                    onChange={(e) => setDropdownHoverText(e.target.value)}
                  />
                </Knob>
                <Knob label="theme (state)">
                  <code>{dropdownTheme}</code>
                </Knob>
              </>
            }
            tall
          >
            <DropdownMenu>
              <DropdownMenuTrigger>
                <button type="button" className="demo-user-trigger">
                  <img src={dropdownMenuUser.avatar} alt={dropdownMenuUser.name} />
                  <span className="demo-user-trigger__meta">
                    <span>{dropdownMenuUser.name}</span>
                    <span className="demo-user-trigger__handle">{dropdownMenuUser.handle}</span>
                  </span>
                  <svg
                    className="demo-user-trigger__chevrons"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                  </svg>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {renderDropdownEntries(dropdownMenuEntries)}
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Theme</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={dropdownTheme} onValueChange={setDropdownTheme}>
                  {['light', 'dark', 'system'].map((theme) => (
                    <DropdownMenuRadioItem
                      key={theme}
                      value={theme}
                      hoverBgColor={dropdownHoverBg}
                      hoverTextColor={dropdownHoverText}
                    >
                      {theme[0].toUpperCase() + theme.slice(1)}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </Section>

          <Section
            id="full-screen-modal"
            title="Full Screen Modal"
            description="A modal that covers the whole viewport, with Escape and a close button. fullscreenModal binds the open state; 'slide' enters from the bottom."
            knobs={
              <>
                <Knob label="variant">
                  <select
                    value={fsmVariant}
                    onChange={(e) => setFsmVariant(e.target.value as FullScreenModalVariant)}
                  >
                    <option>default</option>
                    <option>slide</option>
                  </select>
                </Knob>
                <Knob label="fullscreenModal (state)">
                  <input
                    type="checkbox"
                    checked={fsmOpen}
                    onChange={(e) => setFsmOpen(e.target.checked)}
                  />
                </Knob>
                <Knob label="sideImage">
                  <input
                    type="checkbox"
                    checked={fsmSideImage}
                    onChange={(e) => setFsmSideImage(e.target.checked)}
                  />
                </Knob>
                <Knob label="sideImagePosition">
                  <select
                    value={fsmSidePos}
                    onChange={(e) => setFsmSidePos(e.target.value as 'left' | 'right')}
                  >
                    <option>left</option>
                    <option>right</option>
                  </select>
                </Knob>
              </>
            }
          >
            <FullScreenModal
              fullscreenModal={fsmOpen}
              onOpenChange={setFsmOpen}
              variant={fsmVariant}
            >
              <FullScreenModalTrigger>
                <SecondaryButton>Preview</SecondaryButton>
              </FullScreenModalTrigger>
              <FullScreenModalContent
                sideImage={fsmSideImage ? fullScreenModalData.sideImage : undefined}
                sideImagePosition={fsmSidePos}
              >
                <div className="demo-signup">
                  <h1>{fullScreenModalData.heading}</h1>
                  <p className="demo-signup__sub">{fullScreenModalData.subheading}</p>
                  <div className="demo-signup__form">
                    <TextInput placeholder={fullScreenModalData.emailPlaceholder} />
                    <Button style={{ width: '100%', height: '2.5rem' }}>
                      {fullScreenModalData.primaryButton}
                    </Button>
                    <div className="demo-signup__divider">
                      <span>{fullScreenModalData.divider}</span>
                    </div>
                    <SecondaryButton style={{ width: '100%' }}>
                      {fullScreenModalData.githubButton}
                    </SecondaryButton>
                  </div>
                  <p className="demo-signup__footer">
                    {fullScreenModalData.loginPrompt}{' '}
                    <a href="#full-screen-modal">{fullScreenModalData.loginLink}</a>
                  </p>
                  <p className="demo-signup__footer">{fullScreenModalData.terms}</p>
                </div>
              </FullScreenModalContent>
            </FullScreenModal>
          </Section>

          <Section
            id="hover-card"
            title="Hover Card"
            description="Reveals a rich preview card after hovering the trigger (hoverCardDelay 600ms in, hoverCardLeaveDelay 500ms out); hoverCardHovered binds the visibility."
            knobs={
              <Knob label="hoverCardHovered (state)">
                <input
                  type="checkbox"
                  checked={hoverCardHovered}
                  onChange={(e) => setHoverCardHovered(e.target.checked)}
                />
              </Knob>
            }
            tall
          >
            <HoverCard
              hoverCardHovered={hoverCardHovered}
              onHoveredChange={setHoverCardHovered}
              hoverCardDelay={600}
              hoverCardLeaveDelay={500}
            >
              <HoverCardTrigger>
                <a href="#hover-card">{hoverCardData.handle}</a>
              </HoverCardTrigger>
              <HoverCardContent>
                <img
                  src={hoverCardData.avatar}
                  alt={`${hoverCardData.handle} image`}
                  style={{ width: '3.5rem', height: '3.5rem', borderRadius: '9999px' }}
                />
                <div>
                  <h1>{hoverCardData.handle}</h1>
                  <p style={{ color: '#4b5563' }}>{hoverCardData.description}</p>
                  <footer className="demo-joined">
                    <span className="demo-joined__icon">{CalendarDaysIcon}</span>
                    <span>{hoverCardData.joined}</span>
                  </footer>
                </div>
              </HoverCardContent>
            </HoverCard>
          </Section>

          <Section
            id="image-gallery"
            title="Image Gallery"
            description="A thumbnail grid that opens a lightbox with previous/next controls and arrow-key navigation; the opened state and active image bind to React state, and the official methods are callable through a ref."
            knobs={
              <>
                <Knob label="imageGalleryOpened (state)">
                  <input
                    type="checkbox"
                    checked={galleryOpened}
                    onChange={(e) => setGalleryOpened(e.target.checked)}
                  />
                </Knob>
                <Knob label="imageGalleryImageIndex (state)">
                  <code>{galleryIndex}</code>
                </Knob>
                <Knob label="ref methods">
                  <button onClick={() => galleryRef.current?.imageGalleryPrev()}>prev()</button>
                  <button onClick={() => galleryRef.current?.imageGalleryNext()}>next()</button>
                </Knob>
              </>
            }
            tall
          >
            <ImageGallery
              ref={galleryRef}
              columns={5}
              images={galleryImages}
              imageGalleryOpened={galleryOpened}
              onOpenedChange={setGalleryOpened}
              onActiveImageChange={(index) => setGalleryIndex(index)}
            />
          </Section>

          <Section
            id="marquee"
            title="Marquee"
            description="An infinitely scrolling strip; stack multiple MarqueeTracks with their own slideDirection and the container grows to fit. (The official demo scrolls brand logos; their names stand in here.)"
            plain
            knobs={
              <Knob label="duration (s)">
                <input
                  type="range"
                  min={5}
                  max={40}
                  value={marqueeDuration}
                  onChange={(e) => setMarqueeDuration(Number(e.target.value))}
                />
              </Knob>
            }
          >
            <Marquee duration={marqueeDuration}>
              <MarqueeTrack slideDirection="left">
                {marqueeItems.map((item) => (
                  <span key={item}>{item}</span>
                ))}
                <a href="https://devdojo.com/pines">Pines UI</a>
              </MarqueeTrack>
              <MarqueeTrack slideDirection="right">
                {[...marqueeItems].reverse().map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </MarqueeTrack>
            </Marquee>
          </Section>

          <MenubarSection />

          <Section
            id="modal"
            title="Modal"
            description="A centered dialog with overlay, scale/fade transitions, Escape, and click-away; modalOpen binds the open state, and the blur variants restyle the overlay and panel."
            knobs={
              <>
                <Knob label="variant">
                  <select
                    value={modalVariant}
                    onChange={(e) => setModalVariant(e.target.value as ModalVariant)}
                  >
                    <option>default</option>
                    <option>white-blur</option>
                    <option>dim-blur</option>
                  </select>
                </Knob>
                <Knob label="modalOpen (state)">
                  <input
                    type="checkbox"
                    checked={modalOpen}
                    onChange={(e) => setModalOpen(e.target.checked)}
                  />
                </Knob>
              </>
            }
          >
            <Modal modalOpen={modalOpen} onOpenChange={setModalOpen} variant={modalVariant}>
              <ModalTrigger>
                <SecondaryButton>Open</SecondaryButton>
              </ModalTrigger>
              <ModalContent>
                <ModalTitle>{modalData.title}</ModalTitle>
                <p>{modalData.body}</p>
              </ModalContent>
            </Modal>
          </Section>

          <Section
            id="monaco-editor"
            title="Monaco Editor"
            description="A code editor powered by Monaco (loaded from a CDN at runtime) with the Pines 'blackboard' theme and the official monaco* properties."
            plain
            knobs={
              <>
                <Knob label="roundBorder">
                  <input
                    type="checkbox"
                    checked={monacoRound}
                    onChange={(e) => setMonacoRound(e.target.checked)}
                  />
                </Knob>
                <Knob label="ref methods">
                  <button onClick={() => monacoRef.current?.monacoEditorFocus()}>
                    monacoEditorFocus()
                  </button>
                </Knob>
              </>
            }
          >
            <MonacoEditor
              ref={monacoRef}
              monacoLanguage="html"
              monacoPlaceholderText="Start typing here"
              roundBorder={monacoRound}
              monacoEditor={(editor) => console.log('monaco ready:', !!editor)}
              onChange={(value) => console.log('monaco:', value.length, 'chars')}
            />
          </Section>

          <Section
            id="navigation-menu"
            title="Navigation Menu"
            description="A nav bar whose shared dropdown slides under the hovered trigger; hovering the panel keeps it open, and the official navigationMenuOpen/navigationMenu states bind to React state."
            knobs={
              <>
                <Knob label="navigationMenuOpen (state)">
                  <input
                    type="checkbox"
                    checked={navMenuOpen}
                    onChange={(e) => setNavMenuOpen(e.target.checked)}
                  />
                </Knob>
                <Knob label="navigationMenu (state)">
                  <code>{navMenu ?? 'null'}</code>
                </Knob>
              </>
            }
            tall
          >
            <NavigationMenu
              navigationMenuOpen={navMenuOpen}
              onOpenChange={setNavMenuOpen}
              navigationMenu={navMenu}
              onMenuChange={setNavMenu}
              navigationMenuCloseDelay={200}
            >
              <NavigationMenuItem label={navigationMenuData.gettingStarted.label} value="getting-started">
                <div className="demo-nav-panel">
                  <div className="demo-nav-panel__promo">
                    <span className="demo-nav-panel__promo-title">
                      {navigationMenuData.gettingStarted.promo.title}
                    </span>
                    <span className="demo-nav-panel__promo-description">
                      {navigationMenuData.gettingStarted.promo.description}
                    </span>
                  </div>
                  <div className="demo-nav-panel__column">
                    {navigationMenuData.gettingStarted.links.map((link) => (
                      <NavigationMenuContentLink
                        key={link.title}
                        href="#navigation-menu"
                        title={link.title}
                        description={link.description}
                      />
                    ))}
                  </div>
                </div>
              </NavigationMenuItem>
              <NavigationMenuItem label={navigationMenuData.learnMore.label} value="learn-more">
                <div className="demo-nav-panel">
                  {navigationMenuData.learnMore.columns.map((column, i) => (
                    <div key={i} className="demo-nav-panel__column">
                      {column.map((link) => (
                        <NavigationMenuContentLink
                          key={link.title}
                          href="#navigation-menu"
                          title={link.title}
                          description={link.description}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </NavigationMenuItem>
              <NavigationMenuLink href="#navigation-menu">
                {navigationMenuData.documentationLabel}
              </NavigationMenuLink>
            </NavigationMenu>
          </Section>

          <Section
            id="pagination"
            title="Pagination"
            description="Page navigation with industry-standard ellipsis windowing and a customizable hover effect."
            knobs={
              <>
                <Knob label="hoverBgColor">
                  <input
                    type="color"
                    value={pagHoverBg}
                    onChange={(e) => setPagHoverBg(e.target.value)}
                  />
                </Knob>
                <Knob label="hoverTextColor">
                  <input
                    type="color"
                    value={pagHoverText}
                    onChange={(e) => setPagHoverText(e.target.value)}
                  />
                </Knob>
                <Knob label="hoverUnderline">
                  <input
                    type="checkbox"
                    checked={pagHoverUnderline}
                    onChange={(e) => setPagHoverUnderline(e.target.checked)}
                  />
                </Knob>
              </>
            }
          >
            <div style={{ width: '100%' }}>
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                hoverBgColor={pagHoverBg}
                hoverTextColor={pagHoverText}
                hoverUnderline={pagHoverUnderline}
                summary={
                  <>
                    Showing <strong>{showingFrom}</strong> to <strong>{showingTo}</strong> of{' '}
                    <strong>{paginationData.totalResults}</strong> results
                  </>
                }
              />
            </div>
          </Section>

          <Section
            id="popover"
            title="Popover"
            description="A click-toggled panel with arrow; flips above the trigger when out of room and focuses the first field on open."
            knobs={
              <>
                <Knob label="popoverArrow">
                  <input
                    type="checkbox"
                    checked={popoverArrowKnob}
                    onChange={(e) => setPopoverArrowKnob(e.target.checked)}
                  />
                </Knob>
                <Knob label="popoverOpen (state)">
                  <input
                    type="checkbox"
                    checked={popoverOpenState}
                    onChange={(e) => setPopoverOpenState(e.target.checked)}
                  />
                </Knob>
                <Knob label="button text (empty = icon only)">
                  <input
                    type="text"
                    value={popoverButtonText}
                    onChange={(e) => setPopoverButtonText(e.target.value)}
                  />
                </Knob>
                <Knob label="icon position">
                  <select
                    value={popoverIconPos}
                    onChange={(e) => setPopoverIconPos(e.target.value as 'before' | 'after')}
                  >
                    <option>before</option>
                    <option>after</option>
                  </select>
                </Knob>
              </>
            }
            tall
          >
            <Popover popoverOpen={popoverOpenState} onOpenChange={setPopoverOpenState}>
              <PopoverTrigger>
                <PopoverButton aria-label="Open popover">
                  {popoverIconPos === 'before' && SlidersIcon}
                  {popoverButtonText && <span>{popoverButtonText}</span>}
                  {popoverIconPos === 'after' && SlidersIcon}
                </PopoverButton>
              </PopoverTrigger>
              <PopoverContent popoverArrow={popoverArrowKnob} popoverOffset={8}>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  <div>
                    <h4 style={{ fontWeight: 500, lineHeight: 1, marginBottom: '0.4rem' }}>
                      {popoverData.heading}
                    </h4>
                    <p style={{ fontSize: '0.875rem', color: '#737373' }}>{popoverData.description}</p>
                  </div>
                  <div className="demo-popover-grid">
                    {popoverData.fields.map((field) => (
                      <div key={field.label} className="demo-popover-grid__row">
                        <label>{field.label}</label>
                        <TextInput defaultValue={field.value} style={{ height: '2rem' }} />
                      </div>
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </Section>

          <ProgressSection />

          <Section id="quote" title="Quote" description="A pull quote with attribution.">
            <Quote>
              {quoteData.text}
              <QuoteAuthor name={quoteData.author} title={quoteData.title} avatar={quoteData.avatar} />
            </Quote>
          </Section>

          <Section
            id="radio-group"
            title="Radio Group"
            description="Card-style radio options with title and description."
            knobs={
              <Knob label="hoverCursor">
                <input
                  type="checkbox"
                  checked={radioHoverCursor}
                  onChange={(e) => setRadioHoverCursor(e.target.checked)}
                />
              </Knob>
            }
          >
            <div style={{ width: '100%', maxWidth: '28rem' }}>
              <RadioGroup defaultValue={radioGroupOptions[0].value} hoverCursor={radioHoverCursor}>
                {radioGroupOptions.map((option) => (
                  <RadioGroupItem
                    key={option.value}
                    value={option.value}
                    title={option.title}
                    description={option.description}
                  />
                ))}
                {/* title-only item: renders compact, radio centered with the line */}
                <RadioGroupItem value="none" title="None of the above" />
              </RadioGroup>
            </div>
          </Section>

          <Section
            id="range-slider"
            title="Range Slider"
            description="A styled native range input with a filled track; medium matches the Progress bar height. Adjustable size, colors, and value-display position."
            knobs={
              <>
                <Knob label="size">
                  <select value={sliderSize} onChange={(e) => setSliderSize(e.target.value as RangeSliderSize)}>
                    <option>small</option>
                    <option>medium</option>
                    <option>large</option>
                  </select>
                </Knob>
                <Knob label="trackColor">
                  <input type="color" value={sliderTrack} onChange={(e) => setSliderTrack(e.target.value)} />
                </Knob>
                <Knob label="thumbColor">
                  <input type="color" value={sliderThumb} onChange={(e) => setSliderThumb(e.target.value)} />
                </Knob>
                <Knob label="valuePosition">
                  <select
                    value={sliderValuePos}
                    onChange={(e) => setSliderValuePos(e.target.value as RangeSliderValuePosition | 'none')}
                  >
                    <option>none</option>
                    <option>left</option>
                    <option>right</option>
                    <option>top</option>
                    <option>bottom</option>
                  </select>
                </Knob>
              </>
            }
          >
            <div style={{ width: '100%', maxWidth: '20rem' }}>
              <RangeSlider
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                size={sliderSize}
                trackColor={sliderTrack}
                thumbColor={sliderThumb}
                valuePosition={sliderValuePos === 'none' ? undefined : sliderValuePos}
              />
            </div>
          </Section>

          <Section
            id="rating"
            title="Rating"
            description="Star rating with hover preview, a confirmation label, and an optional reset button; the value binds to a React state."
            knobs={
              <>
                <Knob label="variant">
                  <select value={ratingVariant} onChange={(e) => setRatingVariant(e.target.value as RatingVariant)}>
                    <option>default</option>
                    <option>gold</option>
                    <option>heart</option>
                  </select>
                </Knob>
                <Knob label="max stars">
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={ratingStars}
                    onChange={(e) => setRatingStars(Math.max(1, Number(e.target.value)))}
                  />
                </Knob>
                <Knob label="labelPosition">
                  <select
                    value={ratingLabelPos}
                    onChange={(e) => setRatingLabelPos(e.target.value as RatingLabelPosition)}
                  >
                    <option>top</option>
                    <option>bottom</option>
                    <option>left</option>
                    <option>right</option>
                    <option>none</option>
                  </select>
                </Knob>
                <Knob label="showReset">
                  <input
                    type="checkbox"
                    checked={ratingReset}
                    onChange={(e) => setRatingReset(e.target.checked)}
                  />
                </Knob>
                <Knob label="value (state)">
                  <code>{ratingValue}</code>
                </Knob>
              </>
            }
          >
            <Rating
              maxStars={ratingStars}
              value={ratingValue}
              onValueChange={setRatingValue}
              labelPosition={ratingLabelPos}
              showReset={ratingReset}
              variant={ratingVariant}
              label={(v) => `You picked ${v} of ${ratingStars}`}
            />
          </Section>

          <Section
            id="retro-grid"
            title="Retro Grid"
            description="An animated synthwave-style perspective grid background."
            plain
          >
            <RetroGrid angle={60}>
              <h1 style={{ fontSize: '3rem', fontWeight: 700, margin: 0 }}>{retroGridTitle}</h1>
            </RetroGrid>
          </Section>

          <Section
            id="select"
            title="Select"
            description="A custom select with keyboard navigation (arrows, Enter, Escape, and type-ahead); enable searchable for an in-list filter input."
            tall
            knobs={
              <Knob label="searchable">
                <input
                  type="checkbox"
                  checked={selectSearchable}
                  onChange={(e) => setSelectSearchable(e.target.checked)}
                />
              </Knob>
            }
          >
            <Select
              placeholder={selectPlaceholder}
              searchable={selectSearchable}
              searchPlaceholder={selectSearchPlaceholder}
            >
              {selectItems.map((item) => (
                <SelectItem key={item.value} value={item.value} disabled={item.disabled}>
                  {item.title}
                </SelectItem>
              ))}
            </Select>
          </Section>

          <Section
            id="slide-over"
            title="Slide Over"
            description="A panel that slides in from either edge of the screen, with an adjustable animation duration."
            knobs={
              <>
                <Knob label="position">
                  <select
                    value={slideOverPos}
                    onChange={(e) => setSlideOverPos(e.target.value as SlideOverPosition)}
                  >
                    <option>right</option>
                    <option>left</option>
                  </select>
                </Knob>
                <Knob label="duration (ms)">
                  <input
                    type="range"
                    min={150}
                    max={1200}
                    step={50}
                    value={slideOverDuration}
                    onChange={(e) => setSlideOverDuration(Number(e.target.value))}
                  />
                </Knob>
              </>
            }
          >
            <SlideOver position={slideOverPos} duration={slideOverDuration}>
              <SlideOverTrigger>
                <SecondaryButton>Open</SecondaryButton>
              </SlideOverTrigger>
              <SlideOverContent title={slideOverTitle}>
                <div
                  style={{
                    height: '100%',
                    minHeight: '10rem',
                    border: '1px dashed #d4d4d4',
                    borderRadius: '0.375rem',
                  }}
                />
              </SlideOverContent>
            </SlideOver>
          </Section>

          <Section
            id="switch"
            title="Switch"
            description="A toggle switch with an optional label; the on-state track color is customizable and the label color is static."
            knobs={
              <>
                <Knob label="label">
                  <input
                    type="text"
                    value={switchLabel}
                    onChange={(e) => setSwitchLabel(e.target.value)}
                  />
                </Knob>
                <Knob label="onColor">
                  <input type="color" value={switchOnColor} onChange={(e) => setSwitchOnColor(e.target.value)} />
                </Knob>
              </>
            }
          >
            <Switch defaultChecked onColor={switchOnColor}>
              {switchLabel}
            </Switch>
          </Section>

          <Section
            id="table"
            title="Table"
            description="A data table with dividers; the zebra and header variants restyle the rows and header."
            plain
            knobs={
              <Knob label="variant">
                <select value={tableVariant} onChange={(e) => setTableVariant(e.target.value as TableVariant)}>
                  <option>normal</option>
                  <option>zebra</option>
                  <option>header</option>
                </select>
              </Knob>
            }
          >
            <div style={{ padding: '1.25rem', width: '100%', boxSizing: 'border-box' }}>
            <Table variant={tableVariant}>
              <TableHeader>
                <TableRow>
                  {tableHeaders.map((header, i) => (
                    <TableHead key={header} align={i === tableHeaders.length - 1 ? 'right' : 'left'}>
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {tablePeople.map((person) => (
                  <TableRow key={person.name}>
                    <TableCell emphasized>{person.name}</TableCell>
                    <TableCell>{person.age}</TableCell>
                    <TableCell>{person.address}</TableCell>
                    <TableCell align="right" emphasized>
                      <a href="#table">{tableAction}</a>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            </div>
          </Section>

          <Section
            id="tabs"
            title="Tabs"
            description="Tabs with a sliding marker that animates between triggers; the snake variant uses a gray pill that snakes between self-highlighting tabs."
            knobs={
              <Knob label="variant">
                <select value={tabsVariant} onChange={(e) => setTabsVariant(e.target.value as TabsVariant)}>
                  <option>normal</option>
                  <option>snake</option>
                </select>
              </Knob>
            }
          >
            <div style={{ width: '100%', maxWidth: '24rem' }}>
              <Tabs defaultValue="account" variant={tabsVariant}>
                <TabsList>
                  <TabsTrigger value="account">{tabsData.account.title}</TabsTrigger>
                  <TabsTrigger value="password">{tabsData.password.title}</TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                  <div className={`demo-tab-card${tabsVariant === 'snake' ? ' demo-tab-card--snake' : ''}`}>
                    <h3>{tabsData.account.title}</h3>
                    <p>{tabsData.account.description}</p>
                    <div className="demo-tab-card__field">
                      <label htmlFor="tabs-name">{tabsData.account.nameLabel}</label>
                      <TextInput
                        id="tabs-name"
                        placeholder={tabsData.account.nameLabel}
                        defaultValue={tabsData.account.nameValue}
                      />
                    </div>
                    <div className="demo-tab-card__field">
                      <label htmlFor="tabs-username">{tabsData.account.usernameLabel}</label>
                      <TextInput
                        id="tabs-username"
                        placeholder={tabsData.account.usernameLabel}
                        defaultValue={tabsData.account.usernameValue}
                      />
                    </div>
                    <Button>{tabsData.account.button}</Button>
                  </div>
                </TabsContent>
                <TabsContent value="password">
                  <div className={`demo-tab-card${tabsVariant === 'snake' ? ' demo-tab-card--snake' : ''}`}>
                    <h3>{tabsData.password.title}</h3>
                    <p>{tabsData.password.description}</p>
                    <div className="demo-tab-card__field">
                      <label htmlFor="tabs-password">{tabsData.password.currentLabel}</label>
                      <TextInput
                        id="tabs-password"
                        type="password"
                        placeholder={tabsData.password.currentLabel}
                      />
                    </div>
                    <div className="demo-tab-card__field">
                      <label htmlFor="tabs-password-new">{tabsData.password.newLabel}</label>
                      <TextInput
                        id="tabs-password-new"
                        type="password"
                        placeholder={tabsData.password.newLabel}
                      />
                    </div>
                    <Button>{tabsData.password.button}</Button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </Section>

          <Section
            id="text-animation"
            title="Text Animation"
            description="Animates text character by character with GSAP (loaded from a CDN at runtime). Choose an effect and replay it."
            knobs={
              <>
                <Knob label="variant">
                  <select
                    value={textAnimVariant}
                    onChange={(e) => setTextAnimVariant(e.target.value as TextAnimationVariant)}
                  >
                    <option>scale</option>
                    <option>rise</option>
                    <option>fade</option>
                  </select>
                </Knob>
                <Knob label="replay">
                  <button onClick={() => textAnimRef.current?.animateText()}>animateText()</button>
                </Knob>
              </>
            }
          >
            <TextAnimation
              key={textAnimVariant}
              ref={textAnimRef}
              variant={textAnimVariant}
            >
              Pines UI React
            </TextAnimation>
          </Section>

          <Section id="text-input" title="Text Input" description="A standard styled text input.">
            <div style={{ width: '100%', maxWidth: '20rem' }}>
              <TextInput placeholder={textInputPlaceholder} />
            </div>
          </Section>

          <Section
            id="textarea"
            title="Textarea"
            description="A styled textarea. Enable autoResize to grow with content, or resizable to let users drag it, bounded by min/max height."
            knobs={
              <>
                <Knob label="autoResize">
                  <input
                    type="checkbox"
                    checked={textareaAutoResize}
                    onChange={(e) => setTextareaAutoResize(e.target.checked)}
                  />
                </Knob>
                <Knob label="resizable">
                  <input
                    type="checkbox"
                    checked={textareaResizable}
                    onChange={(e) => setTextareaResizable(e.target.checked)}
                  />
                </Knob>
                <Knob label="minHeight">
                  <input
                    type="number"
                    min={40}
                    max={400}
                    step={10}
                    value={textareaMinHeight}
                    onChange={(e) => setTextareaMinHeight(Number(e.target.value))}
                  />
                </Knob>
                <Knob label="maxHeight">
                  <input
                    type="number"
                    min={80}
                    max={600}
                    step={10}
                    value={textareaMaxHeight}
                    onChange={(e) => setTextareaMaxHeight(Number(e.target.value))}
                  />
                </Knob>
              </>
            }
          >
            <div style={{ width: '100%', maxWidth: '20rem' }}>
              <Textarea
                autoResize={textareaAutoResize}
                resizable={textareaResizable}
                minHeight={textareaMinHeight}
                maxHeight={textareaMaxHeight}
                placeholder={textareaPlaceholder}
              />
            </div>
          </Section>

          <ToastSection />

          <Section
            id="tooltip"
            title="Tooltip"
            description="A hover tooltip with four positions and an optional arrow."
            knobs={
              <>
                <Knob label="position">
                  <select
                    value={tooltipPos}
                    onChange={(e) => setTooltipPos(e.target.value as TooltipPosition)}
                  >
                    {['top', 'bottom', 'left', 'right'].map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </Knob>
                <Knob label="arrow">
                  <input
                    type="checkbox"
                    checked={tooltipArrow}
                    onChange={(e) => setTooltipArrow(e.target.checked)}
                  />
                </Knob>
                <Knob label="text">
                  <input
                    type="text"
                    value={tooltipText}
                    onChange={(e) => setTooltipText(e.target.value)}
                  />
                </Knob>
                <Knob label="bgColor">
                  <input
                    type="color"
                    value={tooltipBgColor}
                    onChange={(e) => setTooltipBgColor(e.target.value)}
                  />
                </Knob>
                <Knob label="textColor">
                  <input
                    type="color"
                    value={tooltipTextColor}
                    onChange={(e) => setTooltipTextColor(e.target.value)}
                  />
                </Knob>
              </>
            }
          >
            <Tooltip
              text={tooltipText}
              position={tooltipPos}
              arrow={tooltipArrow}
              bgColor={tooltipBgColor}
              textColor={tooltipTextColor}
            >
              <span className="demo-tooltip-trigger">{tooltipData.trigger}</span>
            </Tooltip>
          </Section>

          <Section
            id="typing-effect"
            title="Typing Effect"
            description="Types out a list of strings with a blinking cursor."
          >
            <TypingEffect texts={typingTexts} />
          </Section>

          <Section
            id="video"
            title="Video"
            description="A custom video player with auto-hiding controls, volume, seek bar, and fullscreen."
            tall
          >
            <Video sources={videoSources} />
          </Section>
        </main>
      </div>
    </ToastProvider>
  );
}
