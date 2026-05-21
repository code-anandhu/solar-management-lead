const express =
  require("express");

const router =
  express.Router();

const {

  createLead,
  getLeads,
  updateLead,
  deleteLead,

} = require(
  "../controllers/leadController"
);

// CREATE

router.post(
  "/",
  createLead
);

// GET ALL LEADS

router.get(
  "/",
  getLeads
);

// UPDATE LEAD

router.put(
  "/:id",
  updateLead
);

// DELETE LEAD

router.delete(
  "/:id",
  deleteLead
);

module.exports =
  router;