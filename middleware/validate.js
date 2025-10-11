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

module.exports = {
    saveMake,
    saveUser
};