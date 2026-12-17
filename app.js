const express = require('express');
const path = require('path');
const bodyParser = require('body-parser')
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const MongoDBStore = require('connect-mongodb-session')(session);
require("dotenv").config()

const save_feedback = require('./modules/save_feedback.js');

const app = express();

app.set('trust proxy', 1);
app.set('view engine', 'ejs');
app.set('views', 'views');

const MONGODB_URL = process.env.MONGODB_URL;
const SECRET_SESSION_KEY = process.env.SECRET_SESSION_KEY;
const SESSION_EXPIRY_TIME = Number(process.env.SESSION_EXPIRY_TIME);

const store = new MongoDBStore({
    uri: MONGODB_URL,
    collection: 'sessions',
    expires: SESSION_EXPIRY_TIME,
});

app.use(session({
    secret: SECRET_SESSION_KEY,
    resave: false,
    saveUninitialized: true,
    store: store,
    cookie: {
        maxAge: SESSION_EXPIRY_TIME,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
    }
}));

app.use(flash());
app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    next();
})

app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({extended: true}));

app.post('/', async (req, res) => {
    
    try {

        const userName = req.body.userName;
        const messageSuggestion = req.body.messageSuggestion;
        const extraSuggesstion = req.body.extraSuggesstion;
        const firstName = userName.trim().split(" ")[0];

        await save_feedback(userName, messageSuggestion, extraSuggesstion);

        req.flash('success_msg', `Thankyou ${firstName}!`);
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
            return res.redirect('/');
        })

    } catch(err) {

        req.flash('error_msg', "An internal server error occurred!");
        req.session.save((err) => {
            if (err) {
                console.log("Error occurred while saving session: ", err);
            }
            return res.redirect('/');
        })

    }
    
})

app.get('/', (req, res) => {
    return res.render('home');
})

const PORT = 3000;
mongoose.connect(MONGODB_URL).then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
        console.log(`server is running at http://localhost:${PORT}`);
    })
}).catch((err) => {
    console.log("Error while connnecting to MongoDB: ", err);
})