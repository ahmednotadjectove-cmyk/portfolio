/* Everything you may want to change is in this file.
   While showPlaceholders is true, an empty value ('' or []) shows a "to be added" note.
   Set it to false to hide everything that is still empty. */
window.SITE = {
  showPlaceholders: true,

  name: 'Ahmed Abdul Maqsoud Hassan',
  lines: ['Ahmed', 'Abdul Maqsoud', 'Hassan'],
  role: 'Aspiring AI Engineer',
  focus: 'Machine learning, deep learning and agentic AI',

  about: [
    'I am working towards a career in AI engineering. My background is in Computers and Data Science, and my focus is machine learning, deep learning and agentic AI.',
    'ML Studio and Agentic AI Studio are the two projects I am building now. This site is where I document how they are designed, what I decide along the way, and why.',
  ],

  /* Full addresses, for example 'https://www.linkedin.com/in/your-name'. Email is the address alone. */
  links: { linkedin: '', github: '', email: '' },

  projects: [
    { name: 'ML Studio', status: 'In development', summary: '' },
    { name: 'Agentic AI Studio', status: 'In development', summary: '' },
  ],

  education: { title: 'Computers and Data Science', place: '', years: '' },

  /* One line each: { name: '', issuer: '', date: '', link: '' }. The first three hang in the frames. */
  certificates: [],

  /* Put the PDF in this folder's parent and write its name here, for example 'cv.pdf'. */
  cvPdf: '',

  showBlog: true,
  postNote: 'Sample articles that show the layout. Not published yet.',
  /* Title, field, then the paragraphs drawn on the page. */
  posts: [
    [
      'How a model learns from data',
      'Machine learning',
      [
        'A model starts from examples, not rules. Each example pairs an input with the answer we want.',
        'Training compares the guess with the right answer, then adjusts the model to shrink the error.',
        'The real test is new data. A model that only remembers its examples is overfitting.',
      ],
    ],
    [
      'Reading a loss curve',
      'Deep learning',
      [
        'Loss measures how wrong a network is. It should fall quickly at first, then slowly.',
        'Watch two lines: training and validation. If validation turns up while training keeps falling, the network is memorising.',
        'Stopping near that turn, or adding data, often helps.',
      ],
    ],
    [
      'How an agent decides what to do next',
      'Agentic AI',
      [
        'An agent starts from a goal and breaks it into small steps.',
        'It picks a tool, calls it, and reads what comes back.',
        'Then it checks the result: carry on, try again or stop. A step limit keeps it from looping.',
      ],
    ],
  ],
};
