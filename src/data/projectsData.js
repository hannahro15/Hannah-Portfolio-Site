// Project data for the portfolio
export const solo_projects = [
    {
        id: "job_tools_platform",
        title: "Job Tools Platform",
        image: `${import.meta.env.BASE_URL}images/job-tools-platform.webp`,
        description: "A job search platform designed with neurodivergent job seekers in mind. Includes an application tracker, notes and interview prep pages, and secure sign-in.",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Clerk", "PostgreSQL", "Drizzle ORM", "Vitest"],
        status: "In Progress",
        github: "https://github.com/hannahro15/job-tools-platform",
        demo: "https://job-tools-platform.vercel.app"
    },
    {
        id: "music_theory_app",
        title: "Music Theory App",
        image: `${import.meta.env.BASE_URL}images/music-theory-app.webp`,
        description: "An app for learning music theory through interactive lessons, activities and quizzes. Notation is rendered with VexFlow.",
        technologies: ["React", "React Router", "Vite", "JavaScript", "HTML", "CSS", "Bootstrap", "VexFlow"],
        status: "In Progress",
        github: "https://github.com/hannahro15/music-theory-app",
        demo: "https://hannahro15.github.io/music-theory-app/"
    },
    {
        id: "ready_steady_eat",    
        title: "Ready, Steady, Eat",
        image: `${import.meta.env.BASE_URL}images/ready-steady-eat.webp`,
        description: "A food delivery demo with user accounts, a shopping cart, order management and Stripe checkout. Images are stored and served with AWS. Payments are in test mode only, so please don't enter real card details.",
        technologies: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap", "Python", "Django", "PostgreSQL", "AWS", "Stripe"],
        github: "https://github.com/hannahro15/ready-steady-eat",
        demo: "https://ready-steady-eat-8febfd678f9f.herokuapp.com/"
    },
     {
        id: "theme_parks_ride_reviews_site",
        title: "Theme Parks Ride Reviews Site",
        image: `${import.meta.env.BASE_URL}images/uk-rides-reviews-hub.webp`,
        description: "A review site for UK theme park rides, where visitors can create an account, share their ride experiences and read other people's.",
        technologies: ["HTML", "CSS", "Bootstrap", "Python", "Flask", "MongoDB"],
        github: "https://github.com/hannahro15/Theme-park-ride-reviews-site",
        demo: "https://theme-park-reviews-website-f1f235eaa19d.herokuapp.com/"
    },
     {
        id: "movies_api_project",
        title: "Movies API project",
        image: `${import.meta.env.BASE_URL}images/movies-api-project.webp`,
        description: "A film search app. Search by title to see each film's poster, title and release year, using data from the OMDb API.",
        technologies: ["React", "Vite", "JavaScript", "HTML", "CSS", "Bootstrap", "OMDb API"],
        github: "https://github.com/hannahro15/movies-api-project",
        demo: "https://hannahro15.github.io/movies-api-project/"
    },
    {
        id: "personal_portfolio",
        title: "Personal Portfolio",
        image: `${import.meta.env.BASE_URL}images/portfolio-site.webp`,
        description: "A responsive React portfolio bringing together my individual, open source and hackathon projects.",
        technologies: ["React", "JavaScript", "HTML", "CSS", "Bootstrap"],
        github: "https://github.com/hannahro15/Hannah-Portfolio-Site",
        demo: "https://hannahro15.github.io/Hannah-Portfolio-Site/"
    },
    {
        id: "manchester_tourist_site",
        title: "Manchester Tourist Site",
        image: `${import.meta.env.BASE_URL}images/manchester-tourist.webp`,
        description: "A visitor guide to Manchester's main attractions, with a built-in memory game.",
        technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        github: "https://github.com/hannahro15/Manchester-Tourist-Project",
        demo: "https://hannahro15.github.io/Manchester-Tourist-Project/"
    },
    {
        id: "manchester_cattery",
        title: "Manchester Cattery",
        image: `${import.meta.env.BASE_URL}images/manchester-cattery.webp`,
        description: "A responsive website for a fictional cattery, with service information and a contact form.",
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
        image: `${import.meta.env.BASE_URL}images/musical-match-saga.png`,
        description: "A match-3 puzzle game where players swap musical notes across increasingly difficult levels. Started from a YouTube tutorial, then built with AI assistance (GitHub Copilot) for a lot of the game logic and Jest tests. Supports reduced-motion settings. Made open source in November 2026 (MIT), with merged pull requests from other developers.",
        technologies: ["JavaScript", "HTML", "CSS", "Jest", "ESLint"],
        status: "In Progress",
        github: "https://github.com/hannahro15/Musical-Match-Saga",
        demo: "https://hannahro15.github.io/Musical-Match-Saga/"
    },
    {
        id: "open_source_discovery_platform",
        title: "Open Source Discovery Platform",
        role: "Creator and Maintainer",
        image: `${import.meta.env.BASE_URL}images/open-source-discovery-platform.webp`,
        description: "A site for finding small open source projects that want contributors. Maintainers submit projects, and each one is reviewed before it's listed. Started in December 2026 and open source from day one (MIT).",
        technologies: ["Next.js", "React", "TypeScript", "HTML", "Tailwind CSS", "Vercel"],
        status: "In Progress",
        github: "https://github.com/hannahro15/open-source-discovery-platform",
        demo: "https://open-source-discovery-platform.vercel.app/"
    },
    {
        id: "classical_music_escape_room",
        title:"Classical Music Escape Room",
        role: "Creator and Maintainer",
        image: `${import.meta.env.BASE_URL}images/escape-room.webp`,
        description: "A virtual escape room with puzzles that test your knowledge of composers and musical concepts. Room images were generated with Google Gemini. Made open source in November 2026 (MIT), with good first issues for new contributors.",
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
        image: `${import.meta.env.BASE_URL}images/dating-events.webp`,
        description: "A site for discovering dating events across the UK, built for the Love.exe hackathon.",
        technologies: ["HTML", "CSS", "Tailwind CSS", "Python", "Django"],
        role: "Scrum Master",
        placement: "Winner",
        github: "https://github.com/hannahro15/CI-Feb25-hackathon",
        demo: "https://dating-events-app-512687071453.herokuapp.com/"
    },
     {
        id: "united_events",
        title: "United Events",
        image: `${import.meta.env.BASE_URL}images/united-events.webp`,
        description: "A community site for finding LGBTQ+ events across the UK, built for an LGBTQ+ themed hackathon.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django"],
        role: "Scrum Master",
        placement: "Winner",
        github: "https://github.com/hannahro15/July24Hackathon-United-Events",
        demo: "https://united-events-a9a097150c85.herokuapp.com/"
    },
    {
        id: "purranormal",
        title: "Purranormal",
        image: `${import.meta.env.BASE_URL}images/purranormal.webp`,
        description: "A swipe-to-match app for cats, with user profiles, built for a Halloween hackathon.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django"],
        role: "Scrum Master",
        placement: "2nd Place",
        github: "https://github.com/hannahro15/CI-Halloween-Hackathon-25",
        demo: "https://purranormal-26af1e8cdfe0.herokuapp.com/"
    },
    {
        id: "script_to_sound",
        title: "Script to Sound",
        image: `${import.meta.env.BASE_URL}images/script-to-sound.webp`,
        description: "A text-to-speech app that turns written text into audio, built for an accessibility hackathon.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Python", "Django", "gTTS"],
        role: "Scrum Master",
        placement: "3rd Place",
        github: "https://github.com/hannahro15/Nov24Hackathon",
        demo: "https://script-to-sound-f697c5a0720c.herokuapp.com/"
    },
    {
        id: "harmony_hub",
        title: "Harmony Hub",
        image: `${import.meta.env.BASE_URL}images/harmony-hub.webp`,
        description: "A music learning app with a virtual keyboard for practising notation, built for a classical music hackathon.",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        role: "Participant",
        github: "https://github.com/justynath/harmony-hackers",
        demo: "https://justynath.github.io/harmony-hackers/"
    },
    {
        id: "jedi_academy",
        title: "Jedi Academy",
        image: `${import.meta.env.BASE_URL}images/jedi-academy.webp`,
        description: "A Star Wars-themed site with three games: Wordle, Whack-a-Mole and a memory challenge.",
        technologies: ["HTML", "CSS", "JavaScript"],
        role: "Participant",
        github: "https://github.com/stephendawsondev/jedi-academy",
        demo: "https://stephendawsondev.github.io/jedi-academy/index.html"
    }
];