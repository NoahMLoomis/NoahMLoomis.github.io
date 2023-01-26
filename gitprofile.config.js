// gitprofile.config.js

const config = {
  github: {
    username: 'NoahMLoomis', // Your GitHub org/user name. (Required)
    sortBy: 'updated', // stars | updated
    limit: 10, // How many projects to display.
    exclude: {
      forks: false, // Forked projects will not be displayed if set to true.
      projects: [], // These projects will not be displayed. example: ['my-project1', 'my-project2']
    },
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/noah-loomis-66a717148/',
    twitter: 'https://twitter.com/NoahLoomis',
    instagram: 'https://www.instagram.com/nl_snipes/?hl=en',
    medium: 'https://medium.com/@noahmmloomis',
    website: 'https://noahmloomis.github.io/',
    email: 'noah.loomis@me.com',
  },
  resume: {
    fileUrl:
      'https://docs.google.com/document/d/1r8Tp1B67ltpe9navSu24pEkingzX5PcQ/edit?usp=sharing&ouid=115424591774602816537&rtpof=true&sd=true', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'React.js',
    'Svelte',
    'Next.js',
    'Node.js',
    'Javascript + Typescript',
    'MySQL',
    'PostgreSQL',
    'MongoDB',
    'React-Native',
    'Git',
    'Docker',
    'CSS',
    'Tailwind',
  ],
  experiences: [
    {
      company: 'Spiria',
      position: 'Junior Software Developper',
      from: 'June 2022',
      to: 'Present',
      companyLink: 'https://spiria.com',
    },
    {
      company: 'Spiria',
      position: 'Software Developper intern',
      from: 'May 2021',
      to: 'August 2021',
      companyLink: 'https://spiria.com',
    },
  ],
  education: [
    {
      institution: 'Heritage Collee',
      degree: 'Computer Science Degree',
      from: '2019',
      to: '2022',
    },
  ],

  // To hide the `My Projects` section, keep it empty.
  // externalProjects: [
  //   {
  //     title: 'Project Name',
  //     description:
  //       'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut.',
  //     imageUrl: 'https://via.placeholder.com/250x250',
  //     link: 'https://example.com',
  //   },
  //   {
  //     title: 'Project Name',
  //     description:
  //       'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc ut.',
  //     imageUrl: 'https://via.placeholder.com/250x250',
  //     link: 'https://example.com',
  //   },
  // ],
  // Display blog posts from your medium or dev account. (Optional)
  blog: {
    source: 'dev', // medium | dev
    username: 'NoahMLoomis', // to hide blog section, keep it empty
    limit: 2, // How many posts to display. Max is 10.
  },
  themeConfig: {
    defaultTheme: 'winter',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: true,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Hide the ring in Profile picture
    hideAvatarRing: false,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'procyon',
    ],

    // Custom theme
    customTheme: {
      primary: '#fc055b',
      secondary: '#219aaf',
      accent: '#e8d03a',
      neutral: '#2A2730',
      'base-100': '#E3E3ED',
      '--rounded-box': '3rem',
      '--rounded-btn': '3rem',
    },
  },
};

export default config;
