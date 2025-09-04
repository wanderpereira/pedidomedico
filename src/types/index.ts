export interface MedicalRequest {
  id: string;
  beneficiaryName: string;
  beneficiaryType: 'local' | 'intercambio';
  cardNumber: string;
  request: string;
  procedure: string;
  returnDate: string;
  responsible: string;
  serviceArea: string;
  createdAt: string;
  status: 'pending' | 'completed' | 'cancelled';
  traceability?: TraceabilityRecord[];
}

export interface TraceabilityRecord {
  id: string;
  attendant: string;
  serviceArea: string;
  observation: string;
  createdAt: string;
}

export interface FormData {
  beneficiaryName: string;
  beneficiaryType: 'local' | 'intercambio';
  cardNumber: string;
  request: string;
  procedure: string;
  returnDate: string;
  responsible: string;
  serviceArea: string;
}

