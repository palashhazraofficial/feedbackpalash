const mongoose = require('mongoose');

const feedback_schema = new mongoose.Schema ({
    userName: {type: String, required: true},
    messageSuggestion: {type: String, required: true},
    extraSuggesstion: {type: String, required: true}
});

module.exports = mongoose.model("feedback", feedback_schema);