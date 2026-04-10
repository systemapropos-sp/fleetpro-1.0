import { useState } from 'react';
import { CreditCard, Plus, Search, Calendar, DollarSign, CheckCircle, XCircle, Clock, Car, User } from 'lucide-react';
import type { Payment, Vehicle, Client } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface PaymentsProps {
  payments: Payment[];
  vehicles: Vehicle[];
  clients: Client[];
  onAddPayment: (payment: Omit<Payment, 'id'>) => void;
  onUpdatePayment: (payment: Payment) => void;
}

export function Payments({ payments, vehicles, clients, onAddPayment, onUpdatePayment: _onUpdatePayment }: PaymentsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newPayment, setNewPayment] = useState<{
    vehicleId: string;
    clientId: string;
    amount: number;
    type: 'rental' | 'deposit' | 'fine' | 'other';
    method: 'cash' | 'card' | 'transfer' | 'check';
    date: string;
    description: string;
    status: 'pending' | 'completed' | 'cancelled';
  }>({
    vehicleId: '',
    clientId: '',
    amount: 0,
    type: 'rental',
    method: 'cash',
    date: new Date().toISOString().split('T')[0],
    description: '',
    status: 'completed',
  });

  const filteredPayments = payments.filter(p => {
    const client = clients.find(c => c.id === p.clientId);
    const matchesSearch = 
      p.vehiclePlate?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalCompleted = payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700"><CheckCircle className="w-3 h-3" /> Completado</span>;
      case 'pending':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700"><Clock className="w-3 h-3" /> Pendiente</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700"><XCircle className="w-3 h-3" /> Cancelado</span>;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'rental': return 'Alquiler';
      case 'deposit': return 'Depósito';
      case 'fine': return 'Multa';
      default: return 'Otro';
    }
  };

  const getMethodLabel = (method: string) => {
    switch (method) {
      case 'cash': return 'Efectivo';
      case 'card': return 'Tarjeta';
      case 'transfer': return 'Transferencia';
      case 'check': return 'Cheque';
      default: return method;
    }
  };

  const handleAddPayment = () => {
    const vehicle = vehicles.find(v => v.id === newPayment.vehicleId);
    onAddPayment({
      ...newPayment,
      vehiclePlate: vehicle?.plate || '',
    });
    setIsAddDialogOpen(false);
    setNewPayment({
      vehicleId: '',
      clientId: '',
      amount: 0,
      type: 'rental',
      method: 'cash',
      date: new Date().toISOString().split('T')[0],
      description: '',
      status: 'completed',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Registro de Pagos</h2>
          <p className="text-gray-500">Gestión de pagos y cobros de clientes</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Registrar Pago
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Registrar Nuevo Pago</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="vehicle">Vehículo *</Label>
                <Select
                  value={newPayment.vehicleId}
                  onValueChange={(value) => setNewPayment({ ...newPayment, vehicleId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar vehículo" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map(v => (
                      <SelectItem key={v.id} value={v.id}>{v.plate} - {v.brand} {v.model}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="client">Cliente *</Label>
                <Select
                  value={newPayment.clientId}
                  onValueChange={(value) => setNewPayment({ ...newPayment, clientId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map(c => (
                      <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Monto *</Label>
                <Input
                  id="amount"
                  type="number"
                  value={newPayment.amount}
                  onChange={(e) => setNewPayment({ ...newPayment, amount: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Fecha *</Label>
                <Input
                  id="date"
                  type="date"
                  value={newPayment.date}
                  onChange={(e) => setNewPayment({ ...newPayment, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Tipo de Pago *</Label>
                <Select
                  value={newPayment.type}
                  onValueChange={(value: 'rental' | 'deposit' | 'fine' | 'other') => setNewPayment({ ...newPayment, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rental">Alquiler</SelectItem>
                    <SelectItem value="deposit">Depósito</SelectItem>
                    <SelectItem value="fine">Multa</SelectItem>
                    <SelectItem value="other">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="method">Método de Pago *</Label>
                <Select
                  value={newPayment.method}
                  onValueChange={(value: 'cash' | 'card' | 'transfer' | 'check') => setNewPayment({ ...newPayment, method: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Efectivo</SelectItem>
                    <SelectItem value="card">Tarjeta</SelectItem>
                    <SelectItem value="transfer">Transferencia</SelectItem>
                    <SelectItem value="check">Cheque</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Input
                  id="description"
                  value={newPayment.description}
                  onChange={(e) => setNewPayment({ ...newPayment, description: e.target.value })}
                  placeholder="Detalles del pago..."
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddPayment} className="bg-green-600 hover:bg-green-700">
                <DollarSign className="w-4 h-4 mr-2" />
                Guardar Pago
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{payments.length}</div>
              <div className="text-sm text-gray-500">Total Pagos</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">${totalCompleted.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Pagos Completados</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-600">${totalPending.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Pagos Pendientes</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Buscar por vehículo, cliente o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filtrar por estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="completed">Completados</SelectItem>
            <SelectItem value="pending">Pendientes</SelectItem>
            <SelectItem value="cancelled">Cancelados</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <Tabs defaultValue="all" className="w-full">
          <div className="px-6 pt-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="completed">Completados</TabsTrigger>
              <TabsTrigger value="pending">Pendientes</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="all" className="mt-0">
            <PaymentsTable 
              payments={filteredPayments} 
              vehicles={vehicles} 
              clients={clients} 
              getStatusBadge={getStatusBadge}
              getTypeLabel={getTypeLabel}
              getMethodLabel={getMethodLabel}
            />
          </TabsContent>
          <TabsContent value="completed" className="mt-0">
            <PaymentsTable 
              payments={filteredPayments.filter(p => p.status === 'completed')} 
              vehicles={vehicles} 
              clients={clients} 
              getStatusBadge={getStatusBadge}
              getTypeLabel={getTypeLabel}
              getMethodLabel={getMethodLabel}
            />
          </TabsContent>
          <TabsContent value="pending" className="mt-0">
            <PaymentsTable 
              payments={filteredPayments.filter(p => p.status === 'pending')} 
              vehicles={vehicles} 
              clients={clients} 
              getStatusBadge={getStatusBadge}
              getTypeLabel={getTypeLabel}
              getMethodLabel={getMethodLabel}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

interface PaymentsTableProps {
  payments: Payment[];
  vehicles: Vehicle[];
  clients: Client[];
  getStatusBadge: (status: string) => React.ReactNode;
  getTypeLabel: (type: string) => string;
  getMethodLabel: (method: string) => string;
}

function PaymentsTable({ payments, vehicles, clients, getStatusBadge, getTypeLabel, getMethodLabel }: PaymentsTableProps) {
  if (payments.length === 0) {
    return (
      <div className="text-center py-12">
        <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900">No se encontraron pagos</h3>
        <p className="text-gray-500">No hay pagos registrados en esta categoría</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Fecha
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Vehículo
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Cliente
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Tipo
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Método
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Monto
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Estado
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {payments.map((payment) => {
            const vehicle = vehicles.find(v => v.id === payment.vehicleId);
            const client = clients.find(c => c.id === payment.clientId);
            return (
              <tr key={payment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-gray-900">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {new Date(payment.date).toLocaleDateString()}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-gray-400" />
                    <div>
                      <div className="font-medium text-gray-900">{payment.vehiclePlate}</div>
                      <div className="text-sm text-gray-500">{vehicle?.brand} {vehicle?.model}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-900">{client?.name || 'N/A'}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                    {getTypeLabel(payment.type)}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {getMethodLabel(payment.method)}
                </td>
                <td className="px-6 py-4">
                  <span className="text-lg font-bold text-gray-900">
                    ${payment.amount.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {getStatusBadge(payment.status)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
