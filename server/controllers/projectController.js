import { projectService } from '../services/projectService.js';

export const projectController = {
  /**
   * GET /api/projects
   * Returns the list of featured projects.
   */
  getProjects: async (req, res) => {
    try {
      const projects = projectService.getAllProjects();
      return res.status(200).json({
        success: true,
        data: projects,
        count: projects.length,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch projects',
      });
    }
  },
};
