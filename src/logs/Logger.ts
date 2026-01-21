import pino from 'pino';
import { HttpLogger, pinoHttp } from 'pino-http';

const logger = pino({
    transport: {
        target: 'pino-pretty',
        options: {
            colorize: true,
            translateTime: 'SYS:standard',
            ignore: 'pid,req.headers,res.headers',
        },
    },
});

const httpLogger: HttpLogger = pinoHttp({
    logger,
    customSuccessMessage: function (req, res) {
        return `${req.method} ${req.url} - ${req.statusCode}`;
    },
    customErrorMessage: function (req, res, error) {
        return `${req.method} ${req.url} - ${res.statusCode} - ${error.message}`;
    },
});

export default { appLogger: logger, httpLogger };
