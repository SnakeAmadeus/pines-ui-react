# Pines UI React — Component Reference

All components are imported from `pines-ui-react`. Include the stylesheet once:

```tsx
import 'pines-ui-react/styles.css';
```

Every component accepts `className` (merged onto its root element) and forwards standard HTML attributes, so positioning/layout (margins, widths, fixed placement) stays under your control and out of the library styles.

---

## Accordion

```tsx
<Accordion>
  <AccordionItem title="What is Pines?">
    Pines is a UI library built for AlpineJS and TailwindCSS.
  </AccordionItem>
  <AccordionItem title="How do I install it?">…</AccordionItem>
</Accordion>
```

`AccordionItem` props: `title: ReactNode`. One item is open at a time; clicking the open item closes it.

## Alert

```tsx
<Alert icon={<TerminalIcon />}>
  <AlertTitle>Alert Message Headline</AlertTitle>
  <AlertDescription>This is the subtext for your alert.</AlertDescription>
</Alert>
```

`Alert` props: `icon?: ReactNode` (rendered top-left; content gets extra left padding automatically).

## Badge

```tsx
<Badge>Badge</Badge>
```

## Banner

```tsx
<Banner lead="New Feature" icon={<MagicIcon />} href="/changelog" showAfter={300} onClose={() => {}}>
  Click here to learn about our latest feature
</Banner>
```

Props: `lead?`, `icon?`, `href?`, `showAfter?: number` (ms, default 300), `onClose?`. The banner is statically positioned — add `position: fixed; top: 0` via your own class if you want the original fixed behavior.

## Breadcrumbs

```tsx
<Breadcrumbs>
  <BreadcrumbsItem href="/"><HomeIcon /></BreadcrumbsItem>
  <BreadcrumbsItem href="/checkout">Checkout</BreadcrumbsItem>
  <BreadcrumbsItem active>Delivery Address</BreadcrumbsItem>
</Breadcrumbs>
```

Chevron separators are inserted automatically. `BreadcrumbsItem` props: `active?: boolean` plus anchor attributes.

## Button

```tsx
<Button>Button</Button>
<Button variant="secondary" onClick={…}>Open</Button>
```

Props: `variant?: 'primary' | 'secondary'` (default `'primary'`) plus button attributes.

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
<Checkbox defaultChecked onChange={…}>Checkbox label</Checkbox>
```

Standard input attributes are forwarded; `children` is the label.

## ContextMenu

```tsx
<ContextMenu trigger={<div>Right click here</div>}>
  <ContextMenuItem shortcut="⌘[" onSelect={…}>Back</ContextMenuItem>
  <ContextMenuItem disabled>Forward</ContextMenuItem>
  <ContextMenuSeparator />
  <ContextMenuItem>Reload</ContextMenuItem>
</ContextMenu>
```

`ContextMenu` props: `trigger: ReactNode` (the right-clickable area). The menu opens at the cursor and closes on click-away or selection. `ContextMenuItem` props: `shortcut?`, `disabled?`, `onSelect?`.

## CopyToClipboard

```tsx
<CopyToClipboard text="npm install pines-ui-react" />
```

Props: `text` (required), `label?`, `copiedLabel?`, `notificationDuration?` (ms, default 3000).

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
    <DropdownMenuSub label="Invite users" icon={<PlusIcon />}>
      <DropdownMenuItem>Email</DropdownMenuItem>
      <DropdownMenuItem>Message</DropdownMenuItem>
    </DropdownMenuSub>
    <DropdownMenuItem disabled>API</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

`DropdownMenu` props: `open?`, `defaultOpen?`, `onOpenChange?` (controlled or uncontrolled). `DropdownMenuItem` props: `icon?`, `shortcut?`, `disabled?`, `onSelect?`, `keepOpen?`. `DropdownMenuSub` reveals its children on hover.

## FullScreenModal

```tsx
<FullScreenModal>
  <FullScreenModalTrigger><Button variant="secondary">Preview</Button></FullScreenModalTrigger>
  <FullScreenModalContent>…full screen content…</FullScreenModalContent>
</FullScreenModal>
```

Props on the root: `open?`, `defaultOpen?`, `onOpenChange?`. Locks body scroll while open; closes on Escape or the built-in Close button.

## HoverCard

```tsx
<HoverCard openDelay={600} closeDelay={500}>
  <HoverCardTrigger><a href="…">@thedevdojo</a></HoverCardTrigger>
  <HoverCardContent>…rich preview…</HoverCardContent>
</HoverCard>
```

## Marquee

```tsx
<Marquee duration={20} fade>
  <span>Item one</span>
  <span>Item two</span>
</Marquee>
```

Children are duplicated automatically for a seamless loop. Props: `duration?` (seconds per loop, default 20), `fade?` (edge gradients, default true).

## Modal

```tsx
<Modal onOpenChange={…}>
  <ModalTrigger><Button variant="secondary">Open</Button></ModalTrigger>
  <ModalContent>
    <ModalTitle>Modal Title</ModalTitle>
    <p>This is placeholder text.</p>
  </ModalContent>
</Modal>
```

Root props: `open?`, `defaultOpen?`, `onOpenChange?`. `ModalContent` props: `hideCloseButton?`. Renders into `document.body` via a portal; closes on Escape and overlay click.

## Pagination

```tsx
<Pagination
  page={page}
  totalPages={8}
  onPageChange={setPage}
  summary={<>Showing <strong>1</strong> to <strong>10</strong> of <strong>80</strong> results</>}
/>
```

Props: `page`, `totalPages`, `onPageChange?`, `summary?: ReactNode`, `siblings?` (pages shown around the current one before collapsing to `…`, default 1).

## Popover

```tsx
<Popover>
  <PopoverTrigger><Button variant="secondary">Open</Button></PopoverTrigger>
  <PopoverContent arrow offset={8}>…panel content…</PopoverContent>
</Popover>
```

Root props: `open?`, `defaultOpen?`, `onOpenChange?`. The panel automatically flips above the trigger when there isn't room below.

## Progress

```tsx
<Progress value={42} />
```

Props: `value: number` (0–100, clamped).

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

Root props: `value?`, `defaultValue?`, `onValueChange?`, `name?`. Item props: `value`, `title?`, `description?`, `disabled?` (or pass custom `children`).

## RangeSlider

```tsx
<RangeSlider min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} />
```

A styled native `<input type="range">`; all input attributes are forwarded.

## Rating

```tsx
<Rating maxStars={5} defaultValue={3} onValueChange={…} showReset />
```

Props: `maxStars?` (default 5), `value?`/`defaultValue?`/`onValueChange?`, `disabled?`, `showReset?` (default true).

## Select

```tsx
<Select placeholder="Select Item" onValueChange={…}>
  <SelectItem value="milk">Milk</SelectItem>
  <SelectItem value="eggs" disabled>Eggs</SelectItem>
</Select>
```

Root props: `value?`, `defaultValue?`, `onValueChange?`, `placeholder?`. Keyboard support: Arrow Up/Down, Enter, Escape, and type-ahead matching on item labels. `SelectItem` children must be a plain string (it doubles as the label). Default width is 16rem; override with `className`/`style`.

## SlideOver

```tsx
<SlideOver>
  <SlideOverTrigger><Button variant="secondary">Open</Button></SlideOverTrigger>
  <SlideOverContent title="Slide Over Title">…panel body…</SlideOverContent>
</SlideOver>
```

Root props: `open?`, `defaultOpen?`, `onOpenChange?`. Slides in from the right; closes on Escape, click-away, or the Close button.

## Switch

```tsx
<Switch defaultChecked onCheckedChange={…}>Enable Feature</Switch>
```

Props: `checked?`, `defaultChecked?`, `onCheckedChange?`, `disabled?`, `name?` (adds a hidden checkbox for forms). `children` is the clickable label.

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

`TableHead`/`TableCell` props: `align?: 'left' | 'right' | 'center'`; `TableCell` also takes `emphasized?` for the medium-weight style. The table is wrapped in a horizontal scroll container automatically.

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

Root props: `value?`, `defaultValue` (required), `onValueChange?`. The white marker slides between triggers.

## TextInput

```tsx
<TextInput placeholder="Name" />
```

A styled `<input>`; all input attributes are forwarded.

## Textarea

```tsx
<Textarea placeholder="Type your message here." autoResize />
```

Props: `autoResize?` grows the textarea with its content.

## Toast

```tsx
// 1. Wrap your app once:
<ToastProvider position="top-right">
  <App />
</ToastProvider>

// 2. Fire toasts from any descendant:
const { toast } = useToast();
toast({
  title: 'Event scheduled',
  description: 'Friday, June 12 at 4:30pm',
  type: 'success',      // 'default' | 'success' | 'info' | 'warning' | 'danger'
  duration: 4000,        // ms; 0 disables auto-dismiss
});
```

`ToastProvider` props: `position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'` (default `'top-right'`).

## Tooltip

```tsx
<Tooltip text="Tooltip text" position="top" arrow>
  <span>hover me</span>
</Tooltip>
```

Props: `text: ReactNode`, `position?: 'top' | 'bottom' | 'left' | 'right'` (default `'top'`), `arrow?` (default true). Also shows on keyboard focus.

## TypingEffect

```tsx
<TypingEffect
  texts={['Alpine JS is Amazing', 'It is Truly Awesome!']}
  typeSpeed={110}
  pauseEnd={1500}
/>
```

Props: `texts: string[]`, `typeSpeed?`, `cursorSpeed?`, `pauseEnd?`, `pauseStart?` (all ms).
