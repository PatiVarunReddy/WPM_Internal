const homelist = (req, res) => {
 res.render('index', { title: 'WPM_lab_internal-23EG107E46' });
};
const locationInfo = (req, res) => {
 res.render('index', { title: 'AIML-E' });
};
const addReview = (req, res) => {
 res.render('index', { title: 'Add review' });
};
module.exports = {
 homelist,
 locationInfo,
 addReview
};