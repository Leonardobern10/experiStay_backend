import mongoose from 'mongoose';
import Server from '../server/Server.js';
import Logger from '../logs/Logger.js';

export default class App {
    private server: Server;
    private mongoURL: string;

    constructor(server: Server, mongoURL: string) {
        this.server = server;
        this.mongoURL = mongoURL;
    }

    /**
     * Inicializa o servidor e a conexão com o banco de dados.
     */
    public async init(): Promise<void> {
        try {
            await mongoose.connect(this.mongoURL);
            Logger.appLogger.info('Application connected to MongoDB');

            const serverInstance = this.server
                .getApp()
                .listen(this.server.getPort(), () => {
                    Logger.appLogger.info(
                        `Server running on http://localhost:${this.server.getPort()}`,
                    );
                });

            const gracefulShutdown = async () => {
                Logger.appLogger.info('Shutting down...');
                serverInstance.close(() =>
                    Logger.appLogger.info('HTTP server closed'),
                );
                await mongoose.disconnect();
                process.exit(0);
            };

            process.on('SIGINT', gracefulShutdown);
            process.on('SIGTERM', gracefulShutdown);
        } catch (error) {
            Logger.appLogger.error(
                `Failed to start application: ${(error as Error).message}`,
            );
            process.exit(1);
        }
    }
}
