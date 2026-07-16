export interface StatusBreakdown {
  status: string;
  count: number;
}

export interface StaleApplication {
  id: string;
  companyName: string;
  position: string;
  currentStatus: string;
  daysSinceLastUpdate: number;
}

export interface LastApplication {
  id: string;
  companyName: string;
  position: string;
  currentStatus: string;
  appliedAt: string;
}

export interface UpcomingInterview {
  id: string;
  jobApplicationId: string;
  companyName: string;
  position: string;
  type: string;
  scheduledAt: string;
}

export interface DashboardData {
  totalApplications: number;
  applicationsThisMonth: number;
  statusBreakdownThisMonth: StatusBreakdown[];
  staleApplications: StaleApplication[];
  lastApplication: LastApplication | null;
  upcomingInterviews: UpcomingInterview[];
}