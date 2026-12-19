// Project data for the portfolio
export const solo_projects = [
    {
        id: "job_tools_platform",
        title: "Job Tools Platform",
        image: `${process.env.PUBLIC_URL}/images/job-tools-platform.webp`,
        description: "Full-stack job search platform built with neurodivergent job seekers in mind. Includes an application tracker, a notes page and an interview prep page, with secure sign-in through Clerk and data stored in a PostgreSQL database.",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Clerk", "PostgreSQL", "Drizzle ORM", "Vitest"],
        status: "In Progress",
        github: "https://github.com/hannahro15/job-tools-platform",
        demo: "https://job-tools-platform.vercel.app"
    },
    {
        id: "music_theory_app",
        title: "Music Theory App",
        image: `${process.env.PUBLIC_URL}/images/music-theory-app.webp`,
        description: "Comprehensive music theory learning application with interactive lessons, activities and quizzes. Built with React for a dynamic user experience, featuring responsive design and multimedia content to enhance musical education. Used VexFlow to render musical notation, with AI assistance for some of the VexFlow notation and a few other parts.",
        technologies: ["React", "React Router", "Vite", "JavaScript", "HTML", "CSS", "Bootstrap", "VexFlow"],
        status: "In Progress",
        github: "https://github.com/hannahro15/music-theory-app",
        demo: "https://hannahro15.github.io/music-theory-app/"
    },
    {
        id: "ready_steady_eat",    
        title: "Ready, Steady, Eat",
        image: `${process.env.PUBLIC_URL}/images/ready-steady-eat.webp`,
        description: "A full-stack e-commerce food delivery demo with secure user authentication, integrated Stripe payment processing (test mode only — please don't enter real card details), and comprehensive order management. Built with Django backend and responsive frontend design featuring dynamic cart functionality and secure checkout flow.",
        technologies: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap", "Python", "Django", "PostgreSQL", "AWS", "Stripe"],
        github: "https://github.com/hannahro15/ready-steady-eat",
        demo: "https://ready-steady-eat-8febfd678f9f.herokuapp.com/"
    },
     {
        id: "theme_parks_ride_reviews_site",
        title: "Theme Parks Ride Reviews Site",
        image: `${process.env.PUBLIC_URL}/images/uk-rides-reviews-hub.webp`,
        description: "Theme park review platform for UK theme park rides. Features user authentication, MongoDB database integration, and dynamic content management. Built with Flask backend enabling visitors to share and discover ride experiences.",
        technologies: ["HTML", "CSS", "Bootstrap", "Python", "Flask", "MongoDB"],
        github: "https://github.com/hannahro15/Theme-park-ride-reviews-site",
        demo: "https://theme-park-reviews-website-f1f235eaa19d.herokuapp.com/"
    },
     {
        id: "movies_api_project",
        title: "Movies API project",
        image: `${process.env.PUBLIC_URL}/images/movies-api-project.webp`,
        description: "Movie search application built with React. Users search for films by title, and results from the OMDb API are shown as cards with each film's poster, title and release year, in a responsive layout that works across all devices.",
        technologies: ["React", "Vite", "JavaScript", "HTML", "CSS", "Bootstrap", "OMDb API"],
        github: "https://github.com/hannahro15/movies-api-project",
        demo: "https://hannahro15.github.io/movies-api-project/"
    },
    {
        id: "personal_portfolio",
        title: "Personal Portfolio",
        image: `${process.env.PUBLIC_URL}/images/portfolio-site.webp`,
        description: "Modern, responsive portfolio website showcasing full-stack development skills. Built with React and featuring project galleries, semantic HTML structure, and optimized performance for professional presentation.",
        technologies: ["React", "JavaScript", "HTML", "CSS", "Bootstrap"],
        github: "https://github.com/hannahro15/Hannah-Portfolio-Site",
        demo: "https://hannahro15.github.io/Hannah-Portfolio-Site/"
    },
    {
        id: "manchester_tourist_site",
        title: "Manchester Tourist Site",
        image: `${process.env.PUBLIC_URL}/images/manchester-tourist.webp`,
        description: "Interactive tourism website featuring local attractions and an engaging memory game. Combines informational content with gamification to enhance user engagement and showcase Manchester's key destinations with responsive design.",
        technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        github: "https://github.com/hannahro15/Manchester-Tourist-Project",
        demo: "https://hannahro15.github.io/Manchester-Tourist-Project/"
    },
    {
        id: "manchester_cattery",
        title: "Manchester Cattery",
        image: `${process.env.PUBLIC_URL}/images/manchester-cattery.webp`,
        description: "A mock cattery business website showcasing modern web design principles with responsive layouts, contact form integration, and service showcase functionality. Demonstrates clean UI/UX design and cross-device compatibility using Bootstrap framework.",
        technologies: ["HTML", "CSS", "Bootstrap"],
        github: "https://github.com/hannahro15/Cattery-project",
        demo: "https://hannahro15.github.io/Cattery-project/"
    }
];

export const open_source_projects = [
    {
        id: "musical_match_saga",
        title: "Musical Match Saga",
        role: "Creator and Maintainer",
        image: `${process.env.PUBLIC_URL}/images/musical-match-saga.png`,
        description: "A fun and addictive music-themed match-3 puzzle game built with JavaScript, HTML, and CSS with AI assistance. Players swap adjacent musical notes to create matches of three or more, progressing through levels with increasing difficulty. Features vibrant graphics, engaging sound effects, and responsive design for an enjoyable gaming experience across devices. The game logic is covered by a Jest test suite that I run before each deploy, and the game respects the reduced-motion setting. Started in December 2025 and made open source in November 2026 under the MIT licence, and has since merged pull requests from other developers.",
        technologies: ["JavaScript", "HTML", "CSS", "Jest", "ESLint"],
        status: "In Progress",
        github: "https://github.com/hannahro15/Musical-Match-Saga",
        demo: "https://hannahro15.github.io/Musical-Match-Saga/"
    },
    {
        id: "open_source_discovery_platform",
        title: "Open Source Discovery Platform",
        role: "Creator and Maintainer",
        image: `${process.env.PUBLIC_URL}/images/open-source-discovery-platform.webp`,
        description: "A site for finding small open source projects that want contributors. Maintainers submit their projects, and each one is reviewed before it's listed. Started in December 2026 as open source from day one under the MIT licence.",
        technologies: ["Next.js", "React", "TypeScript", "HTML", "Tailwind CSS", "Vercel"],
        status: "In Progress",
        github: "https://github.com/hannahro15/open-source-discovery-platform",
        demo: "https://open-source-discovery-platform.vercel.app/"
    },
    {
        id: "classical_music_escape_room",
        title:"Classical Music Escape Room",
        role: "Creator and Maintainer",
        image: `${process.env.PUBLIC_URL}/images/escape-room.webp`,
        description: "An engaging virtual escape room experience centered around classical music themes. Built with React and features interactive puzzles and challenges that test users' knowledge of classical composers and musical concepts in a fun, immersive environment. All room images were generated with Google Gemini. Started in November 2025 and made open source in November 2026 under the MIT licence, with good first issues for new contributors.",
        technologies: ["HTML", "CSS", "JavaScript", "React", "React Router", "Vite"],
        status: "In Progress",
        github: "https://github.com/hannahro15/classical-music-themed-escape-room",
        demo: "https://hannahro15.github.io/classical-music-themed-escape-room/"
    }
];

export const hack_projects = [
     {
        id: "dating_events",
        title: "Dating Events",
        image: `${process.env.PUBLIC_URL}/images/dating-events.webp`,
        description: "Event discovery platform developed during the Love.exe hackathon, connecting users with dating events across the UK. Features Django backend integration and Tailwind CSS styling, demonstrating collaborative development and modern design frameworks.",
        technologies: ["HTML", "CSS", "Tailwind CSS", "Python", "Django"],
        role: "Scrum Master",
        placement: "Winner",
        github: "https://github.com/hannahro15/CI-Feb25-hackathon",
        demo: "https://dating-events-app-512687071453.herokuapp.com/"
    },
     {
        id: "united_events",
        title: "United Events",
        image: `${process.env.PUBLIC_URL}/images/united-events.webp`,
        description: "Community platform for LGBTQ+ events across the UK, developed during a LGBT themed hackathon. Features event discovery, user engagement functionality, and Django backend integration, demonstrating commitment to inclusive digital spaces and teamwork.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django"],
        role: "Scrum Master",
        placement: "Winner",
        github: "https://github.com/hannahro15/July24Hackathon-United-Events",
        demo: "https://united-events-a9a097150c85.herokuapp.com/"
    },
    {
        id: "purranormal",
        title: "Purranormal",
        image: `${process.env.PUBLIC_URL}/images/purranormal.webp`,
        description: "Interactive cat matching application developed during a Halloween-themed hackathon. Features swipe functionality, user profiles, and Django backend integration. Demonstrates rapid development skills and creative problem-solving under time constraints.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django"],
        role: "Scrum Master",
        placement: "2nd Place",
        github: "https://github.com/hannahro15/CI-Halloween-Hackathon-25",
        demo: "https://purranormal-26af1e8cdfe0.herokuapp.com/"
    },
    {
        id: "script_to_sound",
        title: "Script to Sound",
        image: `${process.env.PUBLIC_URL}/images/script-to-sound.webp`,
        description: "Accessibility-focused text-to-speech application created for an accessibility hackathon. Demonstrates commitment to inclusive design and web accessibility standards while providing practical functionality for users with diverse needs.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django", "gTTS"],
        role: "Scrum Master",
        placement: "3rd Place",
        github: "https://github.com/hannahro15/Nov24Hackathon",
        demo: "https://script-to-sound-f697c5a0720c.herokuapp.com/"
    },
    {
        id: "harmony_hub",
        title: "Harmony Hub",
        image: `${process.env.PUBLIC_URL}/images/harmony-hub.webp`,
        description: "Interactive music education application combining technical development with musical expertise. Developed during a classical music hackathon, featuring virtual keyboard functionality for learning music notation and bridging my musical background with web development skills.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        role: "Participant",
        github: "https://github.com/justynath/harmony-hackers",
        demo: "https://justynath.github.io/harmony-hackers/"
    },
    {
        id: "jedi_academy",
        title: "Jedi Academy",
        image: `${process.env.PUBLIC_URL}/images/jedi-academy.webp`,
        description: "Star Wars-themed gaming platform featuring three interactive games: Wordle, Whack-a-Mole, and memory challenges. Collaborative hackathon project showcasing JavaScript game development, responsive design, and team coordination under tight deadlines.",
        technologies: ["HTML", "CSS", "JavaScript"],
        role: "Participant",
        github: "https://github.com/stephendawsondev/jedi-academy",
        demo: "https://stephendawsondev.github.io/jedi-academy/index.html"
    }
];