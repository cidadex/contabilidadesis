import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('pt-BR');
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleString('pt-BR');
}

export function formatCNPJ(cnpj: string): string {
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
}

export function formatCPF(cpf: string): string {
  return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
}

export function formatPhone(phone: string): string {
  return phone.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'active': 'bg-green-100 text-green-800',
    'inactive': 'bg-gray-100 text-gray-800',
    'suspended': 'bg-red-100 text-red-800',
    'onboarding': 'bg-blue-100 text-blue-800',
    'closed': 'bg-gray-100 text-gray-800',
    'pending': 'bg-gray-100 text-gray-800',
    'in_progress': 'bg-blue-100 text-blue-800',
    'waiting_docs': 'bg-yellow-100 text-yellow-800',
    'submitted': 'bg-purple-100 text-purple-800',
    'delivered': 'bg-green-100 text-green-800',
    'late': 'bg-red-100 text-red-800',
    'cancelled': 'bg-gray-100 text-gray-800',
    'open': 'bg-blue-100 text-blue-800',
    'paid': 'bg-green-100 text-green-800',
    'overdue': 'bg-red-100 text-red-800',
    'received': 'bg-blue-100 text-blue-800',
    'validating': 'bg-yellow-100 text-yellow-800',
    'approved': 'bg-green-100 text-green-800',
    'rejected': 'bg-red-100 text-red-800',
    'low': 'bg-green-100 text-green-800',
    'normal': 'bg-blue-100 text-blue-800',
    'high': 'bg-orange-100 text-orange-800',
    'urgent': 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    'active': 'Ativo',
    'inactive': 'Inativo',
    'suspended': 'Suspenso',
    'onboarding': 'Onboarding',
    'closed': 'Encerrado',
    'pending': 'Pendente',
    'in_progress': 'Em Andamento',
    'waiting_docs': 'Aguardando Docs',
    'submitted': 'Enviado',
    'delivered': 'Entregue',
    'late': 'Atrasado',
    'cancelled': 'Cancelado',
    'open': 'Em Aberto',
    'paid': 'Pago',
    'overdue': 'Vencido',
    'received': 'Recebido',
    'validating': 'Validando',
    'approved': 'Aprovado',
    'rejected': 'Rejeitado',
    'low': 'Baixa',
    'normal': 'Normal',
    'high': 'Alta',
    'urgent': 'Urgente',
    'mei': 'MEI',
    'simples_nacional': 'Simples Nacional',
    'lucro_presumido': 'Lucro Presumido',
    'lucro_real': 'Lucro Real',
  };
  return labels[status] || status;
}

export function getRegimeColor(regime: string): string {
  const colors: Record<string, string> = {
    'mei': 'bg-green-100 text-green-800',
    'simples_nacional': 'bg-blue-100 text-blue-800',
    'lucro_presumido': 'bg-orange-100 text-orange-800',
    'lucro_real': 'bg-purple-100 text-purple-800',
  };
  return colors[regime] || 'bg-gray-100 text-gray-800';
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}
