
export const state = {
  theme: 'dark', // 'dark', 'light'
  currentPage: 'landing', // 'landing', 'login', 'signup', 'app', 'trending'
  isAuthenticated: false,
  user: {
    id: 'u1',
    name: 'Guest User',
    role: 'user', // 'user', 'creator', 'admin'
  },
  activeFilter: 'all',
  searchQuery: '',
  verses: [
    {
      id: 'v1',
      title: 'Should 4-day work weeks be mandatory?',
      type: 'petition',
      creatorName: 'Work-Life Balance Initiative',
      description: 'Many countries are experimenting with shorter work weeks. Should we make the 4-day (32-hour) work week the new global standard for all office-based roles?',
      options: [
        { id: 'o1', text: 'Yes, it improves productivity', votes: 12450 },
        { id: 'o2', text: 'No, it would hurt the economy', votes: 4200 },
      ],
      likes: 850,
      createdAt: Date.now() - 3600000 * 2,
      comments: [{ id: 'c1', userName: 'Sarah J.', text: 'I transitioned to 4 days and I have never been more focused.', likes: 42 }],
      isTakenDown: false,
      isFeatured: true
    },
    {
       id: 'v_poll_1',
       title: 'Digital currency vs Physical cash?',
       type: 'poll',
       creatorName: 'FinTech Daily',
       description: 'As society moves further toward digital payments, do you think we should completely phase out physical coins and notes within the next decade?',
       options: [
         { id: 'p1', text: 'Go 100% Digital', votes: 8500 },
         { id: 'p2', text: 'Keep Physical Cash', votes: 9200 }
       ],
       likes: 450,
       createdAt: Date.now() - 3600000 * 1,
       comments: [],
       isTakenDown: false
    },
    {
      id: 'v2',
      title: 'Should AI be allowed in Art?',
      type: 'debate',
      creatorName: 'Creator Guild',
      description: 'As generative AI becomes more expressive, we need to decide if AI-generated works should be treated as real art.',
      options: [
        { id: 'o3', text: 'Human art only', votes: 890 },
        { id: 'o4', text: 'AI is a new tool', votes: 1120 },
      ],
      likes: 310,
      createdAt: Date.now() - 3600000 * 5,
      comments: [],
      isTakenDown: false
    },
    {
      id: 'v3',
      title: 'Urban Farming vs Traditional',
      type: 'comparison',
      creatorName: 'Sustainability Now',
      description: 'Is vertical farming in cities a viable replacement for traditional soil-based farming?',
      options: [
        { id: 'o5', text: 'Urban Vertical', votes: 2100 },
        { id: 'o6', text: 'Traditional Soil', votes: 1850 },
      ],
      likes: 520,
      createdAt: Date.now() - 3600000 * 12,
      comments: [],
      isTakenDown: false
    },
    {
      id: 'v4',
      title: 'Mandatory Coding in Schools',
      type: 'petition',
      creatorName: 'Tech Future',
      description: 'Should computer science be as mandatory as math or history in early education?',
      options: [
        { id: 'o7', text: 'Yes, it is essential', votes: 5400 },
        { id: 'o8', text: 'No, let them choose', votes: 1200 },
      ],
      likes: 420,
      createdAt: Date.now() - 3600000 * 24,
      comments: [],
      isTakenDown: false
    },
    {
      id: 'v5',
      title: 'Universal Basic Income',
      type: 'debate',
      creatorName: 'Economy Watch',
      description: 'The debate over UBI is heating up as automation increases. Is it the solution or a trap?',
      options: [
        { id: 'o9', text: 'Provide a safety net', votes: 3100 },
        { id: 'o10', text: 'Risk of inflation', votes: 2800 },
      ],
      likes: 670,
      createdAt: Date.now() - 3600000 * 48,
      comments: [],
      isTakenDown: false
    },
    {
      id: 'v6',
      title: 'Nuclear vs Solar Energy',
      type: 'comparison',
      creatorName: 'Energy Labs',
      description: 'Which power source should lead the transition to carbon-neutral energy grids?',
      options: [
        { id: 'o11', text: 'Nuclear Base Load', votes: 4500 },
        { id: 'o12', text: 'Solar & Storage', votes: 4200 },
      ],
      likes: 890,
      createdAt: Date.now() - 3600000 * 72,
      comments: [],
      isTakenDown: false
    }
  ],
  selectedVerseId: null,
  isCreating: false,
  isViewingProfile: false
};
