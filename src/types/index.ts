// Varity data types — auto-generated

export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  client_id: string;
  amount: number;
  status: string;
  created_at: string;
  createdAt: string;
  updatedAt: string;
}
