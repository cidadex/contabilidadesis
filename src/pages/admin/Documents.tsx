import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockDocuments, mockDocumentTypes } from '@/data/mock';
import { 
  Search, 
  Upload, 
  Filter, 
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Eye,
  Folder,
  Inbox,
  FileCheck,
  AlertTriangle
} from 'lucide-react';
import { getStatusColor, getStatusLabel, formatDate } from '@/lib/utils';

interface DocumentsProps {
  onMenuClick: () => void;
}

export function Documents({ onMenuClick }: DocumentsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredDocuments = mockDocuments.filter(doc => {
    const matchesSearch = 
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.client?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    const matchesType = typeFilter === 'all' || doc.type?.id === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const inboxDocuments = filteredDocuments.filter(d => d.status === 'received');
  const validatingDocuments = filteredDocuments.filter(d => d.status === 'validating');
  const approvedDocuments = filteredDocuments.filter(d => d.status === 'approved');
  const rejectedDocuments = filteredDocuments.filter(d => d.status === 'rejected');

  const DocumentCard = ({ doc }: { doc: typeof mockDocuments[0] }) => (
    <div className="bg-white p-4 rounded-lg border border-slate-200 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="font-medium text-slate-900">{doc.title}</p>
            <p className="text-sm text-slate-500">{doc.client?.name}</p>
            <p className="text-xs text-slate-400">{doc.type?.name}</p>
          </div>
        </div>
        <Badge className={getStatusColor(doc.status)}>
          {getStatusLabel(doc.status)}
        </Badge>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {formatDate(doc.uploaded_at)}
          </span>
          {doc.file_size && (
            <span>{(doc.file_size / 1024 / 1024).toFixed(2)} MB</span>
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm">
            <Eye className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Download className="w-4 h-4" />
          </Button>
          {doc.status === 'received' && (
            <>
              <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700 hover:bg-green-50">
                <CheckCircle className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                <XCircle className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>
      </div>
      {doc.rejection_reason && (
        <div className="mt-3 p-3 bg-red-50 rounded-lg">
          <p className="text-sm text-red-700">
            <span className="font-medium">Motivo da rejeição:</span> {doc.rejection_reason}
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50">
      <Header title="Documentos" onMenuClick={onMenuClick} />
      
      <main className="flex-1 p-4 lg:p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div className="flex gap-4 w-full sm:w-auto flex-wrap">
              <div className="relative flex-1 sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Buscar documentos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="received">Recebidos</SelectItem>
                  <SelectItem value="validating">Validando</SelectItem>
                  <SelectItem value="approved">Aprovados</SelectItem>
                  <SelectItem value="rejected">Rejeitados</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40">
                  <Folder className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {mockDocumentTypes.map(type => (
                    <SelectItem key={type.id} value={type.id}>{type.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Inbox className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{inboxDocuments.length}</p>
                  <p className="text-sm text-slate-500">Recebidos</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{validatingDocuments.length}</p>
                  <p className="text-sm text-slate-500">Validando</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <FileCheck className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{approvedDocuments.length}</p>
                  <p className="text-sm text-slate-500">Aprovados</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{rejectedDocuments.length}</p>
                  <p className="text-sm text-slate-500">Rejeitados</p>
                </div>
              </div>
            </div>
          </div>

          {/* Documents Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto">
              <TabsTrigger value="all">
                Todos ({filteredDocuments.length})
              </TabsTrigger>
              <TabsTrigger value="inbox">
                Inbox ({inboxDocuments.length})
              </TabsTrigger>
              <TabsTrigger value="validating">
                Validando ({validatingDocuments.length})
              </TabsTrigger>
              <TabsTrigger value="approved">
                Aprovados ({approvedDocuments.length})
              </TabsTrigger>
              <TabsTrigger value="rejected">
                Rejeitados ({rejectedDocuments.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredDocuments.map(doc => (
                  <DocumentCard key={doc.id} doc={doc} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="inbox" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {inboxDocuments.map(doc => (
                  <DocumentCard key={doc.id} doc={doc} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="validating" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {validatingDocuments.map(doc => (
                  <DocumentCard key={doc.id} doc={doc} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="approved" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {approvedDocuments.map(doc => (
                  <DocumentCard key={doc.id} doc={doc} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="rejected" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {rejectedDocuments.map(doc => (
                  <DocumentCard key={doc.id} doc={doc} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
