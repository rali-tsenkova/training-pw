import { ServiceRequest, ServiceRequestReportLine } from "./s10types";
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