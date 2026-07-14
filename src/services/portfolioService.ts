import { projectRepository, CaseStudyDetail } from '../repositories/projectRepository';

export class PortfolioService {
  public getFilteredCasedStudies(category: string): CaseStudyDetail[] {
    return projectRepository.getProjectsByCategory(category);
  }

  public fetchCaseStudyDetails(title: string): CaseStudyDetail | undefined {
    return projectRepository.getProjectByTitle(title);
  }

  public getHighlightStatistics(): { title: string; value: string; label: string }[] {
    const all = projectRepository.getAllProjects();
    return all.map(p => ({
      title: p.title,
      value: p.metric,
      label: p.metricLabel
    }));
  }
}

export const portfolioService = new PortfolioService();
