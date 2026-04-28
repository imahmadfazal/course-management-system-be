const express = require("express");
const router = express.Router();
const Attendance = require("../config/attendance");
const { status } = require("express/lib/response");

router.post("/markAttendance", async (req, res) => {
  try {
    const { date, attendance } = req.body;
    const data = attendance.map((item) => ({
      student: item.student,
      date: date,
      status: item.status,
      section: item.section,
      subject: item.subject,
    }));

    await Attendance.insertMany(data);

    res.status(200).json({ message: "Attendance saved successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
