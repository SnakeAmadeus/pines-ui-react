/**
 * Read-only code snippets shown by each demo section's Preview/Code toggle.
 * Keyed by section id.
 */
export const codeSamples: Record<string, string> = {
  accordion: `<Accordion hoverUnderline hoverShade={false}>
  <AccordionItem title="What is Pines?">
    Pines is a UI library built for AlpineJS and TailwindCSS.
  </AccordionItem>
  {/* items need no key — stable ones are assigned automatically */}
  <AccordionItem title="Can items contain rich content?">
    <p>
      Yes — <b>bold</b>, <a href="https://devdojo.com/pines">links</a>,
      <span>spans</span>,<br /> line breaks, and paragraphs.
    </p>
    <img src="/mountains.jpeg" alt="" /> {/* centered by default */}
  </AccordionItem>
</Accordion>`,

  alert: `<Alert icon={<TerminalIcon />}>
  <AlertTitle>Alert Message Headline</AlertTitle> {/* renders an <h5> */}
  <AlertDescription>
    This is the subtext for your alert message. {/* renders a <div> */}
  </AlertDescription>
</Alert>`,

  badge: `<Badge>Badge</Badge>
<Badge bgColor="#2563eb" textColor="#ffffff" size="medium">New</Badge>
{/* size: 'small' (default) | 'medium' | 'large' */}`,

  banner: `const [visible, setVisible] = useState(true);

<Banner
  bannerVisible={visible}          // default false
  bannerVisibleAfter={300}         // ms before the slide-in
  lead="New Feature"
  icon={<MagicWandIcon />}
  onClose={() => setVisible(false)}
>
  Click here to learn about our latest feature
</Banner>`,

  breadcrumbs: `<Breadcrumbs showBorder separator=">">  {/* '>' | '/' | '|' | '\\\\' */}
  <BreadcrumbsItem href="/" icon={<HomeIcon />}>Dashboard</BreadcrumbsItem>
  <BreadcrumbsItem href="/settings" icon={<CogIcon />}>Settings</BreadcrumbsItem>
  <BreadcrumbsItem href="/users" icon={<UsersIcon />}>Users</BreadcrumbsItem>
  <BreadcrumbsItem active>Adam Wathan</BreadcrumbsItem>
</Breadcrumbs>`,

  button: `<Button>Button</Button>

{/* custom colors; hover darkens automatically */}
<Button bgColor="#2563eb" textColor="#ffffff">Save</Button>

{/* a single icon before or after the text */}
<Button><PlusIcon /> New item</Button>
<Button>Next <ArrowIcon /></Button>`,

  card: `<Card>
  <CardImage src="/product.jpg" alt="Product" />
  <CardContent>
    <CardTitle>Product Name</CardTitle>
    <CardDescription>
      This card element can be used to display a product, post, or any
      other type of data.
    </CardDescription>
    <Button style={{ width: '100%' }}>View Product</Button>
  </CardContent>
</Card>`,

  checkbox: `// the checked value binds to a React state
const [checked, setChecked] = useState(true);

<Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)}>
  Checkbox
</Checkbox>`,

  command: `<Command placeholder="Type a command or search..." onSelect={(v) => run(v)}>
  <CommandGroup heading="Suggestions">
    <CommandItem value="calendar" icon={<CalendarIcon />}>Calendar</CommandItem>
    <CommandItem value="emoji" icon={<SmileIcon />}>Search Emoji</CommandItem>
  </CommandGroup>
  <CommandGroup heading="Settings">
    <CommandItem value="profile" icon={<UserIcon />} shortcut="⌘P">Profile</CommandItem>
    {/* searchOnly items stay hidden until a search matches them */}
    <CommandItem value="keyboard" shortcut="⌘K" searchOnly>Keyboard Settings</CommandItem>
  </CommandGroup>
</Command>`,

  'context-menu': `// items auto-inset when any sibling on the level has a gutter mark
const [person, setPerson] = useState('Adam Wathan');

<ContextMenu
  trigger={<div>Right click here</div>}
  variant="normal"  // 'compact' tightens row spacing and the gutter inset
>
  <ContextMenuItem shortcut="⌘[">Back</ContextMenuItem>
  {/* hover colors are per item */}
  <ContextMenuItem hoverBgColor="#fee2e2" hoverTextColor="#dc2626">
    Move To Trash
  </ContextMenuItem>
  <ContextMenuItem shortcut="⌘]" disabled>Forward</ContextMenuItem>
  <ContextMenuSubmenu label="More Tools">
    <ContextMenuItem shortcut="⇧⌘S">Save Page As...</ContextMenuItem>
  </ContextMenuSubmenu>
  <ContextMenuSeparator />
  <ContextMenuItem checked keepOpen onSelect={toggle}>Show Bookmarks Bar</ContextMenuItem>
  <ContextMenuLabel>People</ContextMenuLabel>
  <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
    <ContextMenuRadioItem value="Adam Wathan">Adam Wathan</ContextMenuRadioItem>
    <ContextMenuRadioItem value="Caleb Porzio">Caleb Porzio</ContextMenuRadioItem>
  </ContextMenuRadioGroup>
</ContextMenu>`,

  'copy-to-clipboard': `<CopyToClipboard
  text="npm install pines-ui-react"
  label="Copy to Clipboard"
  copiedLabel="Copied to Clipboard"
  notificationDuration={3000}
  successBgColor="#ffffff"   // button background while copied
  successTextColor="#22c55e" // text/icon color while copied
  showText                   // false renders an icon-only button
/>`,

  'date-picker': `<DatePicker
  format="M d, Y"   // 'M d, Y' | 'MM-DD-YYYY' | 'DD-MM-YYYY' | 'YYYY-MM-DD' | 'D d M, Y'
  placeholder="Select date"
  onValueChange={(date, formatted) => console.log(date, formatted)}
/>`,

  'dropdown-menu': `const [theme, setTheme] = useState('light');

<DropdownMenu>
  <DropdownMenuTrigger>
    <button>Adam Wathan</button> {/* any trigger element */}
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem icon={<UserIcon />} shortcut="⇧⌘P">Profile</DropdownMenuItem>
    {/* submenus use safe-triangle aiming; items auto-align when any
        sibling has an icon, check, or radio dot */}
    <DropdownMenuSubmenu label="Invite users" icon={<UserPlusIcon />}>
      <DropdownMenuItem icon={<MailIcon />}>Email</DropdownMenuItem>
    </DropdownMenuSubmenu>
    <DropdownMenuItem disabled>API</DropdownMenuItem>
    <DropdownMenuItem checked keepOpen onSelect={toggle}>Notifications</DropdownMenuItem>
    {/* hover colors are per item */}
    <DropdownMenuItem hoverBgColor="#fee2e2" hoverTextColor="#dc2626">Delete</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
      <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>`,

  'full-screen-modal': `const [open, setOpen] = useState(false);

<FullScreenModal
  fullscreenModal={open}      // boolean toggling the modal open/closed
  onOpenChange={setOpen}
  variant="default"           // 'slide' enters/leaves from the bottom
>
  <FullScreenModalTrigger>
    <Button>Preview</Button>
  </FullScreenModalTrigger>
  <FullScreenModalContent
    sideImage="/pines-bg-2.png"   // omit for no side panel at all
    sideImagePosition="left"      // or 'right'
  >
    {/* fills the whole viewport; Escape or the built-in button closes */}
    <h1>Create an account</h1>
  </FullScreenModalContent>
</FullScreenModal>`,

  'hover-card': `const [hovered, setHovered] = useState(false);

<HoverCard
  hoverCardHovered={hovered}    // controlled visibility
  onHoveredChange={setHovered}
  hoverCardDelay={600}          // ms before the card shows
  hoverCardLeaveDelay={500}     // ms before it hides after leaving
>
  <HoverCardTrigger>
    <a href="https://devdojo.com">@thedevdojo</a>
  </HoverCardTrigger>
  <HoverCardContent>
    <img src="/devdojo.jpg" alt="" />
    <div>
      <h1>@thedevdojo</h1>  {/* 24px line-height */}
      <p>The creative platform for developers.</p> {/* 14px / 20px */}
      <footer>Joined June 2020</footer> {/* 12px / 16px */}
    </div>
  </HoverCardContent>
</HoverCard>`,

  'image-gallery': `const galleryRef = useRef<ImageGalleryHandle>(null);
const [opened, setOpened] = useState(false);

<ImageGallery
  ref={galleryRef}
  columns={5}
  images={[
    { src: '/mountains-01.jpeg', alt: 'Photo of Mountains' },
    { src: '/mountains-02.jpeg', alt: 'Photo of Mountains 02' },
    // ...thumbnails get data-index="1", "2", ... automatically
  ]}
  imageGalleryOpened={opened}   // controlled lightbox visibility
  onOpenedChange={setOpened}
  onActiveImageChange={(imageIndex, activeUrl) => console.log(imageIndex, activeUrl)}
/>

{/* the official methods, via the ref */}
galleryRef.current?.imageGalleryOpen(3); // 1-based index
galleryRef.current?.imageGalleryNext();
galleryRef.current?.imageGalleryPrev();
galleryRef.current?.imageGalleryClose();`,

  marquee: `{/* single track: children scroll left by default */}
<Marquee duration={20} fade>
  <span>Laravel</span>
  <span>Tailwind CSS</span>
</Marquee>

{/* multiple tracks: the container grows to fit (min-height 4rem) */}
<Marquee duration={20}>
  <MarqueeTrack slideDirection="left">
    <span>Laravel</span>
    <a href="https://devdojo.com/pines">Pines UI</a>
  </MarqueeTrack>
  <MarqueeTrack slideDirection="right" duration={30}>
    <span>Alpine JS</span>
  </MarqueeTrack>
  {/* p / span / a inside default to rgb(226, 226, 226) text */}
</Marquee>`,

  menubar: `const [open, setOpen] = useState(false);     // menuBarOpen
const [menu, setMenu] = useState(null);       // menuBarMenu ('file', ...)
const [profile, setProfile] = useState('Taylor Otwell');

<Menubar
  menuBarOpen={open} onOpenChange={setOpen}
  menuBarMenu={menu} onMenuChange={setMenu}
>
  <MenubarMenu label="File" value="file">
    <MenubarItem shortcut="⌘T">New Tab</MenubarItem>
    <MenubarItem disabled>New Incognito Window</MenubarItem>
    <MenubarSeparator />
    {/* submenus use safe-triangle aiming */}
    <MenubarSubmenu label="Share">
      <MenubarItem>Email link</MenubarItem>
    </MenubarSubmenu>
  </MenubarMenu>
  <MenubarMenu label="View" value="view">
    {/* items auto-align when any sibling has a check/dot */}
    <MenubarItem checked onSelect={toggle}>Always Show Bookmarks Bar</MenubarItem>
    <MenubarItem shortcut="⌘R">Reload</MenubarItem>
  </MenubarMenu>
  <MenubarMenu label="Profiles" value="profiles">
    <MenubarLabel>Switch profile</MenubarLabel>
    <MenubarRadioGroup value={profile} onValueChange={setProfile}>
      {/* hover colors are per item */}
      <MenubarRadioItem value="Taylor Otwell" hoverBgColor="#eef2ff">
        Taylor Otwell
      </MenubarRadioItem>
    </MenubarRadioGroup>
  </MenubarMenu>
</Menubar>`,

  modal: `const [open, setOpen] = useState(false);

<Modal
  modalOpen={open}        // boolean toggling the modal open/closed
  onOpenChange={setOpen}
  variant="default"       // 'white-blur' | 'dim-blur' restyle overlay + panel
>
  <ModalTrigger>
    <Button>Open</Button>
  </ModalTrigger>
  <ModalContent>
    <ModalTitle>Modal Title</ModalTitle>
    <p>This is placeholder text. Replace it with your own content.</p>
  </ModalContent>
</Modal>`,

  'monaco-editor': `const monacoRef = useRef<MonacoEditorHandle>(null);

<MonacoEditor
  ref={monacoRef}
  monacoContent="<div>Hello</div>"     // initial value
  monacoLanguage="html"
  monacoPlaceholder                     // show placeholder when empty
  monacoPlaceholderText="Start typing here"
  monacoLoader                          // loading spinner until ready
  monacoFontSize={15}
  monacoId="my-editor"                  // unique id for multiple editors
  monacoEditor={(editor) => editor.onDidBlurEditorWidget(() => …)}
  onChange={(value) => console.log(value)}
  roundBorder                           // 8px border radius
/>

{/* via the ref */}
monacoRef.current?.monacoEditorFocus();
monacoRef.current?.updatePlaceholder('');
{/* the loader script is added to <head> automatically, once per page */}`,

  'navigation-menu': `const [open, setOpen] = useState(false);   // navigationMenuOpen
const [menu, setMenu] = useState(null);     // navigationMenu ('getting-started', ...)

<NavigationMenu
  navigationMenuOpen={open} onOpenChange={setOpen}
  navigationMenu={menu} onMenuChange={setMenu}
  navigationMenuCloseDelay={200}
>
  <NavigationMenuItem label="Getting started" value="getting-started">
    {/* this item's panel; the shared dropdown re-centers under the
        trigger, and hovering the panel keeps it open */}
    <NavigationMenuContentLink
      href="/docs"
      title="Introduction"
      description="Re-usable elements built using Alpine JS and Tailwind CSS."
    />
  </NavigationMenuItem>
  <NavigationMenuItem label="Learn More" value="learn-more">…</NavigationMenuItem>
  <NavigationMenuLink href="/docs">Documentation</NavigationMenuLink>
</NavigationMenu>`,

  pagination: `<Pagination
  page={page}
  totalPages={9}
  onPageChange={setPage}
  siblings={1}              // pages around the current one
  hoverBgColor="#f9fafb"    // hover colors of the page links
  hoverTextColor="#171717"
  hoverUnderline            // false disables the underline animation
  summary={<>Showing <strong>1</strong> to <strong>10</strong> of <strong>89</strong> results</>}
/>
{/* ellipses follow the standard windowing: 1 … 4 5 [6] 7 8 … 20 */}`,

  popover: `const [open, setOpen] = useState(false);

<Popover popoverOpen={open} onOpenChange={setOpen}>
  <PopoverTrigger>
    {/* the official round trigger: a lone icon makes a 40px circle,
        icon + text widens into a pill (order decides the icon side) */}
    <PopoverButton aria-label="Open popover">
      <SlidersIcon /> Settings
    </PopoverButton>
  </PopoverTrigger>
  <PopoverContent popoverArrow popoverOffset={8} popoverPosition="bottom">
    <h4>Dimensions</h4>
    <input defaultValue="100%" /> {/* focused automatically on open */}
    {/* flips above the trigger when there's no room below
        (the official popoverHeightCalculate / popoverPositionCalculate) */}
  </PopoverContent>
</Popover>`,

  progress: `<Progress value={42} /> {/* 0–100, clamped */}

{/* size 'small' is the thinner blue variant; color overrides the bar */}
<Progress value={42} size="small" color="#16a34a" />`,

  quote: `<Quote>
  These are some of the sleekest looking designs built for Alpine and
  Tailwind. I will definitely be using these in my next project.
  <QuoteAuthor name="John Doe" title="Web Designer" avatar="/johndoe.png" />
</Quote>`,

  'radio-group': `<RadioGroup
  defaultValue="tailwind"
  onValueChange={(v) => console.log(v)}
  hoverCursor          // false keeps the default cursor over options
>
  <RadioGroupItem
    value="tailwind"
    title="Tailwind CSS"
    description="A utility-first CSS framework for rapid UI development."
  />
  <RadioGroupItem value="alpine" title="Alpine JS" description="…" />
</RadioGroup>`,

  'range-slider': `<RangeSlider
  min={0}
  max={100}
  value={value}
  onChange={(e) => setValue(Number(e.target.value))}
  size="medium"               // 'small' | 'medium' | 'large' (medium = Progress height)
  trackColor="#e5e5e5"        // unfilled track
  thumbColor="#2563eb"        // thumb + filled track
  valuePosition="right"       // 'left' | 'right' | 'top' | 'bottom'; omit to hide
/>`,

  rating: `const [stars, setStars] = useState(0);

<Rating
  maxStars={5}
  value={stars}               // bind to your own state
  onValueChange={setStars}
  variant="default"           // 'default' | 'gold' | 'heart'
  labelPosition="top"         // 'top' | 'bottom' | 'left' | 'right' | 'none'
  label={(v) => \`You picked \${v}\`}  // ReactNode or (value) => ReactNode
  showReset                   // default false
/>`,

  'retro-grid': `<RetroGrid angle={60} duration={15}>
  <h1>Retro-Grid</h1> {/* children are centered over the grid */}
</RetroGrid>`,

  select: `<Select placeholder="Select Item" onValueChange={(v) => console.log(v)}>
  <SelectItem value="milk">Milk</SelectItem>
  <SelectItem value="eggs">Eggs</SelectItem>
  {/* ↑ ↓ Enter Esc + type-ahead all supported */}
</Select>

{/* searchable adds a filter input inside the open list */}
<Select searchable searchPlaceholder="Search items..." placeholder="Select Item">
  <SelectItem value="milk">Milk</SelectItem>
  <SelectItem value="eggs">Eggs</SelectItem>
</Select>`,

  'slide-over': `<SlideOver position="right" duration={500}>
  <SlideOverTrigger>
    <Button>Open</Button>
  </SlideOverTrigger>
  <SlideOverContent title="Slide Over Title">
    …panel body…
  </SlideOverContent>
</SlideOver>`,

  switch: `<Switch
  defaultChecked
  onCheckedChange={(on) => console.log(on)}
  onColor="#16a34a"          // track color when on
>
  {/* the label color is static — style it yourself */}
  <span style={{ color: '#16a34a' }}>Enable Feature</span>
</Switch>`,

  table: `<Table variant="normal">  {/* 'normal' | 'zebra' | 'header' */}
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
</Table>`,

  tabs: `<Tabs defaultValue="account" variant="normal">  {/* 'normal' | 'snake' */}
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">…</TabsContent>
  <TabsContent value="password">…</TabsContent>
</Tabs>`,

  'text-animation': `const ref = useRef<TextAnimationHandle>(null);

<TextAnimation ref={ref} variant="scale">  {/* 'scale' | 'rise' | 'fade' */}
  Pines UI React
</TextAnimation>

// replay, or override the per-character motion
ref.current?.animateText();
<TextAnimation
  startingAnimation={{ opacity: 0, scale: 4 }}
  endingAnimation={{ opacity: 1, scale: 1, stagger: 0.07, duration: 1, ease: 'expo.out' }}
>
  Custom
</TextAnimation>
{/* GSAP is loaded from the cdnjs CDN at runtime */}`,

  'text-input': `<TextInput placeholder="Name" />`,

  textarea: `{/* drag-resizable, bounded by min/max height */}
<Textarea placeholder="Type your message here." resizable minHeight={80} maxHeight={200} />

{/* or grow automatically with the content */}
<Textarea placeholder="Type your message here." autoResize maxHeight={200} />`,

  toast: `// 1. wrap your app once (position is the default for toasts)
<ToastProvider position="top-center">
  <App />
</ToastProvider>

// 2. fire toasts from any descendant
const { toast } = useToast();
toast({
  title: 'Default Toast Notification',
  description: 'This is an example toast notification',
  type: 'success',          // 'default' | 'success' | 'info' | 'warning' | 'danger'
  position: 'bottom-right', // override per toast; each position gets its own stack
  duration: 4000,
});`,

  tooltip: `<Tooltip text="Tooltip text" position="top" arrow bgColor="#171717" textColor="#fff">
  <span>hover me</span>
</Tooltip>
{/* position: 'top' | 'bottom' | 'left' | 'right' */}`,

  'typing-effect': `<TypingEffect
  texts={['Alpine JS is Amazing', 'It is Truly Awesome!', 'You Have to Try It!']}
  typeSpeed={110}
  pauseEnd={1500}
/>`,

  video: `<Video
  sources={{
    mp4: '/coast.mp4',
    webm: '/coast.webm',
    ogg: '/coast.ogg',
  }}
  autoHideControlsDelay={3000}
/>`,
};
