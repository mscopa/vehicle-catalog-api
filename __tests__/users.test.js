const request = require('supertest');
const app = require('../app');
const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

describe('Users API Routes', () => {
    let testUserId;
    let testUserObjectId;

    beforeAll(async () => {
        process.env.MONGODB_URI = globalThis.__MONGO_URI__;
        
        await new Promise(resolve => {
            mongodb.initDb((err) => {
                if (err) console.error(err);
                resolve();
            });
        });

        const db = mongodb.getDatabase();
        await db.collection('users').deleteMany({});

        testUserObjectId = new ObjectId();
        testUserId = testUserObjectId.toString();

        const testUser = { 
            _id: testUserObjectId, 
            githubId: '123456',
            displayName: 'Test User',
            email: 'test@example.com',
            username: 'testuser',
            profileUrl: 'http://github.com/testuser',
            role: 'user'
        };
        await db.collection('users').insertOne(testUser);
    });

    describe('GET /users', () => {
        it('should return all users with a status of 200', async () => {
            const res = await request(app).get('/users');
            expect(res.statusCode).toEqual(200);
            expect(res.body.length).toBeGreaterThan(0);
        });
    });
    
    describe('GET /users/{id}', () => {
        it('should return a single user if the ID is valid', async () => {
            const res = await request(app).get(`/users/${testUserId}`);
            expect(res.statusCode).toEqual(200);
            expect(res.body._id).toEqual(testUserId);
        });

        it('should return a 400 error if the ID is invalid', async () => {
            const res = await request(app).get('/users/invalid_id_123');
            expect(res.statusCode).toEqual(400);
        });
    });

    afterAll(() => {
        mongodb.closeDb();
    });
});

