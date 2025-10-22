/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/

const express = require("express");
// set up organizer router
const router = express.Router();

const {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
} = require("../controllers/organizer");

// get organizers
router.get("/", async (req, res) => {
  try {
    const organizers = await getOrganizers();
    res.status(200).send(organizers);
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: error.message,
    });
  }
});

// get organizer
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const organizer = await getOrganizer(id);
    res.status(200).send(organizer);
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: error.message,
    });
  }
});

// create organizer
router.post("/", async (req, res) => {
  try {
    const name = req.body.name;
    const bio = req.body.bio;
    const contact = req.body.contact;

    // make sure all fields are not empty
    if (!name) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    res
      .status(200)
      // short hand
      .send(await addOrganizer(name, bio, contact));
  } catch (error) {
    res.status(400).send({
      message: error.message,
    });
  }
});

// update organizer
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const name = req.body.name;
    const bio = req.body.bio;
    const contact = req.body.contact;

    // make sure all fields are not empty
    if (!name) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    res
      .status(200)
      // short hand
      .send(await updateOrganizer(id, name, bio, contact));
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: error.message,
    });
  }
});

// delete organizer
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteOrganizer(id);
    res.status(200).send({
      message: `Organizer #${id} has been deleted.`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: error.message,
    });
  }
});

module.exports = router;
