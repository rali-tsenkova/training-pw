export type Status = 'Submitted' | 'In Review' | 'Resolved';

export type ServiceRequest = {
  id: number; 
  title: string; 
  priority: number;
  status: Status; 
  hoursOpen: number;
};

export type ServiceRequestReportLine = {
  slaHours: number;
  isOverdue: boolean;
  request: ServiceRequest;
}