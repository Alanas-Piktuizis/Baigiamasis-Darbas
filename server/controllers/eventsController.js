const Events = require("../models/eventsModel");

exports.createEvent = (req, res) => {
  const {
    title,
    date,
    description,
    address,
    image,
    categories_category_id
  } = req.body;

  const user_user_id = req.user?.id || 1; 

  Events.createEvent(
    [title, date, description, address, image, categories_category_id, user_user_id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Event saved to database",
        id: result.insertId
      });
    }
  );
};