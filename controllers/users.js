const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

const getAll = async (req, res) => {
    //#swagger.tags=['Users']
    try {
        const result = await mongodb.getDatabase().db('vehicles_catalog').collection('users').find();
        result.toArray().then((users) => {
            res.setHeader('Content-Type', 'application/json');
            res.status(200).json(users);
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getSingle = async (req, res) => {
    //#swagger.tags=['Users']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid user id to find a user.');
        return;
    }
    try {
        const userId = new ObjectId(req.params.id);
        const result = await mongodb.getDatabase().db('vehicles_catalog').collection('users').find({ _id: userId });
        result.toArray().then((users) => {
            res.setHeader('Content-Type', 'application/json');
            res.status(200).json(users[0]);
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const createUser = async (req, res) => {
    //#swagger.tags=['Users']
    try {
        const user = {
            githubId: req.body.githubId,
            displayName: req.body.displayName,
            email: req.body.email,
            username: req.body.username,
            profileUrl: req.body.profileUrl,
            role: req.body.role || 'user'
        };
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('users').insertOne(user);
        if (response.acknowledged) {
            res.status(201).json(response);
        } else {
            res.status(500).json(response.error || 'Some error occurred while creating the user.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateUser = async (req, res) => {
    //#swagger.tags=['Users']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid user id to update a user.');
        return;
    }
    try {
        const userId = new ObjectId(req.params.id);
        const user = {
            githubId: req.body.githubId,
            displayName: req.body.displayName,
            email: req.body.email,
            username: req.body.username,
            profileUrl: req.body.profileUrl,
            role: req.body.role
        };
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('users').replaceOne({ _id: userId }, user);
        if (response.modifiedCount > 0) {
            res.status(204).send();
        } else {
            res.status(500).json(response.error || 'Some error occurred while updating the user.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteUser = async (req, res) => {
    //#swagger.tags=['Users']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid user id to delete a user.');
        return;
    }
    try {
        const userId = new ObjectId(req.params.id);
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('users').deleteOne({ _id: userId });
        if (response.deletedCount > 0) {
            res.status(204).send();
        } else {
            res.status(500).json(response.error || 'Some error occurred while deleting the user.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = {
    getAll,
    getSingle,
    createUser,
    updateUser,
    deleteUser
};