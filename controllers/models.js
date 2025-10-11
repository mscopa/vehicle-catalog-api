const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;

const getAll = async (req, res) => {
    //#swagger.tags=['Models']
    try {
        const result = await mongodb.getDatabase().db('vehicles_catalog').collection('models').find();
        result.toArray().then((models) => {
            res.setHeader('Content-Type', 'application/json');
            res.status(200).json(models);
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const getSingle = async (req, res) => {
    //#swagger.tags=['Models']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid model id to find a model.');
        return;
    }
    
    try {
        const modelId = new ObjectId(req.params.id);
        const result = await mongodb.getDatabase().db('vehicles_catalog').collection('models').find({ _id: modelId });
        result.toArray().then((models) => {
            res.setHeader('Content-Type', 'application/json');
            res.status(200).json(models[0]);
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const createModel = async (req, res) => {
    //#swagger.tags=['Models']
    try {
        const model = {
            name: req.body.name,
            is_active: req.body.is_active,
            make_id: new ObjectId(req.body.make_id)
        };
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('models').insertOne(model);
        if (response.acknowledged) {
            res.status(201).json(response);
        } else {
            res.status(500).json(response.error || 'Some error occurred while creating the model.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateModel = async (req, res) => {
    //#swagger.tags=['Models']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid model id to update a model.');
        return;
    }
    try {
        const modelId = new ObjectId(req.params.id);
        const model = {
            name: req.body.name,
            is_active: req.body.is_active,
            make_id: new ObjectId(req.body.make_id)
        };
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('models').replaceOne({ _id: modelId }, model);
        if (response.modifiedCount > 0) {
            res.status(204).send();
        } else {
            res.status(500).json(response.error || 'Some error occurred while updating the model.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteModel = async (req, res) => {
    //#swagger.tags=['Models']
    if (!ObjectId.isValid(req.params.id)) {
        res.status(400).json('Must use a valid model id to delete a model.');
        return;
    }
    try {
        const modelId = new ObjectId(req.params.id);
        const response = await mongodb.getDatabase().db('vehicles_catalog').collection('models').deleteOne({ _id: modelId });
        if (response.deletedCount > 0) {
            res.status(204).send();
        } else {
            res.status(500).json(response.error || 'Some error occurred while deleting the model.');
        }
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = {
    getAll,
    getSingle,
    createModel,
    updateModel,
    deleteModel
};