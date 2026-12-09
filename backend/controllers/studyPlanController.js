
import StudyPlan from "../models/StudyPlan.js";

// Create a study plan with multiple tasks
export const createStudyPlan = async (req, res) => {
  try {
    const { title, tasks, date, duration } = req.body;

    if (!title?.trim() || !date || !duration) {
      return res.status(400).json({
        success: false,
        message: "Please provide title, date and duration.",
      });
    }

    if (!Array.isArray(tasks) || tasks.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please add at least one task.",
      });
    }

    const validTasks = tasks.every(
      (task) =>
        task.subject?.trim() &&
        task.title?.trim()
    );

    if (!validTasks) {
      return res.status(400).json({
        success: false,
        message: "Every task must have a subject and title.",
      });
    }

    const studyPlan = await StudyPlan.create({
      user: req.user.id,
      title: title.trim(),
      tasks: tasks.map((task) => ({
        subject: task.subject.trim(),
        title: task.title.trim(),
      })),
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

// Update individual task completion
export const updateStudyTask = async (req, res) => {
  try {
    const { completed } = req.body;
    const { id, taskId } = req.params;

    if (typeof completed !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid completion status.",
      });
    }

    const studyPlan = await StudyPlan.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found.",
      });
    }

    const task = studyPlan.tasks.id(taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Study task not found.",
      });
    }

    task.completed = completed;

    // Complete the plan when all tasks are completed
    studyPlan.completed =
      studyPlan.tasks.length > 0 &&
      studyPlan.tasks.every((item) => item.completed);

    await studyPlan.save();

    res.status(200).json({
      success: true,
      message: "Study task updated successfully.",
      studyPlan,
    });
  } catch (error) {
    console.error("Update study task error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update study task.",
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
