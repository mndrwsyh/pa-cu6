/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/

const Organizer = require("../models/organizer");

const getOrganizers = async () => {
  const organizers = await Organizer.find().sort({ _id: -1 });
  return organizers;
};

const getOrganizer = async (id) => {
  const organizer = await Organizer.findById(id);
  return organizer;
};
const addOrganizer = async (name, bio, contact) => {
  // 3. create a new organizer in mongodb
  const newOrganizer = new Organizer({
    name,
    bio,
    contact,
  });
  await newOrganizer.save();

  return newOrganizer;
};
const updateOrganizer = async (id, name, bio, contact) => {
  const updatedOrganizer = await Organizer.findByIdAndUpdate(
    id,
    {
      name,
      bio,
      contact,
    },
    {
      new: true,
    }
  );
  return updatedOrganizer;
};

const deleteOrganizer = async (id) => {
  return await Organizer.findByIdAndDelete(id);
};

module.exports = {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
};
