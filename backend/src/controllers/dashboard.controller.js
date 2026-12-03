import * as dashboardService from "../services/dashboard.service.js";

export const getStudentDashboard = async (req, res, next) => {
  try {
    const dashboard = await dashboardService.getStudentDashboard(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Student dashboard fetched successfully",
      data: dashboard,
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminDashboard = async (req, res, next) => {
  try {
    const dashboard = await dashboardService.getAdminDashboard();

    return res.status(200).json({
      success: true,
      message: "Admin dashboard fetched successfully",
      data: dashboard,
    });
  } catch (error) {
    next(error);
  }
};
