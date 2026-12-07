import type { Request, Response } from "express";

import { jobs, degrees, technologies, sideProjects } from "../data/profile";

class HomeController {
    static async index(_: Request, res: Response) {
        res.render("index", { title: "Home" });
    }

    static async whoami(_: Request, res: Response) {
        res.render("whoami", { title: "whoami", sideProjects });
    }

    static async experience(_: Request, res: Response) {
        res.render("experience", { title: "Experience", jobs, degrees });
    }

    static async stack(_: Request, res: Response) {
        res.render("stack", { title: "Stack", technologies });
    }

    static async notFound(req: Request, res: Response) {
        res.status(404).render("404", { title: "404", url: req.originalUrl });
    }
}

export default HomeController;
