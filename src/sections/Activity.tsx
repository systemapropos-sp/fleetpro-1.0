import { 
  History, 
  TrendingUp, 
  TrendingDown, 
  UserPlus, 
  Car,
  ClipboardCheck,
  CreditCard,
  Calendar,
  Filter,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import type { Payment, Purchase, Vehicle, Client, VehicleChecklist } from '@/types';

interface ActivityProps {
  payments: Payment[];
  purchases: Purchase[];
  vehicles: Vehicle[];
  clients: Client[];
  checklists: VehicleChecklist[];
}

type ActivityType = 'all' | 'income' | 'expense' | 'client' | 'vehicle' | 'checklist' | 'maintenance';

interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  amount?: number;
  date: string;
  icon: React.ElementType;
  color: string;
}

export function Activity({ payments, purchases, vehicles, clients, checklists }: ActivityProps) {
  const [filter, setFilter] = useState<ActivityType>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState('7');

  // Build activity list from all sources
  const buildActivities = (): ActivityItem[] => {
    const activities: ActivityItem[] = [];

    // Payments (Income)
    payments.forEach(p => {
      activities.push({
        id: `payment-${p.id}`,
        type: 'income',
        title: 'Pago recibido',
        description: `${p.vehiclePlate} - ${p.description || p.type}`,
        amount: p.amount,
        date: p.date,
        icon: TrendingUp,
        color: 'text-green-600 bg-green-100',
      });
    });

    // Purchases (Expenses)
    purchases.forEach(p => {
      activities.push({
        id: `purchase-${p.id}`,
        type: 'expense',
        title: 'Gasto registrado',
        description: `${p.item} - ${p.supplier}`,
        amount: p.total,
        date: p.date,
        icon: TrendingDown,
        color: 'text-red-600 bg-red-100',
      });
    });

    // New clients
    clients.forEach(c => {
      activities.push({
        id: `client-${c.id}`,
        type: 'client',
        title: 'Nuevo cliente',
        description: `${c.name} (${c.type === 'individual' ? 'Persona' : 'Empresa'})`,
        date: c.createdAt,
        icon: UserPlus,
        color: 'text-blue-600 bg-blue-100',
      });
    });

    // New vehicles
    vehicles.forEach(v => {
      activities.push({
        id: `vehicle-${v.id}`,
        type: 'vehicle',
        title: 'Vehículo registrado',
        description: `${v.plate} - ${v.brand} ${v.model}`,
        date: new Date().toISOString(), // Mock date
        icon: Car,
        color: 'text-indigo-600 bg-indigo-100',
      });
    });

    // Checklists
    checklists.forEach(c => {
      activities.push({
        id: `checklist-${c.id}`,
        type: 'checklist',
        title: 'Checklist completado',
        description: `${c.vehiclePlate} - ${c.type === 'entry' ? 'Entrada' : c.type === 'exit' ? 'Salida' : 'Rutina'}`,
        date: c.date,
        icon: ClipboardCheck,
        color: 'text-purple-600 bg-purple-100',
      });
    });

    // Sort by date (newest first)
    return activities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const allActivities = buildActivities();

  // Filter activities
  const filteredActivities = allActivities.filter(a => {
    const matchesType = filter === 'all' || a.type === filter;
    const matchesSearch = 
      a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Date filter
    const activityDate = new Date(a.date);
    const daysAgo = parseInt(dateRange);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysAgo);
    const matchesDate = activityDate >= cutoffDate;

    return matchesType && matchesSearch && matchesDate;
  });

  const getTypeLabel = (type: ActivityType) => {
    switch (type) {
      case 'income': return 'Ingreso';
      case 'expense': return 'Gasto';
      case 'client': return 'Cliente';
      case 'vehicle': return 'Vehículo';
      case 'checklist': return 'Checklist';
      case 'maintenance': return 'Mantenimiento';
      default: return type;
    }
  };

  const totalIncome = filteredActivities
    .filter(a => a.type === 'income')
    .reduce((sum, a) => sum + (a.amount || 0), 0);
  
  const totalExpense = filteredActivities
    .filter(a => a.type === 'expense')
    .reduce((sum, a) => sum + (a.amount || 0), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Historial de Actividad</h2>
          <p className="text-gray-500">Registro de todos los movimientos del sistema</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          Exportar
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <History className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{filteredActivities.length}</div>
              <div className="text-sm text-gray-500">Total Registros</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">${totalIncome.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Ingresos</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">${totalExpense.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Gastos</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">
                ${(totalIncome - totalExpense).toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">Balance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Input
            placeholder="Buscar en el historial..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={filter} onValueChange={(v) => setFilter(v as ActivityType)}>
          <SelectTrigger className="w-40">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="income">Ingresos</SelectItem>
            <SelectItem value="expense">Gastos</SelectItem>
            <SelectItem value="client">Clientes</SelectItem>
            <SelectItem value="vehicle">Vehículos</SelectItem>
            <SelectItem value="checklist">Checklists</SelectItem>
          </SelectContent>
        </Select>
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-40">
            <Calendar className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Período" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">Hoy</SelectItem>
            <SelectItem value="7">Últimos 7 días</SelectItem>
            <SelectItem value="30">Últimos 30 días</SelectItem>
            <SelectItem value="90">Últimos 3 meses</SelectItem>
            <SelectItem value="365">Este año</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Activity List */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-200">
          {filteredActivities.length === 0 ? (
            <div className="text-center py-12">
              <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No hay actividad</h3>
              <p className="text-gray-500">No se encontraron registros con los filtros seleccionados</p>
            </div>
          ) : (
            filteredActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 p-4 hover:bg-gray-50 transition-colors">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${activity.color}`}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-500">{activity.description}</p>
                    </div>
                    <div className="text-right">
                      {activity.amount !== undefined && (
                        <p className={`font-bold ${activity.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                          {activity.type === 'income' ? '+' : '-'}${activity.amount.toLocaleString()}
                        </p>
                      )}
                      <p className="text-xs text-gray-400">
                        {new Date(activity.date).toLocaleDateString()} {new Date(activity.date).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                  {getTypeLabel(activity.type)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
