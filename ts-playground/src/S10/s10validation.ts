import { ServiceRequest, Status } from "./s10types";


export function toRequest(value: unknown): ServiceRequest {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('Must be an object' + value);
  }
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'number') {
    throw new Error(`${v.id} - Must be a number`);
  }
  if (typeof v.title !== 'string' || v.title.length < 5) {
    throw new Error('At least 5 characters');
  }
   if (typeof v.priority !== 'number' || v.priority < 1 || v.priority > 5) {
    throw new Error('Priority not in range 1-5.');
  }
  if (v.status != 'Submitted' && v.status != 'In Review' && v.status !=  'Resolved') {
    throw new Error('Status is not within expected values.');
  }
    if (typeof v.hoursOpen !== 'number' || v.hoursOpen < 0) {
    throw new Error('Cannot have negative hours open.');
  }

  return v as ServiceRequest;
}

export function validateAll(data: unknown[]) {

  const validRequests: ServiceRequest[] = [];
  const invalidRequests: unknown[] = [];

  if (!Array.isArray(data)){
    throw new Error('Input must be an array');
  }

  for(let i = 0; i < data.length; i ++) {
    try {
      validRequests.push(toRequest(data[i]));
    } catch(e) {
      invalidRequests.push(data[i]);
    }
  }

  return {valid: validRequests, invalid: invalidRequests}
}