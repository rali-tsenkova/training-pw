import { ServiceRequest, ServiceRequestReportLine, CategoryStats } from "./s10types";
import { slaHours, isOverdue } from "./s10sla";

export function buildReport(validRequests: ServiceRequest[]) {
     let serviceRequestReport: ServiceRequestReportLine[] = [];
    
      for(let i = 0; i < validRequests.length; i ++) {
        let sla: number;
        let overdue: boolean;

        sla = slaHours(validRequests[i]?.priority as number)
        overdue = isOverdue(validRequests[i] as ServiceRequest)
        
        serviceRequestReport.push({slaHours: sla, isOverdue: overdue, request: validRequests[i] as ServiceRequest})
      }

      return serviceRequestReport;
}

// Add a second report: requests per category with the average hours open
export function buildCategoryStatistic(validRequests : ServiceRequest[]): CategoryStats[] {
  const grouped = validRequests.reduce<
  Record<string, { count: number; totalHours: number }>
  >((acc, validRequest) => {
    const categoryStats = acc[validRequest.category];

    if (!categoryStats) {
      acc[validRequest.category] = {
        count: 0,
        totalHours: 0,
      };
    }

    acc[validRequest.category]!.count++;
    acc[validRequest.category]!.totalHours += validRequest.hoursOpen;

    return acc;
  }, {});

  return Object.entries(grouped).map(([category, stats]) => ({
    category,
    count: stats.count,
    avgHoursOpen: Number(
      (stats.totalHours / stats.count).toFixed(2)
    ),
  }));
}