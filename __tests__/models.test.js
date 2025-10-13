const request = require('supertest');
const app = require('../app');
const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

describe('Models API Routes', () => {
    let testModelId;
    let testModelObjectId;

    beforeAll(async () => {
        process.env.MONGODB_URI = globalThis.__MONGO_URI__;
        
        await new Promise(resolve => {
            mongodb.initDb((err) => {
                if (err) console.error(err);
                resolve();
            });
        });

        const db = mongodb.getDatabase();
        await db.collection('models').deleteMany({});

        testModelObjectId = new ObjectId();
        testModelId = testModelObjectId.toString();

        const testModel = { 
            _id: testModelObjectId, 
            name: 'Test Model S',
            is_active: true,
            make_id: new ObjectId()
        };
        await db.collection('models').insertOne(testModel);
    });

    describe('GET /models', () => {
        it('should return all models with a status of 200', async () => {
            const res = await request(app).get('/models');
            expect(res.statusCode).toEqual(200);
            expect(res.body.length).toBeGreaterThan(0);
        });
    });
    
    describe('GET /models/{id}', () => {
        it('should return a single model if the ID is valid', async () => {
            const res = await request(app).get(`/models/${testModelId}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body._id).toEqual(testModelId);
        });

        it('should return a 400 error if the ID is invalid', async () => {
            const res = await request(app).get('/models/invalid_id_123');
            expect(res.statusCode).toEqual(400);
        });
    });

    afterAll(() => {
        mongodb.closeDb();
    });
});