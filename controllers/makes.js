const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

const getAll = async (req, res) => {
    //#swagger.tags=['Makes']
    try {
        const result = await mongodb.getDatabase().db('vehicles_catalog').collection('makes').find();
        result.toArray().then((makes) => {
            res.setHeader('Content-Type', 'application/json');
            res.status(200).json(makes);
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getSingle = async (req, res) => {
    //#swagger.tags=['Makes']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid make id to find a make.');
        return;
    }
    try {
        const makeId = new ObjectId(req.params.id);
        const result = await mongodb.getDatabase().db('vehicles_catalog').collection('makes').find({ _id: makeId });
        result.toArray().then((makes) => {
            res.setHeader('Content-Type', 'application/json');
            res.status(200).json(makes[0]);
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const createMake = async (req, res) => {
    //#swagger.tags=['Makes']
    try {
        const make = {
            name: req.body.name,
            logo_url: req.body.logo_url,
            is_active: req.body.is_active
        };
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('makes').insertOne(make);
        if (response.acknowledged) {
            res.status(201).json(response);
        } else {
            res.status(500).json(response.error || 'Some error occurred while creating the make.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateMake = async (req, res) => {
    //#swagger.tags=['Makes']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid make id to update a make.');
        return;
    }
    try {
        const makeId = new ObjectId(req.params.id);
        const make = {
            name: req.body.name,
            logo_url: req.body.logo_url,
            is_active: req.body.is_active
        };
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('makes').replaceOne({ _id: makeId }, make);
        if (response.modifiedCount > 0) {
            res.status(204).send();
        } else {
            res.status(500).json(response.error || 'Some error occurred while updating the make.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteMake = async (req, res) => {
    //#swagger.tags=['Makes']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid make id to delete a make.');
        return;
    }
    try {
        const makeId = new ObjectId(req.params.id);
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('makes').deleteOne({ _id: makeId });
        if (response.deletedCount > 0) {
            res.status(204).send();
        } else {
            res.status(500).json(response.error || 'Some error occurred while deleting the make.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = {
    getAll,
    getSingle,
    createMake,
    updateMake,
    deleteMake
};