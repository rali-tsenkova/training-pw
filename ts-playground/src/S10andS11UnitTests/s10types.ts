export type Status = 'Submitted' | 'In Review' | 'Resolved';

export type ServiceRequest = {
  id: number; 
  title: string; 
  priority: number;
  status: Status; 
  hoursOpen: number;
  category: string;
};

export type ServiceRequestReportLine = {
  slaHours: number;
  isOverdue: boolean;
  request: ServiceRequest;
}

export type CategoryStats = {
  category: string;
  count: number;
  avgHoursOpen: number;
};