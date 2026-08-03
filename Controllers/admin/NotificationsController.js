import Notification from "../../Models/Notification.js";

// GET all
  
export const getNotifications = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const notifications = await Notification.find()
      .sort({ createdAt: -1 })  
      .skip(skip)
      .limit(limit);

    const total = await Notification.countDocuments();

    res.json({
      notifications,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD 
export const addNotification = async (req, res) => {
 
  try {
    const { title, message, date, status } = req.body;

    const notification = await Notification.create({
      title,
      message,
      date,
      status
    });

    res.status(201).json({
      success: true,
      notification
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE notification
export const updateNotification = async (req, res) => {
  try {
    const updated = await Notification.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // return updated doc
    );

    if (!updated)
      return res.status(404).json({ message: "Notification not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE notification
export const deleteNotification = async (req, res) => {
  try {
    const deleted = await Notification.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Notification not found" });

    res.json({ message: "Notification deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
