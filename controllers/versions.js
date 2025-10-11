const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

const getAll = async (req, res) => {
    //#swagger.tags=['Versions']
    try {
        const result = await mongodb.getDatabase().db('vehicles_catalog').collection('versions').find();
        result.toArray().then((versions) => {
            res.setHeader('Content-Type', 'application/json');
            res.status(200).json(versions);
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getSingle = async (req, res) => {
    //#swagger.tags=['Versions']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid version id to find a version.');
        return;
    }
    try {
        const versionId = new ObjectId(req.params.id);
        const result = await mongodb.getDatabase().db('vehicles_catalog').collection('versions').find({ _id: versionId });
        result.toArray().then((versions) => {
            res.setHeader('Content-Type', 'application/json');
            res.status(200).json(versions[0]);
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const createVersion = async (req, res) => {
    //#swagger.tags=['Versions']
    try {
        const version = {
            name: req.body.name,
            image_url: req.body.image_url,
            fuel_type: req.body.fuel_type,
            transmission_type: req.body.transmission_type,
            specifications: req.body.specifications,
            prices: req.body.prices,
            model_id: new ObjectId(req.body.model_id)
        };
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('versions').insertOne(version);
        if (response.acknowledged) {
            res.status(201).json(response);
        } else {
            res.status(500).json(response.error || 'Some error occurred while creating the version.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateVersion = async (req, res) => {
    //#swagger.tags=['Versions']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid version id to update a version.');
        return;
    }
    try {
        const versionId = new ObjectId(req.params.id);
        const version = {
            name: req.body.name,
            image_url: req.body.image_url,
            fuel_type: req.body.fuel_type,
            transmission_type: req.body.transmission_type,
            specifications: req.body.specifications,
            prices: req.body.prices,
            model_id: new ObjectId(req.body.model_id)
        };
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('versions').replaceOne({ _id: versionId }, version);
        if (response.modifiedCount > 0) {
            res.status(204).send();
        } else {
            res.status(500).json(response.error || 'Some error occurred while updating the version.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteVersion = async (req, res) => {
    //#swagger.tags=['Versions']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid version id to delete a version.');
        return;
    }
    try {
        const versionId = new ObjectId(req.params.id);
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('versions').deleteOne({ _id: versionId });
        if (response.deletedCount > 0) {
            res.status(204).send();
        } else {
            res.status(500).json(response.error || 'Some error occurred while deleting the version.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = {
    getAll,
    getSingle,
    createVersion,
    updateVersion,
    deleteVersion
};