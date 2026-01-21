import { Application } from 'express';
import PropertyRouter from '../routers/PropertyRouter.js';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocs from '../docs/swagger.config.js';
import { HttpLogger } from 'pino-http';
import {
    metricsMiddleware,
    metricsRoute,
} from '../middlewares/metrics/metricsMiddleware.js';
import cors from 'cors';

export default class Server {
    private app: Application;
    private port: number | string;
    private propertyRouter: PropertyRouter;
    private logger: HttpLogger;
    private client: string;

    constructor(
        app: Application,
        port: number | string,
        propertyRouter: PropertyRouter,
        logger: HttpLogger,
        client: string,
    ) {
        this.app = app;
        this.port = port;
        this.propertyRouter = propertyRouter;
        this.logger = logger;
        this.client = client;
        this.testApi();
        this.initMiddleware();
        this.initRouters();
    }

    /**
     * Retorna a instância do Express Application.
     * @returns Application Express
     */
    public getApp() {
        return this.app;
    }

    /**
     * Retorna a porta configurada para o servidor.
     * @returns Número da porta
     */
    public getPort() {
        return this.port;
    }

    /**
     * Define a instância do Express Application.
     * @param app Nova instância do Application
     */
    public setApp(app: Application) {
        this.app = app;
    }

    /**
     * Define a porta do servidor.
     * @param port Nova porta
     */
    public setPort(port: number) {
        this.port = port;
    }

    /**
     * Rota de teste para verificar se a API está funcionando.
     */
    private testApi(): void {
        this.app.get('/', (req, res) => {
            res.status(200).json({ message: 'Tudo certo!' });
        });
    }

    private initMiddleware(): void {
        this.app.use(express.json());
        this.app.use(this.logger);
        this.app.use(metricsMiddleware);
    }

    private initRouters(): void {
        this.app.use(
            cors({
                origin: this.client,
                methods: ['GET', 'POST', 'PUT', 'DELETE'],
                allowedHeaders: ['Content-Type', 'Authorization'],
                credentials: true,
            }),
        );
        this.app.use((req, res, next) => {
            console.log('Origin recebida:', req.headers.origin);
            next();
        });
        this.app.use('/api/v1/properties', this.propertyRouter.getRouter());
        this.app.get('/metrics', metricsRoute);
        this.app.use(
            '/api-docs',
            swaggerUi.serve,
            swaggerUi.setup(swaggerDocs),
        );
    }
}
