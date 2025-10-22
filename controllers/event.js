/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/

const Event = require("../models/event");

const getEvents = async (
  category,
  page = 1,
  itemsPerPage = 10,
  sort = 1,
  sortBy = "date"
) => {
  // create an empty container for filter
  let filter = {};
  // if category exists, then only add it into the filter container
  if (category) {
    filter.category = category;
  }

  // apply the filters
  return await Event.find(filter)
    .populate("organizer")
    .limit(itemsPerPage) // limit the number of items
    .skip((page - 1) * itemsPerPage)
    .sort({ [sortBy]: sort }); // date: 1
};

const getEvent = async (id) => {
  const event = await Event.findById(id).populate("organizer");
  return event;
};
const addEvent = async (
  title,
  organizer,
  date,
  location,
  category,
  description
) => {
  // 3. create a new event in mongodb
  const newEvent = new Event({
    title,
    organizer,
    date,
    location,
    category,
    description,
  });
  await newEvent.save();

  return newEvent;
};
const updateEvent = async (
  id,
  title,
  organizer,
  date,
  location,
  category,
  description
) => {
  const updatedEvent = await Event.findByIdAndUpdate(
    id,
    {
      title,
      organizer,
      date,
      location,
      category,
      description,
    },
    {
      new: true,
    }
  );
  return updatedEvent;
};

const deleteEvent = async (id) => {
  return await Event.findByIdAndDelete(id);
};

module.exports = {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
};
