// Dados mockados para o sistema ContFlow

import type { 
  User, Role, Client, Company, Obligation, Document, 
  Invoice, Task, Ticket, Plan, DashboardStats, Notification,
  DocumentType, ObligationTemplate, TaskStatus
} from '@/types';

// Roles
export const mockRoles: Role[] = [
  { id: '1', name: 'admin', display_name: 'Administrador', description: 'Acesso total ao sistema' },
  { id: '2', name: 'accountant', display_name: 'Contador', description: 'Gestão de clientes e obrigações' },
  { id: '3', name: 'fiscal', display_name: 'Fiscal', description: 'Módulo fiscal específico' },
  { id: '4', name: 'dp', display_name: 'Departamento Pessoal', description: 'Folha e obrigações trabalhistas' },
  { id: '5', name: 'financial', display_name: 'Financeiro', description: 'Cobranças e financeiro' },
  { id: '6', name: 'support', display_name: 'Atendimento', description: 'Suporte e comunicação' },
  { id: '7', name: 'client', display_name: 'Cliente', description: 'Acesso ao portal do cliente' },
];

// Users
export const mockUsers: User[] = [
  { 
    id: '1', 
    email: 'admin@contflow.com', 
    name: 'Administrador', 
    phone: '(11) 99999-9999',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    status: 'active',
    email_verified: true,
    last_login_at: new Date().toISOString(),
    created_at: '2024-01-01T00:00:00Z',
    roles: [mockRoles[0]]
  },
  { 
    id: '2', 
    email: 'contador@contflow.com', 
    name: 'Carlos Contador', 
    phone: '(11) 98888-8888',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos',
    status: 'active',
    email_verified: true,
    last_login_at: new Date().toISOString(),
    created_at: '2024-01-01T00:00:00Z',
    roles: [mockRoles[1]]
  },
  { 
    id: '3', 
    email: 'fiscal@contflow.com', 
    name: 'Fernanda Fiscal', 
    phone: '(11) 97777-7777',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fernanda',
    status: 'active',
    email_verified: true,
    last_login_at: new Date().toISOString(),
    created_at: '2024-01-01T00:00:00Z',
    roles: [mockRoles[2]]
  },
  { 
    id: '4', 
    email: 'dp@contflow.com', 
    name: 'Daniela DP', 
    phone: '(11) 96666-6666',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=daniela',
    status: 'active',
    email_verified: true,
    last_login_at: new Date().toISOString(),
    created_at: '2024-01-01T00:00:00Z',
    roles: [mockRoles[3]]
  },
];

// Clients
export const mockClients: Client[] = [
  {
    id: '1',
    type: 'pf',
    name: 'João Silva',
    email: 'joao.silva@email.com',
    phone: '(11) 99999-1111',
    cpf: '123.456.789-00',
    rg: '12.345.678-9',
    address_city: 'São Paulo',
    address_state: 'SP',
    status: 'active',
    assigned_accountant: mockUsers[1],
    created_at: '2024-01-15T00:00:00Z',
    companies_count: 2
  },
  {
    id: '2',
    type: 'pj',
    name: 'Tech Solutions Ltda',
    email: 'contato@techsolutions.com',
    phone: '(11) 99999-2222',
    address_city: 'São Paulo',
    address_state: 'SP',
    status: 'active',
    assigned_accountant: mockUsers[1],
    created_at: '2024-02-01T00:00:00Z',
    companies_count: 1
  },
  {
    id: '3',
    type: 'pf',
    name: 'Maria Oliveira',
    email: 'maria.oliveira@email.com',
    phone: '(11) 99999-3333',
    cpf: '987.654.321-00',
    address_city: 'Rio de Janeiro',
    address_state: 'RJ',
    status: 'onboarding',
    assigned_accountant: mockUsers[1],
    onboarding_started_at: '2024-03-01T00:00:00Z',
    created_at: '2024-03-01T00:00:00Z',
    companies_count: 1
  },
  {
    id: '4',
    type: 'pj',
    name: 'Comércio ABC ME',
    email: 'abc@comercio.com',
    phone: '(11) 99999-4444',
    address_city: 'Campinas',
    address_state: 'SP',
    status: 'active',
    assigned_accountant: mockUsers[1],
    created_at: '2024-01-20T00:00:00Z',
    companies_count: 1
  },
  {
    id: '5',
    type: 'pf',
    name: 'Pedro Santos',
    email: 'pedro.santos@email.com',
    phone: '(11) 99999-5555',
    cpf: '456.789.123-00',
    address_city: 'São Paulo',
    address_state: 'SP',
    status: 'suspended',
    assigned_accountant: mockUsers[1],
    created_at: '2024-02-10T00:00:00Z',
    companies_count: 1
  },
];

// Companies
export const mockCompanies: Company[] = [
  {
    id: '1',
    client_id: '1',
    client: mockClients[0],
    cnpj: '12.345.678/0001-90',
    razao_social: 'Silva Consulting ME',
    nome_fantasia: 'Silva Consulting',
    cnae_principal: '6201500',
    regime_tributario: 'simples_nacional',
    uf: 'SP',
    municipio: 'São Paulo',
    address_city: 'São Paulo',
    address_state: 'SP',
    status: 'active',
    data_abertura: '2020-01-15',
    capital_social: 50000,
    created_at: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    client_id: '1',
    client: mockClients[0],
    cnpj: '12.345.678/0002-71',
    razao_social: 'Silva Tech Ltda',
    nome_fantasia: 'Silva Tech',
    cnae_principal: '6202300',
    regime_tributario: 'lucro_presumido',
    uf: 'SP',
    municipio: 'São Paulo',
    address_city: 'São Paulo',
    address_state: 'SP',
    status: 'active',
    data_abertura: '2022-03-10',
    capital_social: 100000,
    created_at: '2024-01-15T00:00:00Z'
  },
  {
    id: '3',
    client_id: '2',
    client: mockClients[1],
    cnpj: '98.765.432/0001-10',
    razao_social: 'Tech Solutions Ltda',
    nome_fantasia: 'Tech Solutions',
    cnae_principal: '6201500',
    regime_tributario: 'lucro_real',
    uf: 'SP',
    municipio: 'São Paulo',
    address_city: 'São Paulo',
    address_state: 'SP',
    status: 'active',
    data_abertura: '2019-05-20',
    capital_social: 500000,
    created_at: '2024-02-01T00:00:00Z'
  },
  {
    id: '4',
    client_id: '3',
    client: mockClients[2],
    cnpj: '11.222.333/0001-44',
    razao_social: 'Oliveira Services MEI',
    nome_fantasia: 'Oliveira Services',
    cnae_principal: '6201500',
    regime_tributario: 'mei',
    uf: 'RJ',
    municipio: 'Rio de Janeiro',
    address_city: 'Rio de Janeiro',
    address_state: 'RJ',
    status: 'onboarding',
    data_abertura: '2024-03-01',
    capital_social: 1000,
    created_at: '2024-03-01T00:00:00Z'
  },
  {
    id: '5',
    client_id: '4',
    client: mockClients[3],
    cnpj: '55.666.777/0001-88',
    razao_social: 'Comércio ABC ME',
    nome_fantasia: 'ABC Comércio',
    cnae_principal: '4713001',
    regime_tributario: 'simples_nacional',
    uf: 'SP',
    municipio: 'Campinas',
    address_city: 'Campinas',
    address_state: 'SP',
    status: 'active',
    data_abertura: '2021-08-15',
    capital_social: 30000,
    created_at: '2024-01-20T00:00:00Z'
  },
];

// Obligation Templates
export const mockObligationTemplates: ObligationTemplate[] = [
  { id: '1', code: 'DAS', name: 'DAS - Simples Nacional', description: 'Declaração e recolhimento do Simples Nacional', frequency: 'monthly', due_day: 20, authority: 'Receita Federal' },
  { id: '2', code: 'DCTFWeb', name: 'DCTFWeb', description: 'Declaração de Débitos e Créditos Tributários Federais', frequency: 'monthly', due_day: 15, authority: 'Receita Federal' },
  { id: '3', code: 'EFD', name: 'EFD Contribuições', description: 'Escrituração Fiscal Digital de Contribuições', frequency: 'monthly', authority: 'Receita Federal' },
  { id: '4', code: 'GFIP', name: 'GFIP/SEFIP', description: 'Guia de recolhimento do FGTS', frequency: 'monthly', due_day: 7, authority: 'Caixa Econômica' },
  { id: '5', code: 'DIRF', name: 'DIRF', description: 'Declaração do Imposto de Renda Retido na Fonte', frequency: 'annual', authority: 'Receita Federal' },
  { id: '6', code: 'ECD', name: 'ECD', description: 'Escrituração Contábil Digital', frequency: 'annual', authority: 'Receita Federal' },
];

// Obligations
export const mockObligations: Obligation[] = [
  {
    id: '1',
    template: mockObligationTemplates[0],
    company: mockCompanies[0],
    competence: '2026-03-01',
    due_date: '2026-03-20',
    status: 'pending',
    priority: 'high',
    assigned_to: mockUsers[1],
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '2',
    template: mockObligationTemplates[1],
    company: mockCompanies[2],
    competence: '2026-03-01',
    due_date: '2026-03-15',
    status: 'in_progress',
    priority: 'urgent',
    assigned_to: mockUsers[2],
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '3',
    template: mockObligationTemplates[0],
    company: mockCompanies[1],
    competence: '2026-02-01',
    due_date: '2026-02-20',
    status: 'late',
    priority: 'urgent',
    assigned_to: mockUsers[1],
    created_at: '2026-02-01T00:00:00Z'
  },
  {
    id: '4',
    template: mockObligationTemplates[2],
    company: mockCompanies[2],
    competence: '2026-03-01',
    due_date: '2026-03-25',
    status: 'waiting_docs',
    priority: 'normal',
    assigned_to: mockUsers[2],
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '5',
    template: mockObligationTemplates[3],
    company: mockCompanies[0],
    competence: '2026-03-01',
    due_date: '2026-03-07',
    status: 'delivered',
    priority: 'normal',
    assigned_to: mockUsers[3],
    protocol_number: '20260301123456',
    protocol_date: '2026-03-05T10:30:00Z',
    delivered_at: '2026-03-05T10:30:00Z',
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '6',
    template: mockObligationTemplates[0],
    company: mockCompanies[4],
    competence: '2026-03-01',
    due_date: '2026-03-20',
    status: 'pending',
    priority: 'normal',
    assigned_to: mockUsers[1],
    created_at: '2026-03-01T00:00:00Z'
  },
];

// Document Types
export const mockDocumentTypes: DocumentType[] = [
  { id: '1', name: 'Nota Fiscal', description: 'Notas fiscais de entrada e saída', category: 'fiscal', accepted_extensions: ['pdf', 'xml'] },
  { id: '2', name: 'Extrato Bancário', description: 'Extratos de conta corrente', category: 'contabil', accepted_extensions: ['pdf', 'ofx', 'csv'] },
  { id: '3', name: 'Folha de Pagamento', description: 'Folhas e relatórios de DP', category: 'trabalhista', accepted_extensions: ['pdf'] },
  { id: '4', name: 'Guia DAS', description: 'Guias de recolhimento DAS', category: 'fiscal', accepted_extensions: ['pdf'] },
  { id: '5', name: 'Contrato Social', description: 'Contrato social e alterações', category: 'geral', accepted_extensions: ['pdf'] },
  { id: '6', name: 'Comprovante de Pagamento', description: 'Comprovantes diversos', category: 'geral', accepted_extensions: ['pdf', 'jpg', 'png'] },
];

// Documents
export const mockDocuments: Document[] = [
  {
    id: '1',
    type: mockDocumentTypes[0],
    client: mockClients[0],
    company: mockCompanies[0],
    competence: '2026-03-01',
    title: 'NF-e Março 2026',
    file_name: 'nfe_marco_2026.pdf',
    file_size: 1024000,
    file_url: '/docs/nfe_marco_2026.pdf',
    status: 'approved',
    uploaded_by: mockUsers[0],
    uploaded_at: '2026-03-05T10:00:00Z',
    validated_by: mockUsers[1],
    validated_at: '2026-03-05T14:00:00Z',
    tags: ['fiscal', 'nfe']
  },
  {
    id: '2',
    type_id: '2',
    type: mockDocumentTypes[1],
    client: mockClients[1],
    company: mockCompanies[2],
    competence: '2026-03-01',
    title: 'Extrato Bancário Março',
    file_name: 'extrato_marco.pdf',
    file_size: 512000,
    file_url: '/docs/extrato_marco.pdf',
    status: 'validating',
    uploaded_by: mockUsers[1],
    uploaded_at: '2026-03-04T09:00:00Z',
    tags: ['banco', 'contabil']
  },
  {
    id: '3',
    type_id: '4',
    type: mockDocumentTypes[3],
    client: mockClients[0],
    company: mockCompanies[0],
    competence: '2026-02-01',
    title: 'Guia DAS Fevereiro',
    file_name: 'das_fev.pdf',
    file_size: 256000,
    file_url: '/docs/das_fev.pdf',
    status: 'approved',
    uploaded_by: mockUsers[1],
    uploaded_at: '2026-02-15T11:00:00Z',
    validated_by: mockUsers[1],
    validated_at: '2026-02-15T11:30:00Z',
    tags: ['das', 'guia']
  },
  {
    id: '4',
    type_id: '6',
    type: mockDocumentTypes[5],
    client: mockClients[2],
    company: mockCompanies[3],
    competence: '2026-03-01',
    title: 'Comprovante de Pagamento',
    file_name: 'comprovante.pdf',
    file_size: 128000,
    file_url: '/docs/comprovante.pdf',
    status: 'rejected',
    uploaded_by: mockUsers[2],
    uploaded_at: '2026-03-03T16:00:00Z',
    validated_by: mockUsers[1],
    validated_at: '2026-03-04T10:00:00Z',
    rejection_reason: 'Documento ilegível, favor reenviar',
    tags: ['pagamento']
  },
];

// Plans
export const mockPlans: Plan[] = [
  { 
    id: '1', 
    name: 'Starter', 
    description: 'Ideal para escritórios iniciantes', 
    monthly_fee: 297.00, 
    annual_fee: 2970.00,
    services_included: ['Gestão de até 20 clientes', 'Obrigações básicas', 'Portal do cliente'], 
    max_obligations: 100, 
    max_users: 3 
  },
  { 
    id: '2', 
    name: 'Professional', 
    description: 'Para escritórios em crescimento', 
    monthly_fee: 597.00, 
    annual_fee: 5970.00,
    services_included: ['Gestão de até 100 clientes', 'Todas as obrigações', 'Portal do cliente', 'Relatórios avançados', 'API access'], 
    max_obligations: 500, 
    max_users: 10 
  },
  { 
    id: '3', 
    name: 'Enterprise', 
    description: 'Para grandes escritórios', 
    monthly_fee: 1297.00, 
    annual_fee: 12970.00,
    services_included: ['Clientes ilimitados', 'Todas as funcionalidades', 'Suporte prioritário', 'Customizações'], 
  },
];

// Invoices
export const mockInvoices: Invoice[] = [
  {
    id: '1',
    client: mockClients[0],
    company: mockCompanies[0],
    invoice_number: 'NF-2026-001',
    description: 'Mensalidade Março 2026',
    reference_month: '2026-03-01',
    due_date: '2026-03-10',
    amount: 297.00,
    total_amount: 297.00,
    status: 'paid',
    payment_method: 'boleto',
    payment_date: '2026-03-08',
    payment_amount: 297.00,
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '2',
    client: mockClients[1],
    company: mockCompanies[2],
    invoice_number: 'NF-2026-002',
    description: 'Mensalidade Março 2026',
    reference_month: '2026-03-01',
    due_date: '2026-03-10',
    amount: 597.00,
    total_amount: 597.00,
    status: 'open',
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '3',
    client: mockClients[3],
    company: mockCompanies[4],
    invoice_number: 'NF-2026-003',
    description: 'Mensalidade Março 2026',
    reference_month: '2026-03-01',
    due_date: '2026-03-10',
    amount: 297.00,
    total_amount: 297.00,
    status: 'overdue',
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '4',
    client: mockClients[2],
    company: mockCompanies[3],
    invoice_number: 'NF-2026-004',
    description: 'Serviço de Abertura MEI',
    reference_month: '2026-03-01',
    due_date: '2026-03-15',
    amount: 150.00,
    total_amount: 150.00,
    status: 'open',
    created_at: '2026-03-01T00:00:00Z'
  },
];

// Contracts
export const mockContracts = [
  {
    id: '1',
    client: mockClients[0],
    company: mockCompanies[0],
    plan: mockPlans[0],
    monthly_fee: 297.00,
    start_date: '2024-01-15',
    billing_day: 10,
    is_active: true,
  },
  {
    id: '2',
    client: mockClients[1],
    company: mockCompanies[2],
    plan: mockPlans[1],
    monthly_fee: 597.00,
    start_date: '2024-02-01',
    billing_day: 10,
    is_active: true,
  },
  {
    id: '3',
    client: mockClients[3],
    company: mockCompanies[4],
    plan: mockPlans[0],
    monthly_fee: 297.00,
    start_date: '2024-01-20',
    billing_day: 10,
    is_active: true,
  },
];

// Task Status
export const mockTaskStatus: TaskStatus[] = [
  { id: '1', name: 'backlog', display_name: 'Backlog', color: '#94A3B8', order_index: 1 },
  { id: '2', name: 'todo', display_name: 'A Fazer', color: '#3B82F6', order_index: 2 },
  { id: '3', name: 'in_progress', display_name: 'Em Andamento', color: '#F59E0B', order_index: 3 },
  { id: '4', name: 'review', display_name: 'Em Revisão', color: '#8B5CF6', order_index: 4 },
  { id: '5', name: 'done', display_name: 'Concluído', color: '#10B981', order_index: 5 },
];

// Tasks
export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Apurar DAS Silva Consulting',
    description: 'Realizar apuração do DAS do mês de março',
    status: mockTaskStatus[2],
    priority: 'high',
    department: 'fiscal',
    client: mockClients[0],
    company: mockCompanies[0],
    assigned_to: mockUsers[2],
    due_date: '2026-03-18',
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '2',
    title: 'Revisar documentos Tech Solutions',
    description: 'Validar documentos enviados pelo cliente',
    status: mockTaskStatus[1],
    priority: 'normal',
    department: 'contabil',
    client: mockClients[1],
    company: mockCompanies[2],
    assigned_to: mockUsers[1],
    due_date: '2026-03-10',
    created_at: '2026-03-05T00:00:00Z'
  },
  {
    id: '3',
    title: 'Folha de pagamento ABC',
    description: 'Processar folha de pagamento do mês',
    status: mockTaskStatus[3],
    priority: 'urgent',
    department: 'dp',
    client: mockClients[3],
    company: mockCompanies[4],
    assigned_to: mockUsers[3],
    due_date: '2026-03-05',
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '4',
    title: 'Onboarding Oliveira Services',
    description: 'Completar checklist de onboarding',
    status: mockTaskStatus[1],
    priority: 'normal',
    department: 'legalizacao',
    client: mockClients[2],
    company: mockCompanies[3],
    assigned_to: mockUsers[1],
    due_date: '2026-03-15',
    created_at: '2026-03-01T00:00:00Z'
  },
  {
    id: '5',
    title: 'Enviar cobranças pendentes',
    description: 'Enviar lembretes de cobrança',
    status: mockTaskStatus[4],
    priority: 'low',
    department: 'financeiro',
    assigned_to: mockUsers[0],
    due_date: '2026-03-06',
    created_at: '2026-03-05T00:00:00Z'
  },
];

// Tickets
export const mockTickets: Ticket[] = [
  {
    id: '1',
    ticket_number: 'TKT-2026-001',
    client: mockClients[0],
    company: mockCompanies[0],
    title: 'Dúvida sobre DAS',
    description: 'Preciso de esclarecimentos sobre o valor do DAS deste mês',
    category: 'duvida',
    priority: 'normal',
    status: 'open',
    assigned_to: mockUsers[2],
    opened_at: '2026-03-05T09:00:00Z'
  },
  {
    id: '2',
    ticket_number: 'TKT-2026-002',
    client: mockClients[1],
    company: mockCompanies[2],
    title: 'Solicitação de alteração contratual',
    description: 'Preciso alterar o endereço da empresa',
    category: 'solicitacao',
    priority: 'high',
    status: 'in_progress',
    assigned_to: mockUsers[1],
    opened_at: '2026-03-04T14:00:00Z'
  },
  {
    id: '3',
    ticket_number: 'TKT-2026-003',
    client: mockClients[2],
    company: mockCompanies[3],
    title: 'Documento rejeitado',
    description: 'Por que meu documento foi rejeitado?',
    category: 'duvida',
    priority: 'normal',
    status: 'waiting_client',
    assigned_to: mockUsers[1],
    opened_at: '2026-03-03T16:00:00Z'
  },
];

// Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  obligations_today: 3,
  obligations_overdue: 1,
  documents_pending: 5,
  monthly_revenue: 45600.00,
  clients_total: 45,
  clients_active: 42
};

// Notifications
export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'obligation_due',
    title: 'Obrigação vencendo hoje',
    message: 'DCTFWeb da Tech Solutions vence hoje',
    is_read: false,
    created_at: '2026-03-05T08:00:00Z'
  },
  {
    id: '2',
    type: 'document_received',
    title: 'Novo documento recebido',
    message: 'Tech Solutions enviou um novo documento',
    is_read: false,
    created_at: '2026-03-04T16:00:00Z'
  },
  {
    id: '3',
    type: 'payment_received',
    title: 'Pagamento recebido',
    message: 'Pagamento de R$ 297,00 recebido de João Silva',
    is_read: true,
    created_at: '2026-03-04T10:00:00Z'
  },
  {
    id: '4',
    type: 'ticket_opened',
    title: 'Novo chamado',
    message: 'Novo chamado aberto por Maria Oliveira',
    is_read: false,
    created_at: '2026-03-03T14:00:00Z'
  },
];

// Chart Data
export const mockObligationsChartData = [
  { name: 'Out', value: 145, delivered: 140, late: 5 },
  { name: 'Nov', value: 152, delivered: 148, late: 4 },
  { name: 'Dez', value: 138, delivered: 135, late: 3 },
  { name: 'Jan', value: 160, delivered: 155, late: 5 },
  { name: 'Fev', value: 155, delivered: 150, late: 5 },
  { name: 'Mar', value: 148, delivered: 142, late: 6 },
];

export const mockRegimeChartData = [
  { name: 'MEI', value: 15, color: '#00C853' },
  { name: 'Simples', value: 35, color: '#0066FF' },
  { name: 'Presumido', value: 8, color: '#FF6B00' },
  { name: 'Real', value: 5, color: '#8B5CF6' },
];

export const mockRevenueChartData = [
  { name: 'Out', value: 38500 },
  { name: 'Nov', value: 41200 },
  { name: 'Dez', value: 39800 },
  { name: 'Jan', value: 42300 },
  { name: 'Fev', value: 44100 },
  { name: 'Mar', value: 45600 },
];
