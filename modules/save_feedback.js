const feedback = require('../database/feedback_schema.js');

async function save_feedback(userName, messageSuggestion, extraSuggesstion) {
    
    try {

        if (extraSuggesstion) {
            const newFeedback = new feedback ({
                userName,
                messageSuggestion,
                extraSuggesstion
            })
            await newFeedback.save();
        } else {
            const newFeedback = new feedback ({
                userName,
                messageSuggestion,
                extraSuggesstion: "Null!!!",
            })
            await newFeedback.save();
        }

    } catch (err) {
        throw err;
    }

}

module.exports = save_feedback;