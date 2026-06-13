# Pines UI React — Component Reference

All components are imported from `pines-ui-react`. Include the stylesheet once:

```tsx
import 'pines-ui-react/styles.css';
```

Every component accepts `className` (merged onto its root element) and forwards standard HTML attributes, so positioning/layout (margins, widths, fixed placement) stays under your control and out of the library styles.

---

## Accordion

```tsx
<Accordion hoverUnderline hoverShade={false}>
  <AccordionItem title="What is Pines?">
    Pines is a UI library built for AlpineJS and TailwindCSS.
  </AccordionItem>
  <AccordionItem title="Rich content">
    <p>Items handle basic rich text: <b>bold</b>, <a href="…">links</a>, <span>spans</span>,<br />
    line breaks, and paragraphs.</p>
    <img src="/photo.jpg" alt="" />
  </AccordionItem>
</Accordion>
```

`Accordion` props: `hoverUnderline?: boolean` (default `true`) underlines the hovered item's title; `hoverShade?: boolean` (default `false`) shades the hovered item's background. Both apply to every item in the accordion.

`AccordionItem` props: `title: ReactNode`. One item is open at a time; clicking the open item closes it.

- **Keys:** optional — unkeyed items get stable positional keys automatically, so mixed static/dynamic children reconcile correctly either way. (If you generate items with `.map()`, React's dev tools still print their usual call-site "missing key" hint — that comes from React itself, not the Accordion; behavior is correct regardless.)
- **Rich content:** item bodies handle `<br>`, `<b>`, `<a href>`, `<p>`, `<span>` with sensible styling, and `<img>` elements render block-level and horizontally centered by default (override with your own styles).

## Alert

```tsx
<Alert icon={<TerminalIcon />}>
  <AlertTitle>Alert Message Headline</AlertTitle>
  <AlertDescription>This is the subtext for your alert.</AlertDescription>
</Alert>
```

`Alert` props: `icon?: ReactNode` (rendered top-left; content gets extra left padding automatically).

**Styling the text:** `AlertTitle` renders a real `<h5>` and `AlertDescription` renders a `<div>`, so you can restyle them the same way you'd style those tags — via a `className`/`style` on each subcomponent, or with a CSS rule targeting `h5` / `div` inside your alert (e.g. `.my-alert h5 { color: red; }`). All standard heading/div attributes pass through.

## Badge

```tsx
<Badge>Badge</Badge>
<Badge bgColor="#2563eb" textColor="#fff" size="medium">New</Badge>
```

Props: `bgColor?` (any CSS color, default black), `textColor?` (any CSS color, default white), `size?: 'small' | 'medium' | 'large'` (default `'small'` — the original Pines look; medium/large scale the padding and font together).

## Banner

```tsx
const [visible, setVisible] = useState(true);

<Banner
  lead="New Feature"
  icon={<MagicIcon />}
  href="/changelog"
  bannerVisible={visible}
  bannerVisibleAfter={300}
  onClose={() => setVisible(false)}
>
  Click here to learn about our latest feature
</Banner>
```

Props: `lead?`, `icon?`, `href?`, `bannerVisible?: boolean` (default `false` — flip it to show/dismiss the banner programmatically), `bannerVisibleAfter?: number` (ms before the slide-in once visible, default 300), `onClose?` (fired by the built-in ✕; pair it with your `bannerVisible` state). The slide-in is clipped to the banner's own box and its height collapses while hidden, so it never paints outside its container. The banner is statically positioned — add `position: fixed; top: 0` via your own class if you want the original fixed behavior.

## Breadcrumbs

```tsx
<Breadcrumbs showBorder separator=">">
  <BreadcrumbsItem href="/" icon={<HomeIcon />}>Dashboard</BreadcrumbsItem>
  <BreadcrumbsItem href="/settings" icon={<CogIcon />}>Settings</BreadcrumbsItem>
  <BreadcrumbsItem active>Adam Wathan</BreadcrumbsItem>
</Breadcrumbs>
```

Separators are inserted automatically. `Breadcrumbs` props: `showBorder?: boolean` (default `true` — the rounded outline around the trail) and `separator?: '>' | '/' | '|' | '\\'` (default `'>'`, which renders the chevron icon; the others render as characters).

`BreadcrumbsItem` props: `active?: boolean`, `icon?: ReactNode` plus anchor attributes. Items with an `icon` use the padded pill style from the official icons example (rounded hover background); icon-less items keep the plain text style.

## Button

```tsx
<Button>Button</Button>
<Button bgColor="#2563eb" textColor="#fff" onClick={…}>
  <PlusIcon /> New item
</Button>
<Button>Next <ArrowIcon /></Button>
```

Props: `bgColor?` (any CSS color, default the Pines dark look) and `textColor?` (any CSS color, default white), plus all button attributes. With a custom `bgColor` the hover state darkens via a brightness filter; the default keeps the original neutral hover.

**Icon + text:** pass a single icon (`svg`/`img`) alongside the text in `children` — its position before or after the text decides which side it renders on; spacing and 1rem sizing are handled automatically.

## Card

```tsx
<Card>
  <CardImage src="…" alt="Product" />
  <CardContent>
    <CardTitle>Product Name</CardTitle>
    <CardDescription>This card can display a product or post.</CardDescription>
    <Button style={{ width: '100%' }}>View Product</Button>
  </CardContent>
</Card>
```

The card has a default `max-width: 380px`; override via `className`/`style`.

## Checkbox

```tsx
const [checked, setChecked] = useState(true);

<Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)}>
  Checkbox label
</Checkbox>
```

Standard input attributes are forwarded (it's a real native checkbox), so it works controlled — as above, bound to a React state — or uncontrolled via `defaultChecked`. `children` is the label.

## Command

```tsx
<Command placeholder="Type a command or search..." onSelect={(value) => …}>
  <CommandGroup heading="Suggestions">
    <CommandItem value="calendar" icon={<CalendarIcon />}>Calendar</CommandItem>
    <CommandItem value="emoji">Search Emoji</CommandItem>
  </CommandGroup>
  <CommandGroup heading="Settings">
    <CommandItem value="profile" shortcut="⌘P">Profile</CommandItem>
    <CommandItem value="keyboard" shortcut="⌘K" searchOnly>Keyboard Settings</CommandItem>
  </CommandGroup>
</Command>
```

A command palette: typing filters items by title prefix; Arrow Up/Down moves the highlight, Enter selects. `CommandItem` props: `value`, `icon?`, `shortcut?`, `searchOnly?` (hidden until a search matches it — the original's `default: false`). Empty groups hide themselves. Item children must be a plain string.

## ContextMenu

```tsx
const [person, setPerson] = useState('Adam Wathan');

<ContextMenu trigger={<div>Right click here</div>}>
  <ContextMenuItem shortcut="⌘[" onSelect={…}>Back</ContextMenuItem>
  <ContextMenuItem disabled>Forward</ContextMenuItem>
  <ContextMenuSubmenu label="More Tools">
    <ContextMenuItem shortcut="⇧⌘S">Save Page As...</ContextMenuItem>
  </ContextMenuSubmenu>
  <ContextMenuSeparator />
  <ContextMenuItem checked={bookmarks} keepOpen onSelect={…}>Show Bookmarks Bar</ContextMenuItem>
  <ContextMenuLabel>People</ContextMenuLabel>
  <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
    <ContextMenuRadioItem value="Adam Wathan">Adam Wathan</ContextMenuRadioItem>
    <ContextMenuRadioItem value="Caleb Porzio">Caleb Porzio</ContextMenuRadioItem>
  </ContextMenuRadioGroup>
</ContextMenu>
```

`ContextMenu` props: `trigger: ReactNode` (the right-clickable area), `open?`/`defaultOpen?`/`onOpenChange?` (the official `contextMenuOpen`, default closed — bind these for programmatic control), and `variant?: 'normal' | 'compact'` (default `'normal'`; `'compact'` tightens the vertical spacing between rows and the gutter inset for checks/dots/icons).

**Hover colors are per item**: `ContextMenuItem`, `ContextMenuRadioItem`, and `ContextMenuSubmenu` each accept `hoverBgColor?`/`hoverTextColor?` (any CSS color; default is the normal neutral shade in both variants). `ContextMenuLabel` is not hoverable and takes no hover props. The menu opens at the cursor and closes on click-away, selection, or window resize, locking body scroll while open (the official `contextMenuToggle` behavior).

**Positioning** (the official `calculateContextMenuPosition` / `calculateSubMenuPosition`): the menu is viewport-clamped — it shifts up when the click is near the bottom edge and flips left of the cursor near the right edge; submenus flip to open leftward when they'd run off the right of the screen and shift upward when they'd run off the bottom. All automatic, no props needed.

**Submenu aiming (safe triangle):** an open submenu stays open while the pointer travels diagonally toward its panel inside the triangle formed by the exit point and the panel's near corners, so grazing sibling items doesn't close it. Rows open their submenu after a 100ms hover delay (drive-by crossings don't trigger it), and resting outside the panel for 300ms closes it.

- **Items** — `ContextMenuItem` props: `shortcut?`, `disabled?`, `checked?` (checkbox-style with a check or `indicator="dot"`), `icon?` (gutter icon), `onSelect?`, `keepOpen?`.
- **Radio groups** — wrap `ContextMenuRadioItem`s in a `ContextMenuRadioGroup` (`value?`/`defaultValue?`/`onValueChange?`): selecting one item moves the dot from the previous selection, and binding `value` + `onValueChange` to your own `useState` gives you the selection externally. Works inside submenus too.
- **Alignment** — items never need a manual inset: as soon as any item on a menu level (or submenu level) carries a gutter mark (check, dot, or icon), every item, label, and submenu row on that level indents so the text lines up; levels without gutter marks stay flush left.

## CopyToClipboard

```tsx
<CopyToClipboard
  text="npm install pines-ui-react"
  successBgColor="#22c55e"
  successTextColor="#ffffff"
/>
```

Props: `text` (required), `label?`, `copiedLabel?`, `notificationDuration?` (ms, default 3000), `successBgColor?` (button background while the success state shows; default unchanged white), `successTextColor?` (text/icon color while it shows; default green), and `showText?` (default `true`; set `false` for an icon-only button — the label then becomes the `aria-label`/tooltip).

## DatePicker

```tsx
<DatePicker
  format="M d, Y"
  onValueChange={(date, formatted) => …}
/>
```

Props: `value?: Date | null`, `defaultValue?` (defaults to today; pass `null` to start empty), `onValueChange?(date, formatted)`, `format?: 'M d, Y' | 'MM-DD-YYYY' | 'DD-MM-YYYY' | 'YYYY-MM-DD' | 'D d M, Y'`, `placeholder?`. The standalone `formatDate(date, format)` helper is also exported.

## DropdownMenu

```tsx
<DropdownMenu>
  <DropdownMenuTrigger>
    <Button variant="secondary">Open Menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem icon={<UserIcon />} shortcut="⇧⌘P" onSelect={…}>Profile</DropdownMenuItem>
    <DropdownMenuSubmenu label="Invite users" icon={<PlusIcon />}>
      <DropdownMenuItem>Email</DropdownMenuItem>
      <DropdownMenuItem>Message</DropdownMenuItem>
    </DropdownMenuSubmenu>
    <DropdownMenuItem disabled>API</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

`DropdownMenu` props: `open?`, `defaultOpen?`, `onOpenChange?` (controlled or uncontrolled).

- **Items** — `DropdownMenuItem` props: `icon?` (inline, the original look), `shortcut?`, `disabled?`, `checked?` (checkbox-style gutter check or `indicator="dot"`), `onSelect?`, `keepOpen?`, and per-item `hoverBgColor?`/`hoverTextColor?` (any CSS color; default the normal shade). `DropdownMenuSubmenu` rows accept the same hover props.
- **Radio groups** — `DropdownMenuRadioGroup` (`value?`/`defaultValue?`/`onValueChange?`) with `DropdownMenuRadioItem`s: single-select dot state, bindable to external React state, also usable inside submenus.
- **Alignment** — items auto-align per level: when any sibling carries a left adornment (inline icon, check, or radio dot), adornment-less items inset so all texts start at the same x.
- **Submenu aiming (safe triangle)** — `DropdownMenuSubmenu` opens after a 100ms hover delay and stays open while the pointer travels inside the triangle toward its panel; exiting the triangle or stalling 300ms closes it.

## FullScreenModal

```tsx
<FullScreenModal>
  <FullScreenModalTrigger><Button variant="secondary">Preview</Button></FullScreenModalTrigger>
  <FullScreenModalContent>…full screen content…</FullScreenModalContent>
</FullScreenModal>
```

Props on the root: `fullscreenModal?: boolean` (the official property — toggles the modal open/closed; `open?` is an alias), `defaultOpen?`, `onOpenChange?`, and `variant?: 'default' | 'slide'` (default `'default'` fades; `'slide'` enters and leaves by sliding up from the bottom edge over 300ms, per the official example). Locks body scroll while open; closes on Escape or the built-in Close button.

`FullScreenModalContent` props: `sideImage?: string` — a decorative image panel taking a third of the width on large screens (hidden below 1024px), with the official dark bottom gradient; when omitted, no side panel renders at all. `sideImagePosition?: 'left' | 'right'` (default `'left'`) picks its side.

## HoverCard

```tsx
const [hovered, setHovered] = useState(false);

<HoverCard
  hoverCardHovered={hovered}
  onHoveredChange={setHovered}
  hoverCardDelay={600}
  hoverCardLeaveDelay={500}
>
  <HoverCardTrigger><a href="…">@thedevdojo</a></HoverCardTrigger>
  <HoverCardContent>
    <h1>@thedevdojo</h1>
    <p>The creative platform for developers.</p>
    <footer>Joined June 2020</footer>
  </HoverCardContent>
</HoverCard>
```

Official property mapping: `hoverCardHovered` (controlled visibility, pair with `onHoveredChange`), `hoverCardDelay` (ms before showing, default 600), `hoverCardLeaveDelay` (ms before hiding, default 500). The `hoverCardTimout`/`hoverCardLeaveTimeout` handles and the `hoverCardEnter()`/`hoverCardLeave()` methods are managed internally by the component's mouse handlers — you never need to touch them.

**Card typography (enforced):** inside `HoverCardContent`, `h1` renders at 24px line-height (1rem size, bold, small bottom spacing), `p` at 14px/20px, and `footer` at 12px/16px.

## ImageGallery

```tsx
const galleryRef = useRef<ImageGalleryHandle>(null);
const [opened, setOpened] = useState(false);

<ImageGallery
  ref={galleryRef}
  columns={5}
  images={[
    { src: '/photos/01.jpg', alt: 'Photo 1' },
    { src: '/photos/02.jpg', alt: 'Photo 2' },
  ]}
  imageGalleryOpened={opened}
  onOpenedChange={setOpened}
  onActiveImageChange={(imageIndex, activeUrl) => …}
/>
```

A thumbnail grid that opens a fullscreen lightbox. Click-away or Escape closes it; on-screen arrows or Arrow Left/Right navigate (wrapping around). Props: `images: { src, alt? }[]`, `columns?` (large-screen grid columns, default 5).

Official property mapping: `imageGalleryOpened` is the controlled lightbox visibility (pair with `onOpenedChange`); thumbnails automatically get `data-index="1"`, `"2"`, … attributes; `onActiveImageChange(imageGalleryImageIndex, imageGalleryActiveUrl)` reports the 1-based active index and its src whenever the active image changes; and the four official methods — `imageGalleryOpen(index?)` (1-based), `imageGalleryClose()`, `imageGalleryNext()`, `imageGalleryPrev()` — are callable through the component `ref` (`ImageGalleryHandle`).

## Marquee

```tsx
// single track (children scroll left)
<Marquee duration={20} fade>
  <span>Item one</span>
  <span>Item two</span>
</Marquee>

// multiple tracks with their own directions
<Marquee duration={20}>
  <MarqueeTrack slideDirection="left">…</MarqueeTrack>
  <MarqueeTrack slideDirection="right" duration={30}>…</MarqueeTrack>
</Marquee>
```

Track children are duplicated automatically for a seamless loop, and tracks center vertically in the container. `Marquee` props: `duration?` (seconds per loop, default 20), `fade?` (edge gradients, default true). `MarqueeTrack` props: `slideDirection?: 'left' | 'right'` (default `'left'`) and an optional per-track `duration?` override. Stacking multiple tracks grows the container automatically; it keeps a `min-height` of `4rem` (the single-track default height). `p`, `span`, and `a` elements inside default to `rgb(226, 226, 226)` text.

## Menubar

```tsx
const [open, setOpen] = useState(false);
const [menu, setMenu] = useState<string | null>(null);

<Menubar menuBarOpen={open} onOpenChange={setOpen} menuBarMenu={menu} onMenuChange={setMenu}>
  <MenubarMenu label="File" value="file">
    <MenubarItem shortcut="⌘T" onSelect={…}>New Tab</MenubarItem>
    <MenubarItem disabled>New Incognito Window</MenubarItem>
    <MenubarSeparator />
    <MenubarSubmenu label="Share">
      <MenubarItem>Email link</MenubarItem>
    </MenubarSubmenu>
  </MenubarMenu>
  <MenubarMenu label="Profiles" value="profiles">
    <MenubarLabel>Switch profile</MenubarLabel>
    <MenubarRadioGroup value={profile} onValueChange={setProfile}>
      <MenubarRadioItem value="Taylor Otwell">Taylor Otwell</MenubarRadioItem>
    </MenubarRadioGroup>
  </MenubarMenu>
</Menubar>
```

Click a top-level label to open; once open, hovering switches menus; click-away closes.

- **Official properties** — `menuBarOpen?` (controlled open state, pair with `onOpenChange`) and `menuBarMenu?` (the currently opened menu, e.g. `'file'`, pair with `onMenuChange`); give each `MenubarMenu` a stable `value` so the reported names are meaningful.
- **Items** — `MenubarItem` props: `shortcut?`, `disabled?`, `checked?` (gutter check or `indicator="dot"`), `onSelect?`, and per-item `hoverBgColor?`/`hoverTextColor?` (any CSS color; default the normal shade). `MenubarSubmenu` rows accept the same hover props; `MenubarLabel` is a non-interactive heading row.
- **Radio groups** — `MenubarRadioGroup` (`value?`/`defaultValue?`/`onValueChange?`) with `MenubarRadioItem`s: single-select dot state bindable to external React state.
- **Alignment** — no manual inset: when any sibling on a menu (or submenu) level carries a gutter mark, the other items inset automatically so all texts align.
- **Submenu aiming (safe triangle)** — `MenubarSubmenu` opens after a 100ms hover delay and stays open while the pointer travels inside the triangle toward its panel.

## Modal

```tsx
const [open, setOpen] = useState(false);

<Modal modalOpen={open} onOpenChange={setOpen} variant="white-blur">
  <ModalTrigger><Button>Open</Button></ModalTrigger>
  <ModalContent>
    <ModalTitle>Modal Title</ModalTitle>
    <p>This is placeholder text.</p>
  </ModalContent>
</Modal>
```

Root props: `modalOpen?: boolean` (the official property — toggles the modal open/closed; `open?` is an alias), `defaultOpen?`, `onOpenChange?`, and `variant?: 'default' | 'white-blur' | 'dim-blur'`. `white-blur` uses a blurred white overlay with a bordered panel sliding down slightly; `dim-blur` uses a blurred dark overlay with a translucent blurred panel scaling in from 90% — both per the official examples. `ModalContent` props: `hideCloseButton?`. Renders into `document.body` via a portal; closes on Escape and overlay click.

## MonacoEditor

```tsx
const monacoRef = useRef<MonacoEditorHandle>(null);

<MonacoEditor
  ref={monacoRef}
  monacoContent="<div>Hello</div>"
  monacoLanguage="html"
  monacoPlaceholder
  monacoPlaceholderText="Start typing here"
  monacoLoader
  monacoFontSize={15}
  monacoId="my-editor"
  monacoEditor={(editor) => { /* attach Monaco events here */ }}
  onChange={(value) => …}
  roundBorder
/>
```

Loads the Monaco editor from the cdnjs CDN at runtime (no npm dependency) and registers the Pines "blackboard" theme. Requires network access to the CDN.

Official property mapping: `monacoContent` (initial value), `monacoLanguage` (default `'html'`), `monacoPlaceholder` (show a placeholder while empty, default `true`), `monacoPlaceholderText`, `monacoLoader` (show the loading indicator until ready, default `true`), `monacoFontSize` (default 15), `monacoId` (unique element id for multiple editors; auto-generated when omitted), and `monacoEditor(editor)` — a callback receiving the live Monaco instance for attaching events. Via the component `ref` (`MonacoEditorHandle`): `monacoEditorFocus()`, `updatePlaceholder(value)`, and the raw `editor` instance. The loader script is added to `<head>` automatically once per page (the official `monacoEditorAddLoaderScriptToHead`). Extra props: `theme?` (default `'blackboard'`) and `roundBorder?` (8px border radius on the editor shell).

## NavigationMenu

```tsx
const [open, setOpen] = useState(false);
const [menu, setMenu] = useState<string | null>(null);

<NavigationMenu
  navigationMenuOpen={open} onOpenChange={setOpen}
  navigationMenu={menu} onMenuChange={setMenu}
  navigationMenuCloseDelay={200}
>
  <NavigationMenuItem label="Getting started" value="getting-started">
    {/* any panel content; NavigationMenuContentLink gives the Pines link style */}
    <div style={{ display: 'flex', padding: '1.5rem' }}>
      <NavigationMenuContentLink href="/docs" title="Introduction" description="Re-usable components." />
    </div>
  </NavigationMenuItem>
  <NavigationMenuItem label="Learn More" value="learn-more">…</NavigationMenuItem>
  <NavigationMenuLink href="/docs">Documentation</NavigationMenuLink>
</NavigationMenu>
```

Hovering a trigger opens a shared dropdown that slides/recenters under it; hovering the dropdown (including portaled panel content) keeps it open, and it closes only after the pointer has left both the triggers and the panel for `navigationMenuCloseDelay` ms. `NavigationMenuItem` children become that trigger's panel; `NavigationMenuLink` is a plain link in the bar; `NavigationMenuContentLink` (`title`, `description?`) is the styled panel link.

Official property mapping: `navigationMenuOpen` (controlled, with `onOpenChange`), `navigationMenu` (the opened menu's `value`, with `onMenuChange`), `navigationMenuCloseDelay` (default 200). The `navigationMenuCloseTimeout` handle and the `navigationMenuLeave()` / `navigationMenuReposition(navElement)` / `navigationMenuClearCloseTimeout()` / `navigationMenuClose()` methods are managed internally by the hover handlers.

## Pagination

```tsx
<Pagination
  page={page}
  totalPages={20}
  onPageChange={setPage}
  siblings={1}
  hoverBgColor="#f9fafb"
  hoverTextColor="#171717"
  hoverUnderline
  summary={<>Showing <strong>1</strong> to <strong>10</strong> of <strong>89</strong> results</>}
/>
```

Props: `page`, `totalPages`, `onPageChange?`, `summary?: ReactNode`, `siblings?` (pages around the current one, default 1), `hoverBgColor?`/`hoverTextColor?` (hover colors of the links; defaults: no background change, near-black text), and `hoverUnderline?` (default `true`; `false` disables the hover-grow underline while keeping the current-page indicator).

Ellipses follow the industry-standard windowing (one boundary page per end, the sibling window around the current page, `…` only when it hides two or more pages, constant item count): `1 … 4 5 [6] 7 8 … 20`.

## Popover

```tsx
const [open, setOpen] = useState(false);

<Popover popoverOpen={open} onOpenChange={setOpen}>
  <PopoverTrigger>
    <PopoverButton aria-label="Open popover"><SlidersIcon /></PopoverButton>
  </PopoverTrigger>
  <PopoverContent popoverArrow popoverOffset={8} popoverPosition="bottom">
    …panel content…
  </PopoverContent>
</Popover>
```

`PopoverButton` is the official round trigger button: a lone `svg`/`img` child renders as the 40px circle from the demo; adding text widens it into a pill with automatic spacing and 1rem icon sizing, and the icon may come before or after the text — its position in the children decides the side. Any element works as a trigger; `PopoverButton` is just the ready-made one.

Root props: `popoverOpen?` (the official controlled open state; `open?` is an alias), `defaultOpen?`, `onOpenChange?`. `PopoverContent` props: `popoverArrow?` (default `true`), `popoverOffset?` (px gap to the trigger, default 8), `popoverPosition?` (preferred placement, default `'bottom'`).

The official calculations run automatically: the panel height is measured (`popoverHeight` / `popoverHeightCalculate()`) and the panel flips above the trigger when `window.innerHeight < triggerTop + triggerHeight + popoverOffset + popoverHeight` (`popoverPositionCalculate()`), re-evaluating on window resize. On open, the first `input`/`textarea`/`select` inside the panel is focused automatically, matching the official behavior.

## Progress

```tsx
<Progress value={42} />
<Progress value={42} size="small" color="#16a34a" />
```

Props: `value: number` (0–100, clamped), `size?: 'small' | 'normal'` (default `'normal'` — the original 0.75rem near-black bar; `'small'` is the thinner 0.5rem blue variant), and `color?` (any CSS color, overriding the size's default bar color).

## Quote

```tsx
<Quote>
  These are some of the sleekest looking designs I've seen.
  <QuoteAuthor name="John Doe" title="Web Designer" avatar="/john.png" />
</Quote>
```

## RadioGroup

```tsx
<RadioGroup defaultValue="alpine" onValueChange={…}>
  <RadioGroupItem value="tailwind" title="Tailwind CSS" description="A utility-first CSS framework." />
  <RadioGroupItem value="alpine" title="Alpine JS" description="A rugged, lightweight JS framework." />
</RadioGroup>
```

Root props: `value?`, `defaultValue?`, `onValueChange?`, `name?`, and `hoverCursor?` (default `true`; `false` keeps the default cursor instead of a pointer when hovering an option). Item props: `value`, `title?`, `description?`, `disabled?` (or pass custom `children`). The radio circle matches the original `@tailwindcss/forms` look — a gray ring when unchecked, filled near-black with a white center dot when checked.

## RangeSlider

```tsx
<RangeSlider
  min={0}
  max={100}
  value={v}
  onChange={(e) => setV(Number(e.target.value))}
  size="medium"
  trackColor="#e5e5e5"
  thumbColor="#2563eb"
  valuePosition="right"
/>
```

A styled native `<input type="range">`; all input attributes are forwarded. Props: `size?: 'small' | 'medium' | 'large'` (default `'medium'`, whose track matches the Progress bar height for a consistent look), `trackColor?` (unfilled track) and `thumbColor?` (the thumb and filled track), and `valuePosition?: 'left' | 'right' | 'top' | 'bottom'` — when set, the current value is shown on that side; omit it to hide.

## Rating

```tsx
const [stars, setStars] = useState(0);

<Rating
  maxStars={5}
  value={stars}
  onValueChange={setStars}
  labelPosition="top"
  showReset
/>
```

Props: `maxStars?` (default 5), `value?`/`defaultValue?`/`onValueChange?` (bind `value` to your own state), `disabled?`, `showReset?` (default `false` — set `true` for the reset button), `labelPosition?: 'top' | 'bottom' | 'left' | 'right' | 'none'` (default `'top'`; where the confirmation label sits, or `'none'` to hide it), `label?` — the label content as a `ReactNode` or a `(value) => ReactNode` function (defaults to `"Rated N Stars"`), and `variant?: 'default' | 'gold' | 'heart'` (outline stars, solid gold stars, or pink hearts — the heart variant's reset is a small ✕ to the right of the stars, shown only when a rating is set).

The label is absolutely positioned around the stars, so it never overlaps them and never shifts the reset button (which stays centered under the stars regardless of `labelPosition`). Hovering a star always shows the pointer cursor.

## RetroGrid

```tsx
<RetroGrid angle={60} duration={15}>
  <h1>Retro-Grid</h1>
</RetroGrid>
```

An animated synthwave perspective grid background; children are centered on top. Props: `angle?` (degrees, default 60), `duration?` (seconds per loop, default 15). The container defaults to `min-height: 420px`.

## Select

```tsx
<Select placeholder="Select Item" onValueChange={…}>
  <SelectItem value="milk">Milk</SelectItem>
  <SelectItem value="eggs" disabled>Eggs</SelectItem>
</Select>

// searchable adds a filter input inside the open list
<Select searchable searchPlaceholder="Search items..." placeholder="Select Item">
  <SelectItem value="milk">Milk</SelectItem>
  <SelectItem value="eggs">Eggs</SelectItem>
</Select>
```

Root props: `value?`, `defaultValue?`, `onValueChange?`, `placeholder?`, `searchable?: boolean` (default `false`), `searchPlaceholder?`, `emptyMessage?` (shown when a search matches nothing). Keyboard support: Arrow Up/Down, Enter, Escape; with `searchable` off, type-ahead matches item labels — with it on, typing filters the list instead. The dropdown flips above the trigger automatically when there isn't room below (the official `selectDropdownPosition` / `selectPositionUpdate`, re-evaluated on resize). `SelectItem` children must be a plain string (it doubles as the label and search text). Default width is 16rem; override with `className`/`style`.

## SlideOver

```tsx
<SlideOver position="right" duration={500}>
  <SlideOverTrigger><Button>Open</Button></SlideOverTrigger>
  <SlideOverContent title="Slide Over Title">…panel body…</SlideOverContent>
</SlideOver>
```

Root props: `open?`, `defaultOpen?`, `onOpenChange?`, `position?: 'left' | 'right'` (default `'right'` — which edge it slides in from) and `duration?` (slide animation in ms, default 500). Closes on Escape, click-away, or the Close button.

## Switch

```tsx
<Switch defaultChecked onCheckedChange={…} onColor="#16a34a">
  <span style={{ color: '#16a34a' }}>Enable Feature</span>
</Switch>
```

Props: `checked?` (the official `switchOn`), `defaultChecked?`, `onCheckedChange?`, `disabled?`, `onColor?` (track color when on; default blue), `name?` (adds a hidden checkbox for forms). `children` is the clickable label — its color is **static** (it no longer changes with the switch state); style it however you like through its own content.

## Table

```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead align="right">Action</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell emphasized>Richard Hendricks</TableCell>
      <TableCell align="right"><a href="#">Edit</a></TableCell>
    </TableRow>
  </TableBody>
</Table>
```

`Table` props: `variant?: 'normal' | 'zebra' | 'header'` (default `'normal'`; `'zebra'` stripes alternating rows with a darker header, `'header'` wraps the table in a bordered, rounded card with a shaded header band). `TableHead`/`TableCell` props: `align?: 'left' | 'right' | 'center'`; `TableCell` also takes `emphasized?` for the medium-weight style. The table has a white background and is wrapped in a horizontal scroll container automatically.

## Tabs

```tsx
<Tabs defaultValue="account" onValueChange={…}>
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">…</TabsContent>
  <TabsContent value="password">…</TabsContent>
</Tabs>
```

Root props: `value?`, `defaultValue` (required), `onValueChange?`, and `variant?: 'normal' | 'snake'` (default `'normal'` — the white sliding pill; `'snake'` uses a white track with a gray pill that snakes between self-highlighting tabs). The active value is the React equivalent of the official `tabSelected`; the marker repositioning (`tabRepositionMarker`, re-run on resize) and content show/hide (`tabContentActive`) are handled internally as you switch tabs.

## TextAnimation

```tsx
const ref = useRef<TextAnimationHandle>(null);

<TextAnimation ref={ref} variant="scale">Pines UI React</TextAnimation>
ref.current?.animateText(); // replay
```

Animates a string character by character with GSAP, loaded from the cdnjs CDN at runtime (needs network access; the text shows un-animated if the script can't load). `children` must be a plain string — it's split into individual `<span>`s (the official `splitCharactersIntoSpans`).

Props: `variant?: 'scale' | 'rise' | 'fade'` (default `'scale'` — a zoom-in from 4×; `'rise'` tumbles each character up with a rotation; `'fade'` is a slow opacity stagger), and `startingAnimation?` / `endingAnimation?` to override the per-character GSAP states (the official property names). The `animateText()` method is exposed through the component `ref` (`TextAnimationHandle`) to replay; the GSAP loader (`addScriptToHead`) runs automatically once per page. Renders an `<h1>` (size it via `className`).

## TextInput

```tsx
<TextInput placeholder="Name" />
```

A styled `<input>`; all input attributes are forwarded.

## Textarea

```tsx
// drag-resizable, bounded by min/max height
<Textarea placeholder="Type your message here." resizable minHeight={80} maxHeight={200} />

// or grow automatically with the content (scrolls once it hits maxHeight)
<Textarea placeholder="Type your message here." autoResize maxHeight={200} />
```

Props: `autoResize?` grows the textarea with its content; `resizable?` lets the user drag-resize it (ignored when `autoResize` is on); `minHeight?` / `maxHeight?` bound the height (a number is treated as px). When `autoResize` hits `maxHeight` the content scrolls.

## Toast

```tsx
// 1. Wrap your app once (this position is the default for toasts):
<ToastProvider position="top-center">
  <App />
</ToastProvider>

// 2. Fire toasts from any descendant:
const { toast } = useToast();
toast({
  title: 'Event scheduled',
  description: 'Friday, June 12 at 4:30pm',
  type: 'success',          // 'default' | 'success' | 'info' | 'warning' | 'danger'
  position: 'bottom-right', // override per toast; each position gets its own stack
  duration: 4000,            // ms; 0 disables auto-dismiss
});
```

`ToastProvider` props: `position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'` (default `'top-right'`) — the fallback for any toast that doesn't set its own `position`. Each distinct position renders its own stack, so toasts can be summoned at different corners simultaneously.

## Tooltip

```tsx
<Tooltip text="Tooltip text" position="top" arrow bgColor="#171717" textColor="#fff">
  <span>hover me</span>
</Tooltip>
```

Props: `text: ReactNode`, `position?: 'top' | 'bottom' | 'left' | 'right'` (default `'top'`), `arrow?` (default true), `bgColor?` / `textColor?` to recolor the bubble and arrow (default the near-black bubble with white text). Also shows on keyboard focus.

## TypingEffect

```tsx
<TypingEffect
  texts={['Alpine JS is Amazing', 'It is Truly Awesome!']}
  typeSpeed={110}
  pauseEnd={1500}
/>
```

Props: `texts: string[]`, `typeSpeed?`, `cursorSpeed?`, `pauseEnd?`, `pauseStart?` (all ms).

## Video

```tsx
<Video
  sources={{ mp4: '/video.mp4', webm: '/video.webm' }}
  poster="/poster.jpg"
  autoHideControlsDelay={3000}
/>
```

A custom video player: a centered play button before playback, click-to-toggle play, volume control that expands on hover, a seek bar with elapsed/total time, fullscreen, and controls that auto-hide after `autoHideControlsDelay` ms while playing. Props: `sources: { mp4?, webm?, ogg? }`, `poster?`, `autoHideControlsDelay?`. Default size is `max-width: 640px` with a 16:9 aspect ratio — override via `className`/`style`.
