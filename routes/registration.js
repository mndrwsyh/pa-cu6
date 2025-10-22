/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/

const express = require("express");
// set up event router
const router = express.Router();

const {
  getRegistrationsByEvent,
  createRegistration,
} = require("../controllers/registration");

// get events
router.get("/", async (req, res) => {
  try {
    const event = req.query.event;
    const events = await getRegistrationsByEvent(event);
    res.status(200).send(events);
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
    const event = req.body.event;
    const name = req.body.name;
    const email = req.body.email;
    const phone = req.body.phone;
    const registrationDate = req.body.registrationDate;

    // make sure all fields are not empty
    if (!event || !name || !email || !phone) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    res
      .status(200)
      // short hand
      .send(
        await createRegistration(event, name, email, phone, registrationDate)
      );
  } catch (error) {
    res.status(400).send({
      message: error.message,
    });
  }
});

module.exports = router;
