
import StudyPlan from "../models/StudyPlan.js";

// Create a study plan
export const createStudyPlan = async (req, res) => {
  try {
    const { title, subject, date, duration } = req.body;

    if (!title?.trim() || !subject?.trim() || !date || !duration) {
      return res.status(400).json({
        success: false,
        message: "Please provide title, subject, date and duration.",
      });
    }

    const studyPlan = await StudyPlan.create({
      user: req.user.id,
      title: title.trim(),
      subject: subject.trim(),
      date,
      duration: Number(duration),
    });

    res.status(201).json({
      success: true,
      message: "Study plan created successfully.",
      studyPlan,
    });
  } catch (error) {
    console.error("Create study plan error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create study plan.",
    });
  }
};

// Get all study plans of logged-in user
export const getStudyPlans = async (req, res) => {
  try {
    const studyPlans = await StudyPlan.find({
      user: req.user.id,
    }).sort({ date: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: studyPlans.length,
      studyPlans,
    });
  } catch (error) {
    console.error("Get study plans error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve study plans.",
    });
  }
};

// Update study plan completion status
export const updateStudyPlan = async (req, res) => {
  try {
    const { completed } = req.body;

    if (typeof completed !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid completion status.",
      });
    }

    const studyPlan = await StudyPlan.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        completed,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Study plan updated successfully.",
      studyPlan,
    });
  } catch (error) {
    console.error("Update study plan error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update study plan.",
    });
  }
};

// Delete a study plan
export const deleteStudyPlan = async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Study plan deleted successfully.",
    });
  } catch (error) {
    console.error("Delete study plan error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete study plan.",
    });
  }
};
