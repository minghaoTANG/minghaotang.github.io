// Edit this file, save it, and refresh index.html to see local changes.
window.portfolio = {
  name: "Minghao Tang",
  nameZh: "唐明昊",
  email: "mtangaw@connect.ust.hk",
  nyuEmail: "mt5390@nyu.edu",
  division: { label: "the Social Science Division", url: "https://sosc.hkust.edu.hk/" },
  orcid: "0009-0004-2702-9791",
  artwork: "assets/me.jpg",
  cvFile: "assets/cv.pdf?v=baec27a203",

  // Each entry is a paragraph. Use *italics* for journals and the placeholders for links.
  introduction: [
    "Hi, welcome to my homepage! I’m Minghao Tang (唐明昊), a PhD student majoring in sociology at {division}, The Hong Kong University of Science and Technology (HKUST). My research interests lie in social stratification, education, and social attitudes. My research has been published in *Social Forces*, *Sociology of Education*, *Social Science Research*, and other journals. Please feel free to email me at {email} or {nyuEmail}."
  ],
  scholar: "https://scholar.google.com/citations?user=N47TvxYAAAAJ&hl=en&inst=1381320739207392350",
  github: "",

  // Keep each id unique. Set featured to true for the homepage.
  // Use the journal’s article URL to link a title. Volume, number, pages and note are optional.
  research: [
    {
      id: "college-admissions",
      featured: false,
      title: "Reforming China’s College Admissions System: Examination, Evaluation, and Matching Mechanisms",
      authors: ["Xiaogang Wu", "Xin Li", "Minghao Tang"],
      year: 2027,
      venue: "ECNU Review of Education",
      note: "Forthcoming"
    },
    {
      id: "getting-ahead-by-luck",
      featured: true,
      title: "Getting Ahead by Luck: Unpacking Stratification Beliefs About Luck Among College Students in China",
      authors: ["Minghao Tang"],
      year: 2026,
      venue: "Social Forces",
      url: "https://academic.oup.com/sf/advance-article/doi/10.1093/sf/soag169/9190934"
    },
    {
      id: "higher-education-expansion",
      featured: false,
      title: "Higher Education Expansion and Attainment Gaps in Meritocratic Beliefs",
      authors: ["Angran Li", "Minghao Tang"],
      year: 2026,
      venue: "Social Forces",
      url: "https://academic.oup.com/sf/advance-article-abstract/doi/10.1093/sf/soag089/8726030"
    },
    {
      id: "attitudes-toward-love",
      featured: false,
      title: "Family Background, Romantic Experience and College Students’ Realistic Attitudes Toward Love in China",
      authors: ["Minghao Tang", "Xiaogang Wu"],
      year: 2026,
      venue: "Social Science Research",
      volume: "134",
      pages: "103283",
      url: "https://www.sciencedirect.com/science/article/pii/S0049089X25001449"
    },
    {
      id: "meritocratic-myth",
      featured: true,
      title: "Meritocratic Myth in Mind? Socioeconomic Backgrounds and Shifting Beliefs about Meritocracy among College Students in China",
      authors: ["Minghao Tang", "Angran Li", "Xiaogang Wu"],
      year: 2026,
      venue: "Sociology of Education",
      volume: "99",
      number: "1",
      pages: "40–58",
      url: "https://journals.sagepub.com/doi/abs/10.1177/00380407251360432"
    },
    {
      id: "identification-with-meritocracy",
      featured: false,
      lang: "zh-CN",
      title: "大学生的绩效原则认同感及其影响因素",
      authors: ["唐明昊", "李忠路"],
      year: 2022,
      venue: "青年研究",
      number: "5",
      pages: "56–69, 95–96"
    }
  ],

  // Link to the original articles, newest first. Use YYYY if only the year is known.
  media: [
    {
      date: "2026-12-16",
      title: "Minghao Tang Received Honourable Mention for the 2026 HKSA Best Paper Award",
      source: "HKUST Division of Social Science",
      image: "assets/hksa-award.webp",
      imageAlt: "Minghao Tang receiving his HKSA award certificate",
      url: "https://sosc.hkust.edu.hk/news/sosc-phd-student-minghao-tang-receives-honourable-mention-2026-hksa-best-paper-award"
    },
    {
      date: "2026-04-15",
      title: "Why Hard Work No Longer Feels Like the Whole Story",
      source: "NYU Shanghai",
      image: "assets/nyu-hard-work.webp",
      imageAlt: "Runners on a red track seen from above",
      url: "https://research.shanghai.nyu.edu/centers-and-institutes/no-institute/news/why-hard-work-no-longer-feels-whole-story"
    },
    {
      date: "2024",
      title: "Minghao Tang Won the N.E.T. Research Excellence Award",
      source: "NYU Shanghai–ECNU Joint Graduate Training Program",
      image: "assets/net-award-cover.jpg",
      imageAlt: "Minghao Tang’s portrait on the N.E.T. Program award banner",
      fallbackImage: "assets/net-award-talk.jpg",
      fallbackAlt: "Minghao Tang giving a research presentation",
      banner: true,
      url: "https://netprogram.shanghai.nyu.edu/en/news-focus/minghao-tang-won-years-net-research-excellence-award"
    },
    {
      date: "2023-04-21",
      title: "Is China Still a Meritocracy?",
      source: "Sixth Tone",
      image: "assets/sixth-tone-meritocracy.jpg",
      imageAlt: "A student taking notes beside a stack of exam preparation books",
      url: "https://www.sixthtone.com/news/1012764"
    }
  ]
};
