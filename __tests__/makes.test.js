const request = require('supertest');
const app = require('../app');
const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

describe('Makes API Routes', () => {
    let testMakeId;
    let testMakeObjectId;

    beforeAll(async () => {
        process.env.MONGODB_URI = globalThis.__MONGO_URI__;
        
        await new Promise(resolve => {
            mongodb.initDb((err) => {
                if (err) console.error(err);
                resolve();
            });
        });

        const db = mongodb.getDatabase();
        await db.collection('makes').deleteMany({});

        testMakeObjectId = new ObjectId();
        testMakeId = testMakeObjectId.toString();

        const testMake = { 
            _id: testMakeObjectId, 
            name: 'Test Make', 
            logo_url: 'http://example.com/logo.png', 
            is_active: true 
        };
        await db.collection('makes').insertOne(testMake);
    });

    describe('GET /makes', () => {
        it('should return all makes with a status of 200', async () => {
            const res = await request(app).get('/makes');
            expect(res.statusCode).toEqual(200);
            expect(res.body.length).toBeGreaterThan(0);
        });
    });
    
    describe('GET /makes/{id}', () => {
        it('should return a single make if the ID is valid', async () => {
            const res = await request(app).get(`/makes/${testMakeId}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body._id).toEqual(testMakeId);
        });

        it('should return a 400 error if the ID is invalid', async () => {
            const res = await request(app).get('/makes/invalid_id_123');
            expect(res.statusCode).toEqual(400);
        });
    });

    afterAll(() => {
        mongodb.closeDb();
    });
});

