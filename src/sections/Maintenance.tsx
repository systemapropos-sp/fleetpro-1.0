import { useState } from 'react';
import { 
  Wrench, 
  Plus, 
  Search, 
  Car, 
  Calendar, 
  Clock,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  Eye,
  Edit2,
  User
} from 'lucide-react';
import type { Vehicle } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

interface MaintenanceRecord {
  id: string;
  vehicleId: string;
  type: 'preventive' | 'corrective' | 'overhaul';
  description: string;
  date: string;
  cost: number;
  mechanic: string;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  nextMaintenance?: string;
  notes: string;
}

interface MaintenanceProps {
  vehicles: Vehicle[];
}

const mockMaintenance: MaintenanceRecord[] = [
  {
    id: '1',
    vehicleId: '1',
    type: 'preventive',
    description: 'Cambio de aceite y filtros',
    date: '2024-04-15',
    cost: 350,
    mechanic: 'Taller El Progreso',
    status: 'completed',
    nextMaintenance: '2024-07-15',
    notes: 'Se utilizó aceite sintético 5W-30'
  },
  {
    id: '2',
    vehicleId: '2',
    type: 'corrective',
    description: 'Reparación de frenos traseros',
    date: '2024-04-20',
    cost: 850,
    mechanic: 'Frenos Seguros S.A.C.',
    status: 'in_progress',
    notes: 'Se detectó desgaste en las pastillas'
  },
  {
    id: '3',
    vehicleId: '3',
    type: 'preventive',
    description: 'Revisión general de 30,000 km',
    date: '2024-05-01',
    cost: 0,
    mechanic: 'Concesionario Toyota',
    status: 'scheduled',
    nextMaintenance: '2024-08-01',
    notes: ''
  },
];

export function Maintenance({ vehicles }: MaintenanceProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<MaintenanceRecord | null>(null);
  const [maintenanceRecords, setMaintenanceRecords] = useState<MaintenanceRecord[]>(mockMaintenance);
  const [newRecord, setNewRecord] = useState<{
    vehicleId: string;
    type: 'preventive' | 'corrective' | 'overhaul';
    description: string;
    date: string;
    cost: number;
    mechanic: string;
    status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
    nextMaintenance: string;
    notes: string;
  }>({
    vehicleId: '',
    type: 'preventive',
    description: '',
    date: new Date().toISOString().split('T')[0],
    cost: 0,
    mechanic: '',
    status: 'scheduled',
    nextMaintenance: '',
    notes: '',
  });

  const filteredRecords = maintenanceRecords.filter(r => {
    const vehicle = vehicles.find(v => v.id === r.vehicleId);
    return vehicle?.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
           vehicle?.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
           r.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
           r.mechanic.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalCost = maintenanceRecords
    .filter(r => r.status === 'completed')
    .reduce((sum, r) => sum + r.cost, 0);

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'preventive': return 'Preventivo';
      case 'corrective': return 'Correctivo';
      case 'overhaul': return 'Overhaul';
      default: return type;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700"><CheckCircle className="w-3 h-3" /> Completado</span>;
      case 'in_progress':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700"><Wrench className="w-3 h-3" /> En Progreso</span>;
      case 'scheduled':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700"><Calendar className="w-3 h-3" /> Programado</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700"><AlertTriangle className="w-3 h-3" /> Cancelado</span>;
    }
  };

  const handleAddRecord = () => {
    const record: MaintenanceRecord = {
      ...newRecord,
      id: Date.now().toString(),
    };
    setMaintenanceRecords([...maintenanceRecords, record]);
    setIsAddDialogOpen(false);
    setNewRecord({
      vehicleId: '',
      type: 'preventive',
      description: '',
      date: new Date().toISOString().split('T')[0],
      cost: 0,
      mechanic: '',
      status: 'scheduled',
      nextMaintenance: '',
      notes: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Mantenimiento</h2>
          <p className="text-gray-500">Gestión de mantenimientos preventivos y correctivos</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Mantenimiento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Registrar Mantenimiento</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>Vehículo *</Label>
                <Select
                  value={newRecord.vehicleId}
                  onValueChange={(value) => setNewRecord({ ...newRecord, vehicleId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar vehículo" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map(v => (
                      <SelectItem key={v.id} value={v.id}>
                        {v.plate} - {v.brand} {v.model}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Tipo de Mantenimiento *</Label>
                <Select
                  value={newRecord.type}
                  onValueChange={(value: 'preventive' | 'corrective' | 'overhaul') => 
                    setNewRecord({ ...newRecord, type: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="preventive">Preventivo</SelectItem>
                    <SelectItem value="corrective">Correctivo</SelectItem>
                    <SelectItem value="overhaul">Overhaul</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Descripción *</Label>
                <Input
                  value={newRecord.description}
                  onChange={(e) => setNewRecord({ ...newRecord, description: e.target.value })}
                  placeholder="Descripción del mantenimiento"
                />
              </div>
              <div className="space-y-2">
                <Label>Fecha *</Label>
                <Input
                  type="date"
                  value={newRecord.date}
                  onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Costo Estimado</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={newRecord.cost}
                  onChange={(e) => setNewRecord({ ...newRecord, cost: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label>Taller / Mecánico *</Label>
                <Input
                  value={newRecord.mechanic}
                  onChange={(e) => setNewRecord({ ...newRecord, mechanic: e.target.value })}
                  placeholder="Nombre del taller o mecánico"
                />
              </div>
              <div className="space-y-2">
                <Label>Estado *</Label>
                <Select
                  value={newRecord.status}
                  onValueChange={(value: 'scheduled' | 'in_progress' | 'completed' | 'cancelled') => 
                    setNewRecord({ ...newRecord, status: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="scheduled">Programado</SelectItem>
                    <SelectItem value="in_progress">En Progreso</SelectItem>
                    <SelectItem value="completed">Completado</SelectItem>
                    <SelectItem value="cancelled">Cancelado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Próximo Mantenimiento</Label>
                <Input
                  type="date"
                  value={newRecord.nextMaintenance}
                  onChange={(e) => setNewRecord({ ...newRecord, nextMaintenance: e.target.value })}
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Notas</Label>
                <Textarea
                  value={newRecord.notes}
                  onChange={(e) => setNewRecord({ ...newRecord, notes: e.target.value })}
                  placeholder="Notas adicionales..."
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddRecord} className="bg-blue-600 hover:bg-blue-700">
                <Wrench className="w-4 h-4 mr-2" />
                Guardar Mantenimiento
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{maintenanceRecords.length}</div>
              <div className="text-sm text-gray-500">Total Mantenimientos</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">
                {maintenanceRecords.filter(r => r.status === 'completed').length}
              </div>
              <div className="text-sm text-gray-500">Completados</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-600">
                {maintenanceRecords.filter(r => r.status === 'in_progress').length}
              </div>
              <div className="text-sm text-gray-500">En Progreso</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">${totalCost.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Gasto Total</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Buscar por vehículo, descripción o taller..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Maintenance Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <Tabs defaultValue="all" className="w-full">
          <div className="px-6 pt-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="scheduled">Programados</TabsTrigger>
              <TabsTrigger value="in_progress">En Progreso</TabsTrigger>
              <TabsTrigger value="completed">Completados</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="all" className="mt-0">
            <MaintenanceTable 
              records={filteredRecords} 
              vehicles={vehicles}
              getTypeLabel={getTypeLabel}
              getStatusBadge={getStatusBadge}
              onView={setSelectedRecord}
            />
          </TabsContent>
          <TabsContent value="scheduled" className="mt-0">
            <MaintenanceTable 
              records={filteredRecords.filter(r => r.status === 'scheduled')} 
              vehicles={vehicles}
              getTypeLabel={getTypeLabel}
              getStatusBadge={getStatusBadge}
              onView={setSelectedRecord}
            />
          </TabsContent>
          <TabsContent value="in_progress" className="mt-0">
            <MaintenanceTable 
              records={filteredRecords.filter(r => r.status === 'in_progress')} 
              vehicles={vehicles}
              getTypeLabel={getTypeLabel}
              getStatusBadge={getStatusBadge}
              onView={setSelectedRecord}
            />
          </TabsContent>
          <TabsContent value="completed" className="mt-0">
            <MaintenanceTable 
              records={filteredRecords.filter(r => r.status === 'completed')} 
              vehicles={vehicles}
              getTypeLabel={getTypeLabel}
              getStatusBadge={getStatusBadge}
              onView={setSelectedRecord}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Record Detail Dialog */}
      <Dialog open={!!selectedRecord} onOpenChange={() => setSelectedRecord(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Detalles del Mantenimiento</DialogTitle>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-4">
              {(() => {
                const vehicle = vehicles.find(v => v.id === selectedRecord.vehicleId);
                return (
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <Car className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{vehicle?.plate}</h3>
                      <p className="text-gray-500">{vehicle?.brand} {vehicle?.model}</p>
                    </div>
                  </div>
                );
              })()}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500">Tipo</Label>
                  <p className="font-medium">{getTypeLabel(selectedRecord.type)}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Fecha</Label>
                  <p className="font-medium">{new Date(selectedRecord.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Costo</Label>
                  <p className="font-medium text-lg">${selectedRecord.cost.toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Estado</Label>
                  <div className="mt-1">{getStatusBadge(selectedRecord.status)}</div>
                </div>
              </div>

              <div>
                <Label className="text-gray-500 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Taller / Mecánico
                </Label>
                <p className="font-medium">{selectedRecord.mechanic}</p>
              </div>

              <div>
                <Label className="text-gray-500">Descripción</Label>
                <p className="p-3 bg-gray-50 rounded-lg text-gray-700">{selectedRecord.description}</p>
              </div>

              {selectedRecord.nextMaintenance && (
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <Label className="text-yellow-700 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Próximo Mantenimiento
                  </Label>
                  <p className="font-medium text-yellow-900">{new Date(selectedRecord.nextMaintenance).toLocaleDateString()}</p>
                </div>
              )}

              {selectedRecord.notes && (
                <div>
                  <Label className="text-gray-500">Notas</Label>
                  <p className="p-3 bg-gray-50 rounded-lg text-gray-700">{selectedRecord.notes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

interface MaintenanceTableProps {
  records: MaintenanceRecord[];
  vehicles: Vehicle[];
  getTypeLabel: (type: string) => string;
  getStatusBadge: (status: string) => React.ReactNode;
  onView: (record: MaintenanceRecord) => void;
}

function MaintenanceTable({ records, vehicles, getTypeLabel, getStatusBadge, onView }: MaintenanceTableProps) {
  if (records.length === 0) {
    return (
      <div className="text-center py-12">
        <Wrench className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900">No se encontraron mantenimientos</h3>
        <p className="text-gray-500">No hay registros en esta categoría</p>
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
              Tipo
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Descripción
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Costo
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Estado
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {records.map((record) => {
            const vehicle = vehicles.find(v => v.id === record.vehicleId);
            return (
              <tr key={record.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-gray-900">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {new Date(record.date).toLocaleDateString()}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-gray-400" />
                    <div>
                      <div className="font-medium text-gray-900">{vehicle?.plate}</div>
                      <div className="text-sm text-gray-500">{vehicle?.brand} {vehicle?.model}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                    record.type === 'preventive' ? 'bg-green-100 text-green-700' :
                    record.type === 'corrective' ? 'bg-red-100 text-red-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    <Wrench className="w-3 h-3" />
                    {getTypeLabel(record.type)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 max-w-xs truncate">{record.description}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-lg font-bold text-gray-900">
                    ${record.cost.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {getStatusBadge(record.status)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => onView(record)}
                      className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
