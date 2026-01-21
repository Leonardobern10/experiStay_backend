import { Router, Request, Response } from 'express';
import PropertyController from '../controllers/PropertyController.js';

export default class PropertyRouter {
    private router: Router;
    private controller: PropertyController;

    constructor(controller: PropertyController, router: Router) {
        this.router = router;
        this.controller = controller;
        this.registerRoutes();
    }

    private registerRoutes = () => {
        this.getAll();
        this.getById();
    };

    private getAll = () => {
        this.getRouter().get('/', async (req: Request, res: Response) => {
            await this.controller.getAllProperties(req, res);
        });
    };

    private getById = () => {
        this.getRouter().get('/:id', async (req: Request, res: Response) => {
            await this.controller.getPropertyById(req, res);
        });
    };

    public getRouter = () => {
        return this.router;
    };

    public getController = () => {
        return this.controller;
    };
}
