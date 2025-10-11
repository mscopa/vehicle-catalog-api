const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Vehicle Catalog API 4',
        description: 'An api to manage vehicle cataloging, a family business for Argentina.'
    },
    host: 'localhost:3000',
    schemes: ['http', 'https']
};

const outputFile = './swagger.json';
const endpointsFiles = ['./routes/index.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);