/** @type {Profile} */
DB.profile = {
    name: "Beomjun Chung",
    image: "assets/common/profile.jpg",
    cv: "assets/common/resume.pdf",

    introduction: {
        /* Home page introduction (short) */
        short: "I am a Mechanical Engineering student at DGIST interested in understanding, modeling, and controlling dynamic systems. My interests span control theory, robotics, and aerospace systems, with a focus on connecting theoretical foundations to practical engineering applications.",
        
        /* About page introduction (long) */
        long: "",
    },

    contact: {
        email: "wjdqjawns22@gmail.com",
        website: "https://wjdqjawns.github.io",
        github: "https://github.com/wjdqjawns",
        scholar: "https://scholar.google.com/citations?user=d7E8FHcAAAAJ&hl=en",
        linkedin: "https://www.linkedin.com/in/beomjun-chung",
        // oricd: "",
    },

    research: {

        /* Research statement */
        statement: "My research focuses on the modeling, analysis, and control of dynamic systems, with applications in robotics and aerospace engineering. I am particularly interested in developing control algorithms that bridge the gap between theoretical foundations and practical implementations.",
    },

    patches: [
        { name: "GBSAT", file: "gbsat_circle.png" },
        { name: "Nuri-ho 5th Launch", file: "nuri5_circle.png" },
        { name: "SLEDGE", file: "sledge_circle.png" },
    ],

    /* About page (pages/about.html) and the Journey on Home
       journey: Home shows `milestones` (big events, written by hand). About shows `question` as the
                row title and fills the details (projects / publications / experience / selected courses)
                automatically from the data by year.
       explore: graph on About. Nodes without `parent` are research areas (also shown as blocks on Home).
                `keywords` link a node to projects / publications (word-prefix match on title + keywords).
                `links` = extra connections [idA, idB]. */
    about: {
        journey: [
            { year: 2026, milestones: ["GBSAT & SLEDGE launched on Nuri-5", "MedGuard (IT paper contest)", "OnBSpace Intern (SLEDGE Thermal Analysis)"], question: "How to solve the thermal management problem in CubeSats?" },
            { year: 2025, milestones: ["UGRP: two-wheel legged robot (project manager)", "KROC poster: ROS-compatible ERT board"], question: "How to solve the thermal management problem in CubeSats?" },
            { year: 2024, milestones: ["VFSPACE(Startup): Wire DED Metal 3D Printing Gantry Robot Development", "CubeSat preliminary thermal analysis", "KSAS conference: CubeSat on-board computer"], question: "How to solve the thermal management problem in CubeSats?" },
            { year: 2023, milestones: ["DHYP: pedestrian-block structural analysis (project manager)"], question: "How to solve the thermal management problem in CubeSats?" },
            { year: 2022, milestones: ["Entered DGIST, Mechanical Engineering", "Joined the GBSAT CubeSat team"], question: "How to solve the thermal management problem in CubeSats?" },
        ],

        explore: {
            center: { name: "Dynamic Systems", tagline: "Understanding and shaping the behavior of physical systems" },
            nodes: [
                { id: "control", name: "Control & Estimation" },
                { id: "optimal-control", name: "Optimal Control", parent: "control", keywords: ["optimal control", "lqr", "mpc"] },
                { id: "state-estimation", name: "State Estimation", parent: "control", keywords: ["estimation", "kalman", "ahrs", "imu"] },

                { id: "robotics", name: "Robotics" },
                { id: "legged-robots", name: "Legged Robots", parent: "robotics", keywords: ["legged"] },
                { id: "tactile-sensing", name: "Tactile Sensing", parent: "robotics", keywords: ["tomography", "ert", "phri", "ros"] },
                

                { id: "aerospace", name: "Aerospace" },
                { id: "cubesat-thermal", name: "CubeSat Thermal Control", parent: "aerospace", keywords: ["thermal", "cubesat"] },
                { id: "onboard-computing", name: "On-board Computing", parent: "aerospace", keywords: ["on-board", "obc", "egse"] },

                { id: "modeling", name: "Modeling & Simulation" },
                { id: "physics-modeling", name: "Physics-based Modeling", parent: "modeling", keywords: ["simulation", "modeling", "cae", "fem"] },
                { id: "pedestrian-block", name: "Tactile Sensing", parent: "modeling", keywords: ["cae", "pedestrian", "nonlinear structural analysis"] },
            ],
            links: [
                ["optimal-control", "legged-robots"],
                ["state-estimation", "tactile-sensing"],
                ["state-estimation", "onboard-computing"],
                ["physics-modeling", "cubesat-thermal"],
            ],
        },
    },

    education: [
        { // high school
            institution: "Gyeonggibuk Science High School (GBSHS)",
            degree: "High School",
            period: {start: 2019, end: 2022},
        },
        { // university
            institution: "Daegu Gyeongbuk Institute of Science and Technology (DGIST)",
            degree: "B.S. in Mechanical Engineering",
            period: {start: 2022, end: 2027},
        },
        // { // graduate school
        //     institution: "Daegu Gyeongbuk Institute of Science and Technology (DGIST)",
        //     degree: "B.S. in Mechanical Engineering",
        //     period: {start: 2022, end: 2027},
        // },
    ],

    experience: [
        { // GBSAT
            type: "team",
            title: "Cubesat Thermal Control System Engineer",
            org: "KAIST GBSAT TEAM",
            period: {start: 202209, end: 202610},
            description: "Conducted research on robotic systems, focusing on control algorithms and mechatronic design.",
            location: "Daejeon, South Korea",
            link: "",
            related: {
                projects: ["2026-thermoviz", "2026-spacedyn", "2025-egse"],
                publications: ["2025-dc-kroc-ert"],
            },
        },
        { // OnBSpace
            type: "internship",
            title: "Undergraduate Researcher",
            org: "OnB Space",
            period: {start: 202209, end: 202312},
            description: "Conducted research on intelligent robotics, focusing on machine learning and autonomous systems.",
            location: "Daejeon, South Korea",
            link: "",
            related: {
                projects: ["2026-sledge", "2026-thermoviz", "2026-spacedyn"],
            },
        },
        { // IR LAB
            type: "undergraduate_researcher",
            title: "Undergraduate Researcher",
            org: "DGIST Interactive Robotics Lab",
            period: {start: 202209, end: 202212},
            description: "Conducted research on robotic systems, focusing on control algorithms and mechatronic design.",
            location: "Daegu, South Korea",
            link: "",
            related: {
                projects: ["2026-thermoviz", "2026-ert"],
                publications: ["2025-dc-kroc-ert"],
            },
        },
        { // VFSPACE
            type: "startup",
            title: "Metal Wire DED 3D Printing Researcher",
            org: "VFSPACE",
            period: {start: 202209, end: 202212},
            description: "Conducted research on robotic systems, focusing on control algorithms and mechatronic design.",
            location: "Goyang, South Korea",
            link: "",
            related: {
                projects: ["2024-gantry"],
            },
        },
        { // BRM LAB
            type: "undergraduate_researcher",
            title: "Undergraduate Researcher",
            org: "DGIST Bio Robotics and Mechatronics (BRM) Lab",
            period: {start: 202209, end: 202212},
            description: "Conducted research on robotic systems, focusing on control algorithms and mechatronic design.",
            location: "Daegu, South Korea",
            link: "",
            related: {
                projects: ["2022-softrobot"],
            },
        },
    ],
    
    skills: [
        { name: "Programming", skills: ["Python", "C/C++", "MATLAB", "C#"], },
        { name: "Modeling & Simulation", skills: ["MATLAB/Simulink", "MuJoCo", "CoppeliaSim", "ROS"], },
        { name: "CAD & CAE", skills: ["Siemens NX", "Inventor", "SolidWorks", "ANSYS"], },
        { name: "Electronics Design", skills: ["KiCad", "Altium Designer"], },
        { name: "Development Tools", skills: ["LaTeX", "Git/GitHub"], },
    ],

    awards: [
        {
            title: "Award Name",
            issuer: "Award Issuer",
            category: "academic",
            date: 20261101,
            image: "",
            related: {
                projects: [""],
                publications: [""],
            },
        },
        {
            title: "Award Name",
            issuer: "Award Issuer",
            category: "academic",
            date: 20261101,
            image: "",
            related: {
                projects: [""],
                publications: [""],
            },
        },
        {
            title: "Award Name",
            issuer: "Award Issuer",
            category: "academic",
            date: 20261101,
            image: "",
            related: {
                projects: [""],
                publications: [""],
            },
        },
    ],

    certifications: [
        /* english */
        {
            type: "language",
            title: "TEPS",
            issuer: "서울대학교발전재단",
            date: 20270109,
            image: "",

            score: 300,
        },
        {
            type: "language",
            title: "TOEIC",
            issuer: "YBM",
            date: 20260830,
            image: "",

            score: 775,
        },

        /* online course */
        {
            type: "course",
            title: "Modern Robotics",
            issuer: "Coursera",
            date: 20261122,
            image: "",

            credential_url: "https://www.coursera.org/account/accomplishments/certificate/1234567890",
        },
    ],

    courses: [
        /* Undergraduate courses */
        {// 2022
            year: 2022,
            courses: [
                {
                    title: "Design Thinking",
                    code: "TP101",
                    category: "bs",
                    year: 2022,
                    term: 1,
                    credits: 3,
                    gpa: 3.3,
                },
                {
                    title: "General Physics Lab I",
                    code: "BS104a",
                    category: "bs",
                    year: 2022,
                    term: 1,
                    credits: 1,
                    gpa: 4.0,
                },
                {
                    title: "Introduction to Biology",
                    code: "BS114",
                    category: "bs",
                    year: 2022,
                    term: 1,
                    credits: 3,
                    gpa: 2.7,
                },
                {
                    title: "General Physics I (Advanced Level)",
                    code: "BS108a",
                    category: "bs",
                    year: 2022,
                    term: 1,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "General Chemistry I",
                    code: "BS118",
                    category: "bs",
                    year: 2022,
                    term: 1,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "Academic English: Speaking and Correspondence",
                    code: "GC101",
                    category: "bs",
                    year: 2022,
                    term: 1,
                    credits: 2,
                    gpa: 3.7,
                },
                {
                    title: "Engineering Mathematics I",
                    code: "BS102a",
                    category: "bs",
                    year: 2022,
                    term: 1,
                    credits: 3,
                    gpa: 3.3,
                },
                {
                    title: "General Biology Lab",
                    code: "BS115",
                    category: "bs",
                    year: 2022,
                    term: 3,
                    credits: 1,
                    gpa: 4.0,
                },
                {
                    title: "Science and Technology in Modern Society",
                    code: "HSS102",
                    category: "bs",
                    year: 2022,
                    term: 3,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "General Chemistry II",
                    code: "BS119",
                    category: "bs",
                    year: 2022,
                    term: 3,
                    credits: 3,
                    gpa: null,
                },
                {
                    title: "Multivariable Calculus",
                    code: "BS101",
                    category: "bs",
                    year: 2022,
                    term: 3,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "Dynamics",
                    code: "MECH203",
                    category: "me",
                    year: 2022,
                    term: 3,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "Introduction to Programming",
                    code: "BE101a",
                    category: "bs",
                    year: 2022,
                    term: 3,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "General Physics II",
                    code: "BS105a",
                    category: "bs",
                    year: 2022,
                    term: 3,
                    credits: 3,
                    gpa: null,
                },
                {
                    title: "Academic English: Research and Writing",
                    code: "GC102",
                    category: "bs",
                    year: 2022,
                    term: 3,
                    credits: 2,
                    gpa: 4.0,
                },
                {
                    title: "General Chemistry Lab I",
                    code: "BS113",
                    category: "bs",
                    year: 2022,
                    term: 3,
                    credits: 1,
                    gpa: 4.3,
                },
            ]
        },
        
        { // 2023
            year: 2023,
            courses: [
                {
                    title: "Circuit Theory and Measurement (Lab)",
                    code: "BE206",
                    category: "bs",
                    year: 2023,
                    term: 1,
                    credits: 1,
                    gpa: 3.7,
                },
                {
                    title: "Circuit Theory and Measurement (Lecture)",
                    code: "BE205",
                    category: "bs",
                    year: 2023,
                    term: 1,
                    credits: 2,
                    gpa: 3.3,
                },
                {
                    title: "Creative Mechanical Design",
                    code: "BE203",
                    category: "bs",
                    year: 2023,
                    term: 1,
                    credits: 3,
                    gpa: 4.3,
                },
                {
                    title: "Introduction to Data Science",
                    code: "BE202",
                    category: "bs",
                    year: 2023,
                    term: 1,
                    credits: 3,
                    gpa: 2.0,
                },
                {
                    title: "Linear Algebra",
                    code: "BS203",
                    category: "bs",
                    year: 2023,
                    term: 1,
                    credits: 3,
                    gpa: 2.7,
                },
                {
                    title: "Mechanical Engineering Thermodynamics",
                    code: "MECH305",
                    category: "me",
                    year: 2023,
                    term: 1,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "Solid Mechanics",
                    code: "MECH201",
                    category: "me",
                    year: 2023,
                    term: 1,
                    credits: 3,
                    gpa: 3.3,
                },

            ]
        },

        { // 2024
            year: 2024,
            courses: [
                {
                    title: "Introduction to Control Engineering (Lecture)",
                    code: "MECH309",
                    category: "me",
                    year: 2024,
                    term: 1,
                    credits: 3,
                    gpa: 4.0,
                },
                {
                    title: "Understanding and Applying Organizational Psychology",
                    code: "HSS216",
                    category: "bs",
                    year: 2024,
                    term: 1,
                    credits: 3,
                    gpa: 4.0,
                },
                {
                    title: "Engineering Vibration",
                    code: "MECH306",
                    category: "me",
                    year: 2024,
                    term: 1,
                    credits: 3,
                    gpa: 3.7,
                },
                {
                    title: "Fluid Dynamics",
                    code: "MECH311",
                    category: "me",
                    year: 2024,
                    term: 1,
                    credits: 3,
                    gpa: 4.3,
                },
                {
                    title: "Signals and Systems",
                    code: "EE301",
                    category: "ee",
                    year: 2024,
                    term: 1,
                    credits: 3,
                    gpa: 4.0,
                },
                {
                    title: "Introduction to Electronic Circuits",
                    code: "EE303",
                    category: "ee",
                    year: 2024,
                    term: 1,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "Fundamentals of Heat Transfer",
                    code: "MECH405",
                    category: "me",
                    year: 2024,
                    term: 1,
                    credits: 3,
                    gpa: 3.7,
                },
                
                {
                    title: "Principles of Communications",
                    code: "EE305",
                    category: "ee",
                    year: 2024,
                    term: 3,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "Object-Oriented Programming",
                    code: "CSE201",
                    category: "cse",
                    year: 2024,
                    term: 3,
                    credits: 3,
                    gpa: 3.3,
                },
                {
                    title: "Mechatronics",
                    code: "MECH312",
                    category: "me",
                    year: 2024,
                    term: 3,
                    credits: 3,
                    gpa: 3.7,
                },
                {
                    title: "Artificial Intelligence Basics",
                    code: "BE201",
                    category: "bs",
                    year: 2024,
                    term: 3,
                    credits: 3,
                    gpa: 3.3,
                },
                {
                    title: "Introduction to Communication Studies",
                    code: "HSS207a",
                    category: "bs",
                    year: 2024,
                    term: 3,
                    credits: 3,
                    gpa: 3.3,
                },
                {
                    title: "Scientific Writing",
                    code: "HSS301a",
                    category: "bs",
                    year: 2024,
                    term: 3,
                    credits: 3,
                    gpa: 3.7,
                },

                {
                    title: "Graduate Internship Program I",
                    code: "INT205",
                    category: "intern",
                    year: 2024,
                    term: 4,
                    credits: 1,
                    gpa: null,
                },
        ]

        },
        
        {// 2025
            year: 2025,
            courses: [
                {
                    title: "Introduction to Computer Vision",
                    code: "CSE404",
                    category: "cse",
                    year: 2025,
                    term: 1,
                    credits: 3,
                    gpa: 3.3,
                },
                {
                    title: "UGRP I - Modeling Verification and Implementation of the Wheel-Legged Robot System",
                    code: "RP301",
                    category: "rs",
                    year: 2025,
                    term: 1,
                    credits: 3,
                    gpa: null,
                },
                {
                    title: "Robot Dynamics and Control",
                    code: "MECH401",
                    category: "me",
                    year: 2025,
                    term: 1,
                    credits: 3,
                    gpa: 4.0,
                },
                {
                    title: "Electronics for Robotics",
                    code: "MECH313",
                    category: "me",
                    year: 2025,
                    term: 1,
                    credits: 3,
                    gpa: 3.3,
                },
                {
                    title: "Intelligent Control Systems",
                    code: "EE406",
                    category: "ee",
                    year: 2025,
                    term: 1,
                    credits: 3,
                    gpa: 4.0,
                    selected: true,
                },

                {
                    title: "Creative Engineering Design",
                    code: "MECH404a",
                    category: "me",
                    year: 2025,
                    term: 3,
                    credits: 3,
                    gpa: 4.3,
                    selected: true,
                },
                {
                    title: "Material Properties for Mechanical Applications",
                    code: "MECH406",
                    category: "me",
                    year: 2025,
                    term: 3,
                    credits: 3,
                    gpa: 4.3,
                },
                {
                    title: "Engineering Mathematics II",
                    code: "BS201a",
                    category: "bs",
                    year: 2025,
                    term: 3,
                    credits: 3,
                    gpa: 3.7,
                },
                {
                    title: "Introduction to Deep Learning",
                    code: "CSE303",
                    category: "cse",
                    year: 2025,
                    term: 3,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "UGRP II - Modeling Verification and Implementation of the Wheel-Legged Robot System",
                    code: "RP302",
                    category: "rs",
                    year: 2025,
                    term: 3,
                    credits: 3,
                    gpa: null,
                },
                {
                    title: "Introduction to Artificial Intelligence",
                    code: "MECH307",
                    category: "me",
                    year: 2025,
                    term: 3,
                    credits: 3,
                    gpa: 4.3,
                    selected: true,
                },

                {
                    title: "Internship I",
                    code: "INT201",
                    category: "intern",
                    year: 2025,
                    term: 4,
                    credits: 1,
                    gpa: null,
                },
            ]
        },

        {// 2026
            year: 2026,
            courses: [
                {
                    title: "Reinforcement Learning",
                    code: "CSE402",
                    category: "cse",
                    year: 2026,
                    term: 1,
                    credits: 3,
                    gpa: 3.3,
                    selected: true,
                },
                {
                    title: "General Theory of Rights Change",
                    code: "HSS212",
                    category: "bs",
                    year: 2026,
                    term: 1,
                    credits: 3,
                    gpa: 2.7,
                },
                {
                    title: "Geometry of Tensors and Applications",
                    code: "TP406",
                    category: "etc",
                    year: 2026,
                    term: 1,
                    credits: 3,
                    gpa: 3.0,
                },
                {
                    title: "Introduction to Mobile System",
                    code: "MECH407",
                    category: "me",
                    year: 2026,
                    term: 1,
                    credits: 3,
                    gpa: 4.0,
                    selected: true,
                },
            ]
        },
    ],
};