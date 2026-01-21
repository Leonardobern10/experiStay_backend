import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Api de Properties',
            version: '1.0.0',
            description: 'Documentação da API com Swagger + Express',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor local',
            },
        ],
    },
    apis: ['./src/controllers/*.ts'],
};

const swaggerDocs = swaggerJsdoc(options);
export default swaggerDocs;
