/**
 * Sample content from the Pines UI elements, kept verbatim so the demo page
 * matches the official Pines previews.
 */

// accordion.html
export const accordionItems = [
  {
    title: 'What is Pines?',
    content: 'Pines is a UI library built for AlpineJS and TailwindCSS.',
  },
  {
    title: 'How do I install Pines?',
    content:
      'Add AlpineJS and TailwindCSS to your page and then copy and paste any of these elements into your project.',
  },
  {
    title: 'Can I use Pines with other libraries or frameworks?',
    content:
      'Absolutely! Pines works with any other library or framework. Pines works especially well with the TALL stack.',
  },
];

// alert.html
export const alertData = {
  title: 'Alert Message Headline',
  description:
    'This is the subtext for your alert message, providing important information or instructions.',
};

// badge.html / button.html / checkbox.html / switch.html
export const badgeText = 'Badge';
export const buttonText = 'Button';
export const checkboxLabel = 'Checkbox';
export const switchLabel = 'Enable Feature';

// banner.html
export const bannerData = {
  lead: 'New Feature',
  message: 'Click here to learn about our latest feature',
};

// breadcrumbs.html
export const breadcrumbItems = ['Checkout', 'Payment'];
export const breadcrumbActive = 'Delivery Address';

// card.html
export const cardData = {
  image:
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2370&q=80',
  title: 'Product Name',
  description:
    'This card element can be used to display a product, post, or any other type of data.',
  button: 'View Product',
};

// select.html / combobox.html
export const selectItems = [
  { title: 'Milk', value: 'milk', disabled: false },
  { title: 'Eggs', value: 'eggs', disabled: false },
  { title: 'Cheese', value: 'cheese', disabled: false },
  { title: 'Bread', value: 'bread', disabled: false },
  { title: 'Apples', value: 'apples', disabled: false },
  { title: 'Bananas', value: 'bananas', disabled: false },
  { title: 'Yogurt', value: 'yogurt', disabled: false },
  { title: 'Sugar', value: 'sugar', disabled: false },
  { title: 'Salt', value: 'salt', disabled: false },
  { title: 'Coffee', value: 'coffee', disabled: false },
  { title: 'Tea', value: 'tea', disabled: false },
];
export const selectPlaceholder = 'Select Item';

// combobox (the searchable variant on the official demo page)
export const comboboxItems = [
  { title: 'Next.js', value: 'nextjs' },
  { title: 'SvelteKit', value: 'sveltekit' },
  { title: 'Nuxt.js', value: 'nuxtjs' },
  { title: 'Remix', value: 'remix' },
  { title: 'Astro', value: 'astro' },
];
export const comboboxPlaceholder = 'Select framework...';
export const comboboxSearchPlaceholder = 'Search framework...';

// hover-card.html
export const hoverCardData = {
  handle: '@thedevdojo',
  avatar: 'https://cdn.devdojo.com/users/June2022/devdojo.jpg',
  description: 'The creative platform for developers. Community, tools, products, and more',
  joined: 'Joined June 2020',
};

// image-gallery.html
export const galleryImages = Array.from({ length: 10 }, (_, i) => ({
  src: `https://cdn.devdojo.com/images/june2023/mountains-${String(i + 1).padStart(2, '0')}.jpeg`,
  alt: i === 0 ? 'Photo of Mountains' : `Photo of Mountains ${String(i + 1).padStart(2, '0')}`,
}));

// marquee.html shows third-party brand logos; we use their names as text
// stand-ins to avoid embedding trademarked artwork.
export const marqueeItems = ['Laravel', 'Tailwind CSS', 'Alpine JS', 'Livewire', 'DevDojo'];

// modal.html / slide-over.html / full-screen-modal.html
export const modalData = {
  title: 'Modal Title',
  body: 'This is placeholder text. Replace it with your own content.',
};
export const slideOverTitle = 'Slide Over Title';
export const fullScreenModalData = {
  heading: 'Create an account',
  subheading: 'Enter your email below to create your account',
  emailPlaceholder: 'name@example.com',
  primaryButton: 'Sign up with Email',
  divider: 'Or continue with',
  githubButton: 'Github',
  loginPrompt: 'Already have an account?',
  loginLink: 'Login here',
  terms: 'By continuing, you agree to our Terms and Policy.',
};

// pagination.html ("Showing 1 to 10 of 89 results")
export const paginationData = { perPage: 10, totalResults: 89 };

// popover.html
export const popoverData = {
  heading: 'Dimensions',
  description: 'Set the dimensions for the layer.',
  fields: [
    { label: 'Width', value: '100%' },
    { label: 'Max. width', value: '300px' },
    { label: 'Height', value: '25px' },
    { label: 'Max. height', value: 'none' },
  ],
};

// quotes.html
export const quoteData = {
  text: 'These are some of the sleekest looking designs built for Alpine and Tailwind. I will definitely be using these in my next project.',
  author: 'John Doe',
  title: 'Web Designer',
  avatar: 'https://cdn.devdojo.com/images/june2023/johndoe.png',
};

// radio-group.html
export const radioGroupOptions = [
  {
    title: 'Tailwind CSS',
    description: 'A utility-first CSS framework for rapid UI development.',
    value: 'tailwind',
  },
  {
    title: 'Alpine JS',
    description: 'A rugged and lightweight JavaScript framework.',
    value: 'alpine',
  },
  {
    title: 'Laravel',
    description: 'The PHP Framework for Web Artisans.',
    value: 'laravel',
  },
];

// table.html
export const tableHeaders = ['Name', 'Age', 'Address', 'Action'];
export const tablePeople = [
  { name: 'Richard Hendricks', age: 30, address: 'Pied Piper HQ, Palo Alto' },
  { name: 'Erlich Bachman', age: 40, address: '5230 Penfield Ave, Woodland Hills' },
  { name: 'Monica Hall', age: 35, address: '2030 Stewart Drive, Sunnyvale' },
  { name: 'Dinesh Chugtai', age: 28, address: 'Pied Piper HQ, Palo Alto' },
  { name: 'Gilfoyle', age: 32, address: 'Pied Piper HQ, Palo Alto' },
];
export const tableAction = 'Edit';

// tabs.html
export const tabsData = {
  account: {
    title: 'Account',
    description: "Make changes to your account here. Click save when you're done.",
    nameLabel: 'Name',
    nameValue: 'Adam Wathan',
    usernameLabel: 'Username',
    usernameValue: '@adamwathan',
    button: 'Save changes',
  },
  password: {
    title: 'Password',
    description: "Change your password here. After saving, you'll be logged out.",
    currentLabel: 'Current Password',
    newLabel: 'New Password',
    button: 'Save password',
  },
};

// text-input.html / textarea.html / date-picker.html
export const textInputPlaceholder = 'Name';
export const textareaPlaceholder = 'Type your message here.';
export const datePickerLabel = 'Select Date';
export const datePickerPlaceholder = 'Select date';

// toast.html
export const toastData = {
  titles: {
    default: 'Default Toast Notification',
    success: 'Success Notification',
    info: 'Info Notification',
    warning: 'Warning Notification',
    danger: 'Danger Notification',
  } as Record<string, string>,
  description: 'This is an example toast notification',
};

// tooltip.html
export const tooltipData = { text: 'Tooltip text', trigger: 'hover me' };

// typing-effect.html
export const typingTexts = ['Alpine JS is Amazing', 'It is Truly Awesome!', 'You Have to Try It!'];

// video.html
export const videoSources = {
  mp4: 'https://cdn.devdojo.com/pines/videos/coast.mp4',
  webm: 'https://cdn.devdojo.com/pines/videos/coast.webm',
  ogg: 'https://cdn.devdojo.com/pines/videos/coast.ogg',
};

// retro-grid.html
export const retroGridTitle = 'Retro-Grid';
