import express from 'express';
import App from './app/Application.js';
import Server from './server/Server.js';
import 'dotenv/config';
import PropertyRouter from './routers/PropertyRouter.js';
import PropertyController from './controllers/PropertyController.js';
import PropertyService from './services/PropertyService.js';
import PropertyRepository from './models/repository/PropertyRepository.js';
import Logger from './logs/Logger.js';

const client: string | undefined = process.env.CLIENT_URL;
const port: string | undefined = process.env.PORT;
if (!client || !port) {
    throw new Error('Variáveis de ambiente não informadas!');
}
const application = express();
const { appLogger, httpLogger } = Logger;
const propertyRepository = new PropertyRepository();
const propertyService = new PropertyService(propertyRepository);
const propertyController = new PropertyController(propertyService);
const propertyRouter = new PropertyRouter(propertyController, express.Router());
const server: Server = new Server(
    application,
    port,
    propertyRouter,
    httpLogger,
    client,
);
const app: App = new App(server, process.env.MONGO_URL!);
appLogger.info('Iniciando aplicacao...');
app.init();
