/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/

const Registration = require("../models/registration");

const getRegistrationsByEvent = async (eventQuery) => {
  const event = await Registration.find({ event: eventQuery }).populate(
    "event"
  );

  if (!eventQuery) {
    throw new Error("Event ID not found.");
  }

  return event;
};
const createRegistration = async (
  event,
  name,
  email,
  phone,
  registrationDate
) => {
  // 3. create a new event in mongodb

  const existingEmail = await Registration.findOne({
    event,
    email: email,
  });

  if (existingEmail) {
    throw new Error("Email already registered. Please use another email.");
  }

  const newRegistration = new Registration({
    event,
    name,
    email,
    phone,
    registrationDate,
  });
  await newRegistration.save();

  return newRegistration;
};

module.exports = {
  getRegistrationsByEvent,
  createRegistration,
};
