var express = require('express');

var router = express.Router();

/* GET home page. */
router.get('/', function (req, res, next) {
  var places = [
    { name: 'Japan', rating: 10 },
    { name: 'Ireland', rating: 9 },
    { name: 'Scotland', rating: 9 },
    { name: 'Italy', rating: 8 },
    { name: 'Australia', rating: 8 }
  ];

  // create a name
  var myname = "jamash0376";

  res.render('index', {
    title: 'Favorite Places',
    places: places,
    myname: myname
  });
});

module.exports = router;
