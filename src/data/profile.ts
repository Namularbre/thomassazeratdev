export type Job = {
    title: string;
    company: string;
    context: string;
    timestamp: string;
    description: string;
    technologies: string[];
}

export type Degree = {
    title: string;
    school: string;
    timestamp: string;
    description: string;
}

export type Technology = {
    name: string;
    description: string;
}

export const jobs: Job[] = [
    {
        title: "Fullstack Developer",
        company: "Crédit Agricole Centre Ouest",
        context: "Work-study program - 3IL Ingénieurs",
        timestamp: "09/2024 - 09/2027",
        description: "Your bank account hasn't been removed, I must be doing a good job then !",
        technologies: ["C#", "ASP.NET", ".NET 8", "SQL", "MS SQL Server", "Bootstrap"],
    },
    {
        title: "Developer",
        company: "Borea Dental",
        context: "Work-study program - Licence professionnelle développeur d'application web et big data",
        timestamp: "09/2022 - 07/2023",
        description: "Where I dynamized a C++ software that explains how to build Borea's products, generating assembly instructions from a JSON file.",
        technologies: ["C++/Qt", "Node.JS/Express", "JavaScript", "TypeScript", "Bootstrap", "SQL", "MariaDB", "Min.io"],
    },
    {
        title: "Fullstack Developer",
        company: "Madeleine Bijou",
        context: "Internship - DUT Informatique",
        timestamp: "04/2022 - 06/2022",
        description: "I built a PHP application to keep a good level of food safety in the company.",
        technologies: ["Git", "PHP 7/8", "MS SQL Server"],
    },
];

export const degrees: Degree[] = [
    {
        title: "Diplôme d'ingénieur informatique",
        school: "3IL Ingénieurs",
        timestamp: "2024 - 2027",
        description: "Engineering degree in a work-study program with Crédit Agricole Centre Ouest.",
    },
    {
        title: "Licence Professionnelle Développeur d'Application Web et Big Data",
        school: "IUT du Limousin",
        timestamp: "2022 - 2023",
        description: "A 1-year specialisation in web development in a work-study program.",
    },
    {
        title: "DUT Informatique",
        school: "IUT du Limousin",
        timestamp: "2020 - 2022",
        description: "During 2 years, I learned the basics of computer science, especially in development and networking.",
    },
];

export const technologies: Technology[] = [
    { name: "C#", description: "The language I use now to create web applications and APIs." },
    { name: "SQL", description: "I use it with database management systems like SQL Server, MariaDB, etc." },
    { name: "JavaScript", description: "The default frontend language used to design dynamic user interfaces." },
    { name: "TypeScript", description: "JavaScript, but it yells at me before production does. This website runs on it." },
];

export const sideProjects: string[] = [
    "A web crawler in Python (now Amazon thinks I'm a bot ?)",
    "A C# ASP.NET Core stock management webapp",
    "A UDP socket server in Rust",
    "This website, self-hosted with a Gitea CI/CD pipeline",
];
