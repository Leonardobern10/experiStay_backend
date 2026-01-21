import { NextFunction, Request, Response } from 'express';
import client from 'prom-client';

// Cria um registro global de métricas
const register = new client.Registry();

// Coleta métricas padrão do Node
client.collectDefaultMetrics({ register });

// Contador de requisições
const httpRequestCounter = new client.Counter({
    name: 'http_requests_total',
    help: 'Contagem total de requisições HTTP',
    labelNames: ['method', 'route', 'status_code'],
});

// Histograma de duração das requisições
const httpRequestDuration = new client.Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duração das requisições HTTP em segundos',
    labelNames: ['method', 'route', 'status_code'],
    buckets: [0.1, 0.5, 1, 2, 5],
});

register.registerMetric(httpRequestCounter);
register.registerMetric(httpRequestDuration);

// Middleware que mede cada requisição
export const metricsMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const start = process.hrtime();

    res.on('finish', () => {
        const diff = process.hrtime(start);
        const duration = diff[0] + diff[1] / 1e9; // segundos

        httpRequestCounter
            .labels(req.method, req.path, String(res.statusCode))
            .inc();
        httpRequestDuration
            .labels(req.method, req.path, String(res.statusCode))
            .observe(duration);
    });

    next();
};

// Rota para o Prometheus coletar as métricas
export const metricsRoute = async (req: Request, res: Response) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
};
