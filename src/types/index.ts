// Tipos do Sistema ContFlow

// Enums
export type UserStatus = 'active' | 'inactive' | 'suspended';
export type ClientStatus = 'active' | 'onboarding' | 'suspended' | 'closed';
export type CompanyStatus = 'active' | 'onboarding' | 'suspended' | 'closed';
export type RegimeTributario = 'mei' | 'simples_nacional' | 'lucro_presumido' | 'lucro_real';
export type ObligationStatus = 'pending' | 'in_progress' | 'waiting_docs' | 'submitted' | 'delivered' | 'late' | 'cancelled';
export type DocumentStatus = 'received' | 'validating' | 'approved' | 'rejected';
export type InvoiceStatus = 'open' | 'paid' | 'overdue' | 'cancelled' | 'negotiated';
export type TaskPriority = 'low' | 'normal' | 'high' | 'urgent';
export type TicketStatus = 'open' | 'in_progress' | 'waiting_client' | 'resolved' | 'closed';
export type PaymentMethod = 'boleto' | 'pix' | 'transfer' | 'credit_card' | 'cash';

// User
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar_url?: string;
  status: UserStatus;
  email_verified: boolean;
  last_login_at?: string;
  created_at: string;
  roles: Role[];
}

export interface Role {
  id: string;
  name: string;
  display_name: string;
  description?: string;
}

// Client
export interface Client {
  id: string;
  type: 'pf' | 'pj';
  name: string;
  email?: string;
  phone?: string;
  cpf?: string;
  rg?: string;
  birth_date?: string;
  address_street?: string;
  address_number?: string;
  address_city?: string;
  address_state?: string;
  address_zip?: string;
  status: ClientStatus;
  assigned_accountant?: User;
  onboarding_started_at?: string;
  onboarding_completed_at?: string;
  notes?: string;
  created_at: string;
  companies_count?: number;
}

// Company
export interface Company {
  id: string;
  client_id: string;
  client?: Client;
  cnpj: string;
  razao_social: string;
  nome_fantasia?: string;
  cnae_principal?: string;
  regime_tributario: RegimeTributario;
  uf: string;
  municipio: string;
  inscricao_estadual?: string;
  inscricao_municipal?: string;
  address_street?: string;
  address_number?: string;
  address_city?: string;
  address_state?: string;
  address_zip?: string;
  status: CompanyStatus;
  data_abertura?: string;
  capital_social?: number;
  created_at: string;
}

// Obligation
export interface ObligationTemplate {
  id: string;
  code: string;
  name: string;
  description?: string;
  frequency: 'monthly' | 'quarterly' | 'annual' | 'occasional';
  due_day?: number;
  authority?: string;
}

export interface Obligation {
  id: string;
  template?: ObligationTemplate;
  company?: Company;
  competence: string;
  due_date: string;
  status: ObligationStatus;
  priority: TaskPriority;
  assigned_to?: User;
  description?: string;
  protocol_number?: string;
  protocol_date?: string;
  delivered_at?: string;
  notes?: string;
  created_at: string;
}

// Document
export interface DocumentType {
  id: string;
  name: string;
  description?: string;
  category: string;
  accepted_extensions: string[];
}

export interface Document {
  id: string;
  type_id?: string;
  type?: DocumentType;
  client?: Client;
  company?: Company;
  competence?: string;
  title: string;
  description?: string;
  file_name?: string;
  file_size?: number;
  file_url: string;
  status: DocumentStatus;
  uploaded_by?: User;
  uploaded_at: string;
  validated_by?: User;
  validated_at?: string;
  rejection_reason?: string;
  tags?: string[];
}

// Financial
export interface Plan {
  id: string;
  name: string;
  description?: string;
  monthly_fee: number;
  annual_fee?: number;
  services_included: string[];
  max_obligations?: number;
  max_users?: number;
}

export interface Contract {
  id: string;
  client?: Client;
  company?: Company;
  plan?: Plan;
  monthly_fee: number;
  start_date: string;
  billing_day: number;
  is_active: boolean;
}

export interface Invoice {
  id: string;
  contract?: Contract;
  client?: Client;
  company?: Company;
  invoice_number?: string;
  description: string;
  reference_month?: string;
  due_date: string;
  amount: number;
  total_amount: number;
  status: InvoiceStatus;
  payment_method?: PaymentMethod;
  payment_date?: string;
  payment_amount?: number;
  created_at: string;
}

// Task
export interface TaskStatus {
  id: string;
  name: string;
  display_name?: string;
  color?: string;
  order_index: number;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status?: TaskStatus;
  priority: TaskPriority;
  department?: string;
  client?: Client;
  company?: Company;
  obligation?: Obligation;
  assigned_to?: User;
  due_date?: string;
  created_at: string;
}

// Ticket
export interface Ticket {
  id: string;
  ticket_number: string;
  client?: Client;
  company?: Company;
  title: string;
  description?: string;
  category?: string;
  priority: TaskPriority;
  status: TicketStatus;
  assigned_to?: User;
  opened_at: string;
  resolved_at?: string;
}

// Dashboard
export interface DashboardStats {
  obligations_today: number;
  obligations_overdue: number;
  documents_pending: number;
  monthly_revenue: number;
  clients_total: number;
  clients_active: number;
}

export interface ChartData {
  name: string;
  value: number;
  label?: string;
}

// Notification
export interface Notification {
  id: string;
  type: string;
  title: string;
  message?: string;
  is_read: boolean;
  created_at: string;
}

// Auth
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  hasPermission: (module: string, action: string) => boolean;
}
