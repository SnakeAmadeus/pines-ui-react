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
  Combobox,
  ComboboxItem,
  Command,
  CommandGroup,
  CommandItem,
  ContextMenu,
  ContextMenuItem,
  ContextMenuSeparator,
  CopyToClipboard,
  DatePicker,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuTrigger,
  FullScreenModal,
  FullScreenModalContent,
  FullScreenModalTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  ImageGallery,
  Marquee,
  Menubar,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarSub,
  Modal,
  MonacoEditor,
  NavigationMenu,
  NavigationMenuContentLink,
  NavigationMenuItem,
  NavigationMenuLink,
  ModalContent,
  ModalTitle,
  ModalTrigger,
  Pagination,
  Popover,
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
  TextInput,
  Textarea,
  ToastProvider,
  Tooltip,
  TypingEffect,
  Video,
  useToast,
  type ToastPosition,
  type ToastType,
  type TooltipPosition,
} from '../src';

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
  return (
    <section id={id} className="section">
      <h2 className="section__title">{title}</h2>
      <p className="section__description">{description}</p>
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
    </section>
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
  ['combobox', 'Combobox'],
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
  ['text-input', 'Text Input'],
  ['textarea', 'Textarea'],
  ['toast', 'Toast'],
  ['tooltip', 'Tooltip'],
  ['typing-effect', 'Typing Effect'],
  ['video', 'Video'],
];

const UserIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CardIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </svg>
);

const TerminalIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" x2="20" y1="19" y2="19" />
  </svg>
);

function ToastSection() {
  const { toast } = useToast();
  const [type, setType] = useState<ToastType>('default');

  return (
    <Section
      id="toast"
      title="Toast"
      description="Stacked notifications via ToastProvider + useToast(). Auto-dismisses after the configured duration."
      knobs={
        <Knob label="type">
          <select value={type} onChange={(e) => setType(e.target.value as ToastType)}>
            {['default', 'success', 'info', 'warning', 'danger'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Knob>
      }
    >
      <Button
        variant="secondary"
        onClick={() =>
          toast({
            title: type === 'default' ? 'Event scheduled' : `${type[0].toUpperCase()}${type.slice(1)}!`,
            description: 'Friday, June 12 at 4:30pm',
            type,
          })
        }
      >
        Show Toast
      </Button>
    </Section>
  );
}

function ProgressSection() {
  const [value, setValue] = useState(0);
  const [running, setRunning] = useState(true);
  const raf = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    if (!running) return;
    raf.current = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 1)), 100);
    return () => clearInterval(raf.current);
  }, [running]);

  return (
    <Section
      id="progress"
      title="Progress"
      description="A progress bar with an animated fill."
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
        </>
      }
    >
      <div style={{ width: '100%', maxWidth: '24rem' }}>
        <Progress value={value} />
      </div>
    </Section>
  );
}

export function App() {
  // knob state
  const [buttonVariant, setButtonVariant] = useState<'primary' | 'secondary'>('primary');
  const [buttonText, setButtonText] = useState('Button');
  const [badgeText, setBadgeText] = useState('Badge');
  const [alertIcon, setAlertIcon] = useState(true);
  const [tooltipPos, setTooltipPos] = useState<TooltipPosition>('top');
  const [tooltipArrow, setTooltipArrow] = useState(true);
  const [tooltipText, setTooltipText] = useState('Tooltip text');
  const [switchLabel, setSwitchLabel] = useState('Enable Feature');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(8);
  const [ratingStars, setRatingStars] = useState(5);
  const [marqueeDuration, setMarqueeDuration] = useState(20);
  const [bannerKey, setBannerKey] = useState(0);
  const [toastPosition, setToastPosition] = useState<ToastPosition>('top-right');
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <ToastProvider position={toastPosition}>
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
              <code>import 'pines-ui-react/styles.css'</code>. Each preview below has knobs to
              adjust the component.
            </p>
          </div>

          <Section
            id="accordion"
            title="Accordion"
            description="Toggleable sections; opening one closes the others."
          >
            <div style={{ width: '100%', maxWidth: '32rem' }}>
              <Accordion>
                <AccordionItem title="What is Pines?">
                  Pines is a UI library built for AlpineJS and TailwindCSS — this is its React port.
                </AccordionItem>
                <AccordionItem title="How do I install this port?">
                  Run npm install pines-ui-react, import the components and the stylesheet, and
                  you're done.
                </AccordionItem>
                <AccordionItem title="Can I use it with other libraries?">
                  Absolutely! The components are self-contained .tsx + .scss with no other
                  dependencies.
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
                <AlertTitle>Alert Message Headline</AlertTitle>
                <AlertDescription>
                  This is the subtext for your alert message, providing important information or
                  instructions.
                </AlertDescription>
              </Alert>
            </div>
          </Section>

          <Section
            id="badge"
            title="Badge"
            description="A small pill for statuses and counts."
            knobs={
              <Knob label="text">
                <input type="text" value={badgeText} onChange={(e) => setBadgeText(e.target.value)} />
              </Knob>
            }
          >
            <Badge>{badgeText}</Badge>
          </Section>

          <Section
            id="banner"
            title="Banner"
            description="An announcement bar that slides in. Positioning (fixed top, etc.) is left to your own wrapper classes."
            plain
            knobs={
              <Knob label="replay">
                <button onClick={() => setBannerKey((k) => k + 1)}>Show again</button>
              </Knob>
            }
          >
            <Banner
              key={bannerKey}
              lead="New Feature"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 4V2m0 16v-2M8 9h2m10 0h2M17.8 11.8 19 13M15 9h0M17.8 6.2 19 5m-7 7 7 7M6.2 6.2 5 5" />
                </svg>
              }
            >
              Click here to learn about our latest feature
            </Banner>
          </Section>

          <Section
            id="breadcrumbs"
            title="Breadcrumbs"
            description="A navigation trail; separators are inserted automatically between items."
          >
            <Breadcrumbs>
              <BreadcrumbsItem href="#breadcrumbs" aria-label="Home">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                  <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
                </svg>
              </BreadcrumbsItem>
              <BreadcrumbsItem href="#breadcrumbs">Checkout</BreadcrumbsItem>
              <BreadcrumbsItem href="#breadcrumbs">Payment</BreadcrumbsItem>
              <BreadcrumbsItem active>Delivery Address</BreadcrumbsItem>
            </Breadcrumbs>
          </Section>

          <Section
            id="button"
            title="Button"
            description="The standard Pines button in primary (solid) and secondary (bordered) variants."
            knobs={
              <>
                <Knob label="variant">
                  <select
                    value={buttonVariant}
                    onChange={(e) => setButtonVariant(e.target.value as 'primary' | 'secondary')}
                  >
                    <option>primary</option>
                    <option>secondary</option>
                  </select>
                </Knob>
                <Knob label="text">
                  <input
                    type="text"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                  />
                </Knob>
              </>
            }
          >
            <Button variant={buttonVariant}>{buttonText}</Button>
          </Section>

          <Section id="card" title="Card" description="A content card with image, title, description, and action." tall>
            <Card>
              <CardImage
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=60"
                alt="Product"
              />
              <CardContent>
                <CardTitle>Product Name</CardTitle>
                <CardDescription>
                  This card element can be used to display a product, post, or any other type of
                  data.
                </CardDescription>
                <Button style={{ width: '100%', height: '2.5rem' }}>View Product</Button>
              </CardContent>
            </Card>
          </Section>

          <Section id="checkbox" title="Checkbox" description="A styled checkbox with a label.">
            <Checkbox defaultChecked>Checkbox</Checkbox>
          </Section>

          <Section
            id="combobox"
            title="Combobox"
            description="The simpler select variant: a toggle button with a hoverable option list."
            tall
          >
            <Combobox placeholder="Select Item">
              {['Milk', 'Eggs', 'Cheese', 'Bread', 'Apples'].map((item) => (
                <ComboboxItem key={item} value={item.toLowerCase()}>
                  {item}
                </ComboboxItem>
              ))}
            </Combobox>
          </Section>

          <Section
            id="command"
            title="Command"
            description="A command palette with search filtering, grouped items, and arrow-key navigation."
            tall
          >
            <div style={{ width: '100%', maxWidth: '36rem' }}>
              <Command onSelect={(value) => console.log('command:', value)}>
                <CommandGroup heading="Suggestions">
                  <CommandItem value="calendar" icon={CardIcon}>
                    Calendar
                  </CommandItem>
                  <CommandItem value="emoji" icon={TerminalIcon}>
                    Search Emoji
                  </CommandItem>
                  <CommandItem value="calculator" icon={CardIcon}>
                    Calculator
                  </CommandItem>
                </CommandGroup>
                <CommandGroup heading="Settings">
                  <CommandItem value="profile" icon={UserIcon} shortcut="⌘P">
                    Profile
                  </CommandItem>
                  <CommandItem value="billing" icon={CardIcon} shortcut="⌘B">
                    Billing
                  </CommandItem>
                  <CommandItem value="keyboard-settings" icon={TerminalIcon} shortcut="⌘K" searchOnly>
                    Keyboard Settings
                  </CommandItem>
                </CommandGroup>
              </Command>
            </div>
          </Section>

          <Section
            id="context-menu"
            title="Context Menu"
            description="Right-click the dashed area to open the menu at the cursor."
            tall
          >
            <ContextMenu
              trigger={
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20rem',
                    height: '10rem',
                    border: '2px dashed #d4d4d4',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    color: '#737373',
                    userSelect: 'none',
                  }}
                >
                  Right click here
                </div>
              }
            >
              <ContextMenuItem shortcut="⌘[">Back</ContextMenuItem>
              <ContextMenuItem shortcut="⌘]" disabled>
                Forward
              </ContextMenuItem>
              <ContextMenuItem shortcut="⌘R">Reload</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem shortcut="⌘⇧B">Show Bookmarks Bar</ContextMenuItem>
              <ContextMenuItem>Show Full URLs</ContextMenuItem>
            </ContextMenu>
          </Section>

          <Section
            id="copy-to-clipboard"
            title="Copy to Clipboard"
            description="Copies the given text and confirms with a temporary success state."
          >
            <CopyToClipboard text="npm install pines-ui-react" />
          </Section>

          <Section
            id="date-picker"
            title="Date Picker"
            description="A calendar dropdown with month navigation, today highlighting, and multiple output formats."
            tall
          >
            <DatePicker
              format="M d, Y"
              onValueChange={(date, formatted) => console.log('picked:', date, formatted)}
            />
          </Section>

          <Section
            id="dropdown-menu"
            title="Dropdown Menu"
            description="A menu with labels, items, shortcuts, separators, and a hover submenu."
            tall
          >
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="secondary">Open Menu</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem icon={UserIcon} shortcut="⇧⌘P">
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem icon={CardIcon} shortcut="⌘B">
                  Billing
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuSub label="Invite users" icon={UserIcon}>
                  <DropdownMenuItem>Email</DropdownMenuItem>
                  <DropdownMenuItem>Message</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>More...</DropdownMenuItem>
                </DropdownMenuSub>
                <DropdownMenuItem shortcut="⌘+T">New Team</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled>API</DropdownMenuItem>
                <DropdownMenuItem shortcut="⇧⌘Q">Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Section>

          <Section
            id="full-screen-modal"
            title="Full Screen Modal"
            description="A modal that covers the whole viewport, with Escape and a close button."
          >
            <FullScreenModal>
              <FullScreenModalTrigger>
                <Button variant="secondary">Preview</Button>
              </FullScreenModalTrigger>
              <FullScreenModalContent>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    height: '100%',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  <h1 style={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.025em' }}>
                    Create an account
                  </h1>
                  <p style={{ fontSize: '0.875rem', color: '#737373' }}>
                    Enter your email below to create your account
                  </p>
                  <div style={{ width: '100%', maxWidth: '20rem', display: 'grid', gap: '0.5rem' }}>
                    <TextInput placeholder="name@example.com" />
                    <Button style={{ width: '100%', height: '2.5rem' }}>Sign up with Email</Button>
                  </div>
                </div>
              </FullScreenModalContent>
            </FullScreenModal>
          </Section>

          <Section
            id="hover-card"
            title="Hover Card"
            description="Reveals a rich preview card after hovering the trigger (600ms in, 500ms out)."
            tall
          >
            <HoverCard>
              <HoverCardTrigger>
                <a href="#hover-card">@thedevdojo</a>
              </HoverCardTrigger>
              <HoverCardContent>
                <img
                  src="https://cdn.devdojo.com/users/June2022/devdojo.jpg"
                  alt="devdojo"
                  style={{ width: '3.5rem', height: '3.5rem', borderRadius: '9999px' }}
                />
                <div>
                  <p style={{ fontWeight: 700, marginBottom: '0.25rem' }}>@thedevdojo</p>
                  <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '0.25rem' }}>
                    The creative platform for developers. Community, tools, products, and more.
                  </p>
                  <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Joined June 2020</p>
                </div>
              </HoverCardContent>
            </HoverCard>
          </Section>

          <Section
            id="image-gallery"
            title="Image Gallery"
            description="A thumbnail grid that opens a lightbox with previous/next controls and arrow-key navigation."
            tall
          >
            <ImageGallery
              columns={5}
              images={Array.from({ length: 5 }, (_, i) => ({
                src: `https://cdn.devdojo.com/images/june2023/mountains-0${i + 1}.jpeg`,
                alt: `Photo of Mountains ${i + 1}`,
              }))}
            />
          </Section>

          <Section
            id="marquee"
            title="Marquee"
            description="An infinitely scrolling strip; children are duplicated automatically for a seamless loop."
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
              <span>Alpine JS</span>
              <span>Tailwind CSS</span>
              <span>React 19</span>
              <span>Pines UI</span>
              <span>SCSS</span>
            </Marquee>
          </Section>

          <Section
            id="menubar"
            title="Menubar"
            description="A desktop-app style menu bar: click to open, hover to switch menus, with checks, shortcuts, and submenus."
            tall
          >
            <Menubar>
              <MenubarMenu label="File">
                <MenubarItem shortcut="⌘T">New Tab</MenubarItem>
                <MenubarItem shortcut="⌘N">New Window</MenubarItem>
                <MenubarItem disabled>New Incognito Window</MenubarItem>
                <MenubarSeparator />
                <MenubarSub label="Share">
                  <MenubarItem>Email link</MenubarItem>
                  <MenubarItem>Messages</MenubarItem>
                  <MenubarItem>Notes</MenubarItem>
                </MenubarSub>
                <MenubarSeparator />
                <MenubarItem shortcut="⌘P">Print</MenubarItem>
              </MenubarMenu>
              <MenubarMenu label="Edit">
                <MenubarItem shortcut="⌘Z">Undo</MenubarItem>
                <MenubarItem shortcut="⇧⌘Z">Redo</MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Cut</MenubarItem>
                <MenubarItem>Copy</MenubarItem>
                <MenubarItem>Paste</MenubarItem>
              </MenubarMenu>
              <MenubarMenu label="View">
                <MenubarItem checked>Always Show Bookmarks Bar</MenubarItem>
                <MenubarItem checked={false}>Always Show Full URLs</MenubarItem>
                <MenubarSeparator />
                <MenubarItem inset shortcut="⌘R">
                  Reload
                </MenubarItem>
                <MenubarItem inset disabled shortcut="⇧⌘R">
                  Force Reload
                </MenubarItem>
              </MenubarMenu>
            </Menubar>
          </Section>

          <Section
            id="modal"
            title="Modal"
            description="A centered dialog with overlay, scale/fade transitions, Escape, and click-away."
          >
            <Modal>
              <ModalTrigger>
                <Button variant="secondary">Open</Button>
              </ModalTrigger>
              <ModalContent>
                <ModalTitle>Modal Title</ModalTitle>
                <p>This is placeholder text. Replace it with your own content.</p>
              </ModalContent>
            </Modal>
          </Section>

          <Section
            id="monaco-editor"
            title="Monaco Editor"
            description="A code editor powered by Monaco (loaded from a CDN at runtime) with the Pines 'blackboard' theme."
            plain
          >
            <MonacoEditor
              language="html"
              defaultValue={'<div>\n    Hello from Monaco\n</div>'}
              onChange={(value) => console.log('monaco:', value.length, 'chars')}
            />
          </Section>

          <Section
            id="navigation-menu"
            title="Navigation Menu"
            description="A nav bar whose shared dropdown slides under the hovered trigger; panels are defined per item."
            tall
          >
            <NavigationMenu>
              <NavigationMenuItem label="Getting started">
                <div style={{ display: 'flex', gap: '0.75rem', padding: '1.5rem', width: 'max-content' }}>
                  <div
                    style={{
                      width: '12rem',
                      borderRadius: '0.25rem',
                      padding: '7rem 1.75rem 1.75rem',
                      boxSizing: 'border-box',
                      color: '#fff',
                      background: 'linear-gradient(to bottom right, #262626, #000)',
                    }}
                  >
                    <span style={{ display: 'block', fontWeight: 700 }}>Pines UI React</span>
                    <span style={{ display: 'block', fontSize: '0.875rem', opacity: 0.6 }}>
                      A React port of the Alpine and Tailwind UI library
                    </span>
                  </div>
                  <div style={{ width: '18rem' }}>
                    <NavigationMenuContentLink
                      href="#navigation-menu"
                      title="Introduction"
                      description="Re-usable components rebuilt with React 19 and SCSS."
                    />
                    <NavigationMenuContentLink
                      href="#navigation-menu"
                      title="How to use"
                      description="Install the package, import the components and stylesheet."
                    />
                    <NavigationMenuContentLink
                      href="#navigation-menu"
                      title="Contributing"
                      description="All of these components are open-source."
                    />
                  </div>
                </div>
              </NavigationMenuItem>
              <NavigationMenuItem label="Learn More">
                <div style={{ display: 'flex', padding: '1.5rem', width: 'max-content' }}>
                  <div style={{ width: '18rem' }}>
                    <NavigationMenuContentLink
                      href="#navigation-menu"
                      title="React"
                      description="The library for web and native user interfaces."
                    />
                    <NavigationMenuContentLink
                      href="#navigation-menu"
                      title="Pines UI"
                      description="The original Alpine JS and Tailwind CSS library."
                    />
                  </div>
                  <div style={{ width: '18rem' }}>
                    <NavigationMenuContentLink
                      href="#navigation-menu"
                      title="SCSS"
                      description="CSS with superpowers, used for all component styles."
                    />
                    <NavigationMenuContentLink
                      href="#navigation-menu"
                      title="Vite"
                      description="Next generation frontend tooling powering the build."
                    />
                  </div>
                </div>
              </NavigationMenuItem>
              <NavigationMenuLink href="#navigation-menu">Documentation</NavigationMenuLink>
            </NavigationMenu>
          </Section>

          <Section
            id="pagination"
            title="Pagination"
            description="Page navigation with an animated underline on hover and ellipsis collapsing."
            knobs={
              <Knob label="total pages">
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={totalPages}
                  onChange={(e) => setTotalPages(Math.max(1, Number(e.target.value)))}
                />
              </Knob>
            }
          >
            <div style={{ width: '100%' }}>
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                summary={
                  <>
                    Showing <strong>{(page - 1) * 10 + 1}</strong> to{' '}
                    <strong>{page * 10}</strong> of <strong>{totalPages * 10}</strong> results
                  </>
                }
              />
            </div>
          </Section>

          <Section
            id="popover"
            title="Popover"
            description="A click-toggled panel with arrow; flips above the trigger when out of room."
            tall
          >
            <Popover>
              <PopoverTrigger>
                <Button variant="secondary">Open Popover</Button>
              </PopoverTrigger>
              <PopoverContent>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  <div>
                    <h4 style={{ fontWeight: 500, lineHeight: 1, marginBottom: '0.4rem' }}>Dimensions</h4>
                    <p style={{ fontSize: '0.875rem', color: '#737373' }}>
                      Set the dimensions for the layer.
                    </p>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center', fontSize: '0.875rem' }}>
                    <label>Width</label>
                    <TextInput defaultValue="100%" style={{ height: '2rem' }} />
                    <label>Height</label>
                    <TextInput defaultValue="25px" style={{ height: '2rem' }} />
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </Section>

          <ProgressSection />

          <Section id="quote" title="Quote" description="A pull quote with attribution.">
            <Quote>
              These are some of the sleekest looking designs I have seen. I will definitely be using
              these in my next project.
              <QuoteAuthor
                name="John Doe"
                title="Web Designer"
                avatar="https://cdn.devdojo.com/images/june2023/johndoe.png"
              />
            </Quote>
          </Section>

          <Section
            id="radio-group"
            title="Radio Group"
            description="Card-style radio options with title and description."
          >
            <div style={{ width: '100%', maxWidth: '28rem' }}>
              <RadioGroup defaultValue="react">
                <RadioGroupItem
                  value="tailwind"
                  title="Tailwind CSS"
                  description="A utility-first CSS framework for rapid UI development."
                />
                <RadioGroupItem
                  value="alpine"
                  title="Alpine JS"
                  description="A rugged and lightweight JavaScript framework."
                />
                <RadioGroupItem
                  value="react"
                  title="React"
                  description="The library for web and native user interfaces."
                />
              </RadioGroup>
            </div>
          </Section>

          <Section
            id="range-slider"
            title="Range Slider"
            description="A styled native range input with a filled track."
          >
            <div style={{ width: '100%', maxWidth: '20rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <RangeSlider
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
              />
              <span style={{ fontSize: '0.875rem', color: '#737373', width: '2.5rem' }}>
                {sliderValue}
              </span>
            </div>
          </Section>

          <Section
            id="rating"
            title="Rating"
            description="Star rating with hover preview, a confirmation message, and reset."
            knobs={
              <Knob label="max stars">
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={ratingStars}
                  onChange={(e) => setRatingStars(Math.max(1, Number(e.target.value)))}
                />
              </Knob>
            }
          >
            <Rating maxStars={ratingStars} />
          </Section>

          <Section
            id="retro-grid"
            title="Retro Grid"
            description="An animated synthwave-style perspective grid background."
            plain
          >
            <RetroGrid angle={60}>
              <h1 style={{ fontSize: '3rem', fontWeight: 700, margin: 0 }}>Retro-Grid</h1>
            </RetroGrid>
          </Section>

          <Section
            id="select"
            title="Select"
            description="A custom select with keyboard navigation (arrows, Enter, Escape, and type-ahead)."
            tall
          >
            <Select placeholder="Select Item">
              {['Milk', 'Eggs', 'Cheese', 'Bread', 'Apples', 'Bananas', 'Yogurt', 'Coffee', 'Tea'].map(
                (item) => (
                  <SelectItem key={item} value={item.toLowerCase()}>
                    {item}
                  </SelectItem>
                ),
              )}
            </Select>
          </Section>

          <Section
            id="slide-over"
            title="Slide Over"
            description="A panel that slides in from the right edge of the screen."
          >
            <SlideOver>
              <SlideOverTrigger>
                <Button variant="secondary">Open</Button>
              </SlideOverTrigger>
              <SlideOverContent title="Slide Over Title">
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
            description="A toggle switch with an optional label that reflects state."
            knobs={
              <Knob label="label">
                <input
                  type="text"
                  value={switchLabel}
                  onChange={(e) => setSwitchLabel(e.target.value)}
                />
              </Knob>
            }
          >
            <Switch defaultChecked>{switchLabel}</Switch>
          </Section>

          <Section id="table" title="Table" description="A simple data table with dividers." plain>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead align="right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ['Richard Hendricks', 30, 'Pied Piper HQ, Palo Alto'],
                  ['Erlich Bachman', 40, '5230 Penfield Ave, Woodland Hills'],
                  ['Monica Hall', 35, '2030 Stewart Drive, Sunnyvale'],
                ].map(([name, age, address]) => (
                  <TableRow key={String(name)}>
                    <TableCell emphasized>{name}</TableCell>
                    <TableCell>{age}</TableCell>
                    <TableCell>{address}</TableCell>
                    <TableCell align="right" emphasized>
                      <a href="#table">Edit</a>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Section>

          <Section
            id="tabs"
            title="Tabs"
            description="Tabs with a sliding marker that animates between triggers."
          >
            <div style={{ width: '100%', maxWidth: '24rem' }}>
              <Tabs defaultValue="account">
                <TabsList>
                  <TabsTrigger value="account">Account</TabsTrigger>
                  <TabsTrigger value="password">Password</TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                  <div style={{ border: '1px solid #e5e5e5', borderRadius: '0.5rem', padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.4rem' }}>Account</h3>
                    <p style={{ fontSize: '0.875rem', color: '#737373', marginBottom: '1rem' }}>
                      Make changes to your account here.
                    </p>
                    <TextInput placeholder="Name" defaultValue="Adam Wathan" />
                  </div>
                </TabsContent>
                <TabsContent value="password">
                  <div style={{ border: '1px solid #e5e5e5', borderRadius: '0.5rem', padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.4rem' }}>Password</h3>
                    <p style={{ fontSize: '0.875rem', color: '#737373', marginBottom: '1rem' }}>
                      Change your password here.
                    </p>
                    <TextInput type="password" placeholder="Current Password" />
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </Section>

          <Section id="text-input" title="Text Input" description="A standard styled text input.">
            <div style={{ width: '100%', maxWidth: '20rem' }}>
              <TextInput placeholder="Name" />
            </div>
          </Section>

          <Section
            id="textarea"
            title="Textarea"
            description="A styled textarea; enable autoResize to grow with content."
          >
            <div style={{ width: '100%', maxWidth: '20rem' }}>
              <Textarea autoResize placeholder="Type your message here." />
            </div>
          </Section>

          <div className="section__knobs" style={{ maxWidth: '52rem', borderRadius: '0.75rem', border: '1px solid #e5e5e5', marginBottom: '1rem' }}>
            <Knob label="toast position (applies to provider)">
              <select
                value={toastPosition}
                onChange={(e) => setToastPosition(e.target.value as ToastPosition)}
              >
                {['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'].map(
                  (p) => (
                    <option key={p}>{p}</option>
                  ),
                )}
              </select>
            </Knob>
          </div>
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
              </>
            }
          >
            <Tooltip text={tooltipText} position={tooltipPos} arrow={tooltipArrow}>
              <span
                style={{
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.75rem',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  color: '#737373',
                  background: '#f5f5f5',
                }}
              >
                hover me
              </span>
            </Tooltip>
          </Section>

          <Section
            id="typing-effect"
            title="Typing Effect"
            description="Types out a list of strings with a blinking cursor."
          >
            <TypingEffect
              texts={['React 19 is Amazing', 'It is Truly Awesome!', 'You Have to Try It!']}
            />
          </Section>

          <Section
            id="video"
            title="Video"
            description="A custom video player with auto-hiding controls, volume, seek bar, and fullscreen."
            tall
          >
            <Video
              sources={{
                mp4: 'https://cdn.devdojo.com/pines/videos/coast.mp4',
                webm: 'https://cdn.devdojo.com/pines/videos/coast.webm',
                ogg: 'https://cdn.devdojo.com/pines/videos/coast.ogg',
              }}
            />
          </Section>
        </main>
      </div>
    </ToastProvider>
  );
}
