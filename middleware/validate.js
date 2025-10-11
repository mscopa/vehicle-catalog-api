const validator = require('../helpers/validate');

const saveMake = (req, res, next) => {
    const validationRule = {
        name: 'required|string|max:50',
        logo_url: 'required|url',
        is_active: 'required|boolean'
    };
    validator(req.body, validationRule, {}, (err, status) => {
        if (!status) {
            res.status(412).send({
                success: false,
                message: 'Validation failed for make',
                data: err
            });
        } else {
            next();
        }
    });
};

const saveUser = (req, res, next) => {
    const validationRule = {
        githubId: 'required|string',
        displayName: 'required|string|max:100',
        email: 'required|email',
        username: 'required|string|max:50',
        profileUrl: 'required|url',
        role: 'required|in:user,admin'
    };
    validator(req.body, validationRule, {}, (err, status) => {
        if (!status) {
            res.status(412).send({
                success: false,
                message: 'Validation failed for user',
                data: err
            });
        } else {
            next();
        }
    });
};

const saveModel = (req, res, next) => {
    const validationRule = {
        name: 'required|string|max:100',
        is_active: 'required|boolean',
        make_id: 'required|string' 
    };
    validator(req.body, validationRule, {}, (err, status) => {
        if (!status) {
            res.status(412).send({
                success: false,
                message: 'Validation failed for model',
                data: err
            });
        } else {
            next();
        }
    });
};

const saveVersion = (req, res, next) => {
    const validationRule = {
        name: 'required|string|max:100',
        image_url: 'required|url',
        model_id: 'required|string', 
        'specifications.motor.fuel': 'required|string',
        'prices': 'required|array',
        'prices.*.price': 'required|numeric|min:0',
        'prices.*.currency': 'required|string|in:ARS,USD',
        'prices.*.valid_from': 'required|date'
    };
    validator(req.body, validationRule, {}, (err, status) => {
        if (!status) {
            res.status(412).send({
                success: false,
                message: 'Validation failed for version',
                data: err
            });
        } else {
            next();
        }
    });
};


module.exports = {
    saveMake,
    saveUser,
    saveModel,
    saveVersion
};