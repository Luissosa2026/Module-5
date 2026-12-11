const express = require("express");
const router = express.Router();
const friends = require('../models/friends')


// TODO - #1: Add support to the 'filter' endpoint for a new query parameter 'letter' which filters friends by starting letter

// TODO - #2: Modify the 'info' route to only return the user-agent, content-type and accept header data

// TODO - #3: Modify the dynamic GET route to return a single friend object matching the dynamic 'id' request parameter

// TODO - #4: Complete the PUT route which will update data for an existing friend


// default endpoint, gets all friends
router.get('/', (req, res) => {
    res.json(friends)
})


// filter endpoint, gets friends matching the gender
// 1. Add support to also filter by a starting 'letter' query parameter
router.get('/filter', (req, res) => {
    console.log(req.query)
    let filterGender = req.query.gender;
    let filterLetter = req.query.letter;
    let matchingFriends = [...friends];

    if (filterGender) {
        matchingFriends = matchingFriends.filter(friend => friend.gender == filterGender);
    }

    if (filterLetter) {
        if (typeof filterLetter !== 'string' || !/^[a-z]$/i.test(filterLetter)) {
            return res.status(400).json({error: "Enter a single letter"});
        }

        matchingFriends = matchingFriends.filter(friend =>
            friend.name.toLowerCase().startsWith(filterLetter.toLowerCase())
        );
    }

    if (matchingFriends.length > 0) {
        res.status(200).json(matchingFriends)
    } else {
        res.status(404).json({error: "No matching friends"})
    }
})


// 2. Get information about this request from the headers
router.get('/info', (req, res) => {
    res.status(200).json({
        'user-agent': req.headers['user-agent'],
        'content-type': req.headers['content-type'] || null,
        'accept': req.headers['accept']
    });
});

    // Modify this response to just return info on the user-agent, content-type and accept headers


// 3. Dynamic request param endpoint - get the friend matching the specific ID ie. /friends/3
router.get('/:id', (req, res) => {
    let friendId = Number(req.params.id);
    let friend = friends.find(friend => friend.id === friendId);

    if (friend) {
        res.status(200).json(friend);
    } else {
        res.status(404).json({error: "Friend not found"});
    }
}); // 'id' here will be a value matching anything after the / in the request path

    // Modify this function to find and return the friend matching the given ID, or a 404 if not found

    // Modify this response with the matched friend, or a 404 if not found


// a POST request with data sent in the body of the request, representing a new friend to add to our list
router.post('/', (req, res) => {
    let newFriend = req.body; // FIRST add this line to index.js: app.use(express.json());
    console.log(newFriend) // 'body' will now be an object containing data sent via the request body

    // we can add some validation here to make sure the new friend object matches the right pattern
    if (!newFriend.name || !newFriend.gender) {
        res.status(500).json({error: 'Friend object must contain a name and gender'});
        return;
    }
    else if (!newFriend.id) {
        newFriend.id = friends.length + 1; // generate an ID if one is not present
    }

    // if the new friend is valid, add them to the list and return the successfully added object
    friends.push(newFriend)
    res.status(200).json(newFriend)
})

// 4. Complete this new route for a PUT request which will update data for an existing friend
router.put('/:id', (req, res) => {
    let friendId = Number(req.params.id);
    let friend = friends.find(friend => friend.id === friendId);

    if (!friend) {
        return res.status(404).json({error: "Friend not found"});
    }

    if (!req.body.name || !req.body.gender) {
        return res.status(400).json({error: "Name and gender are required"});
    }

    friend.name = req.body.name;
    friend.gender = req.body.gender;

    res.status(200).json(friend);
});

module.exports = router;