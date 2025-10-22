/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/

const express = require("express");
// set up event router
const router = express.Router();

const {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event");

// get events
router.get("/", async (req, res) => {
  try {
    const category = req.query.category;
    const page = req.query.page;
    const itemsPerPage = req.query.itemsPerPage;
    const sort = req.query.sort === "desc" ? -1 : 1;
    const sortBy = req.query.sortBy;
    const events = await getEvents(category, page, itemsPerPage, sort, sortBy);
    res.status(200).send(events);
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: error.message,
    });
  }
});

// get event
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const event = await getEvent(id);
    res.status(200).send(event);
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: error.message,
    });
  }
});

// create event
router.post("/", async (req, res) => {
  try {
    const title = req.body.title;
    const organizer = req.body.organizer;
    const date = req.body.date;
    const location = req.body.location;
    const category = req.body.category;
    const description = req.body.description;

    // make sure all fields are not empty
    if (!title || !organizer || !date || !location) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    res
      .status(200)
      // short hand
      .send(
        await addEvent(title, organizer, date, location, category, description)
      );
  } catch (error) {
    res.status(400).send({
      message: error.message,
    });
  }
});

// update event
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const title = req.body.title;
    const organizer = req.body.organizer;
    const date = req.body.date;
    const location = req.body.location;
    const category = req.body.category;
    const description = req.body.description;

    // make sure all fields are not empty
    if (!title || !organizer || !date || !location) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    res
      .status(200)
      // short hand
      .send(
        await updateEvent(
          id,
          title,
          organizer,
          date,
          location,
          category,
          description
        )
      );
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: error.message,
    });
  }
});

// delete event
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteEvent(id);
    res.status(200).send({
      message: `Event #${id} has been deleted.`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: error.message,
    });
  }
});

module.exports = router;
