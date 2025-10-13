const request = require('supertest');
const app = require('../app');
const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

describe('Versions API Routes', () => {
    let testVersionId;
    let testVersionObjectId;

    beforeAll(async () => {
        process.env.MONGODB_URI = globalThis.__MONGO_URI__;
        
        await new Promise(resolve => {
            mongodb.initDb((err) => {
                if (err) console.error(err);
                resolve();
            });
        });

        const db = mongodb.getDatabase();
        await db.collection('versions').deleteMany({});

        testVersionObjectId = new ObjectId();
        testVersionId = testVersionObjectId.toString();

        const testVersion = { 
            _id: testVersionObjectId, 
            name: "Test Version GT",
            image_url: "http://example.com/image.png",
            fuel_type: "gasoline",
            transmission_type: "automatic",
            specifications: {
                motor: {
                    power: "150 cv/rpm"
                }
            },
            prices: [
                {
                    price: 50000,
                    currency: "USD",
                    valid_from: new Date().toISOString()
                }
            ],
            model_id: new ObjectId()
        };
        await db.collection('versions').insertOne(testVersion);
    });

    describe('GET /versions', () => {
        it('should return all versions with a status of 200', async () => {
            const res = await request(app).get('/versions');
            expect(res.statusCode).toEqual(200);
            expect(res.body.length).toBeGreaterThan(0);
        });
    });
    
    describe('GET /versions/{id}', () => {
        it('should return a single version if the ID is valid', async () => {
            const res = await request(app).get(`/versions/${testVersionId}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body._id).toEqual(testVersionId);
        });

        it('should return a 400 error if the ID is invalid', async () => {
            const res = await request(app).get('/versions/invalid_id_123');
            expect(res.statusCode).toEqual(400);
        });
    });

    afterAll(() => {
        mongodb.closeDb();
    });
});

