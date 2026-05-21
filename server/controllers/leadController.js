const Lead =
  require("../models/Lead");

// CREATE

const createLead =
  async (req, res) => {

  try {

    const lead =
      await Lead.create(
        req.body
      );

    res.status(201).json(
      lead
    );

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Create Failed",
    });
  }
};

// GET

const getLeads =
  async (req, res) => {

  try {

    const leads =
      await Lead.find()
      .sort({
        createdAt: -1,
      });

    res.json(leads);

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Fetch Failed",
    });
  }
};

// UPDATE

const updateLead =
  async (req, res) => {

  try {

    const updatedLead =
      await Lead.findByIdAndUpdate(

        req.params.id,

        req.body,

        { new: true }

      );

    res.json(
      updatedLead
    );

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Update Failed",
    });
  }
};

// DELETE

const deleteLead =
  async (req, res) => {

  try {

    await Lead.findByIdAndDelete(
      req.params.id
    );

    res.json({

      message:
        "Lead Deleted",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Delete Failed",
    });
  }
};

module.exports = {

  createLead,
  getLeads,
  updateLead,
  deleteLead,
};