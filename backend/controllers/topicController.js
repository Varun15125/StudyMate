
import Topic from "../models/Topic.js";

// Create a new topic
export const createTopic = async (req, res) => {
  try {
    const { title, subject } = req.body;

    if (!title?.trim() || !subject?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide topic title and subject.",
      });
    }

    const topic = await Topic.create({
      user: req.user.id,
      title: title.trim(),
      subject: subject.trim(),
    });

    res.status(201).json({
      success: true,
      message: "Topic created successfully.",
      topic,
    });
  } catch (error) {
    console.error("Create topic error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create topic.",
    });
  }
};

// Get all topics of logged-in user
export const getTopics = async (req, res) => {
  try {
    const topics = await Topic.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: topics.length,
      topics,
    });
  } catch (error) {
    console.error("Get topics error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve topics.",
    });
  }
};

// Update topic completion status
export const updateTopic = async (req, res) => {
  try {
    const { completed } = req.body;

    if (typeof completed !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid completion status.",
      });
    }

    const topic = await Topic.findOneAndUpdate(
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

    if (!topic) {
      return res.status(404).json({
        success: false,
        message: "Topic not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Topic updated successfully.",
      topic,
    });
  } catch (error) {
    console.error("Update topic error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update topic.",
    });
  }
};

// Delete a topic
export const deleteTopic = async (req, res) => {
  try {
    const topic = await Topic.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!topic) {
      return res.status(404).json({
        success: false,
        message: "Topic not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Topic deleted successfully.",
    });
  } catch (error) {
    console.error("Delete topic error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete topic.",
    });
  }
};
