import { useState } from 'react';
import { 
  ClipboardCheck, 
  Plus, 
  Search, 
  Car, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Calendar,
  User,
  Fuel,
  Gauge,
  Eye,
  FileText
} from 'lucide-react';
import type { Vehicle, VehicleChecklist, ChecklistItem } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';

interface ChecklistProps {
  vehicles: Vehicle[];
  checklists: VehicleChecklist[];
  onAddChecklist: (checklist: Omit<VehicleChecklist, 'id'>) => void;
}

const defaultChecklistItems: ChecklistItem[] = [
  // Exterior
  { id: '1', name: 'Carrocería - Golpes o rayones', category: 'exterior', checked: false },
  { id: '2', name: 'Parabrisas - Estado y limpiaparabrisas', category: 'exterior', checked: false },
  { id: '3', name: 'Luces - Delanteras y traseras', category: 'exterior', checked: false },
  { id: '4', name: 'Neumáticos - Presión y desgaste', category: 'exterior', checked: false },
  { id: '5', name: 'Espejos retrovisores', category: 'exterior', checked: false },
  { id: '6', name: 'Placas - Delantera y trasera', category: 'exterior', checked: false },
  // Interior
  { id: '7', name: 'Asientos - Estado y limpieza', category: 'interior', checked: false },
  { id: '8', name: 'Cinturones de seguridad', category: 'interior', checked: false },
  { id: '9', name: 'Tablero - Indicadores y luces', category: 'interior', checked: false },
  { id: '10', name: 'Aire acondicionado / Calefacción', category: 'interior', checked: false },
  { id: '11', name: 'Radio y sistema de audio', category: 'interior', checked: false },
  { id: '12', name: 'Tapetes y alfombras', category: 'interior', checked: false },
  // Mecánico
  { id: '13', name: 'Nivel de aceite del motor', category: 'mechanical', checked: false },
  { id: '14', name: 'Nivel de líquido de frenos', category: 'mechanical', checked: false },
  { id: '15', name: 'Nivel de refrigerante', category: 'mechanical', checked: false },
  { id: '16', name: 'Batería - Estado y terminales', category: 'mechanical', checked: false },
  { id: '17', name: 'Frenos - Funcionamiento', category: 'mechanical', checked: false },
  { id: '18', name: 'Dirección - Funcionamiento', category: 'mechanical', checked: false },
  // Documentos
  { id: '19', name: 'Tarjeta de propiedad', category: 'documents', checked: false },
  { id: '20', name: 'SOAT / Seguro vehicular', category: 'documents', checked: false },
  { id: '21', name: 'Revisión técnica vehicular', category: 'documents', checked: false },
  { id: '22', name: 'Licencia de conducir del operador', category: 'documents', checked: false },
  { id: '23', name: 'Cartilla de mantenimiento', category: 'documents', checked: false },
];

export function ChecklistSection({ vehicles, checklists, onAddChecklist }: ChecklistProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedChecklist, setSelectedChecklist] = useState<VehicleChecklist | null>(null);
  const [newChecklist, setNewChecklist] = useState<{
    vehicleId: string;
    vehiclePlate: string;
    date: string;
    type: 'entry' | 'exit' | 'routine';
    fuelLevel: number;
    mileage: number;
    inspector: string;
    notes: string;
    items: ChecklistItem[];
    status: 'pending' | 'completed' | 'issues';
  }>({
    vehicleId: '',
    vehiclePlate: '',
    date: new Date().toISOString().split('T')[0],
    type: 'entry',
    fuelLevel: 50,
    mileage: 0,
    inspector: '',
    notes: '',
    items: [...defaultChecklistItems],
    status: 'pending',
  });

  const filteredChecklists = checklists.filter(c => {
    const vehicle = vehicles.find(v => v.id === c.vehicleId);
    return vehicle?.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
           vehicle?.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
           c.inspector.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'exterior': return 'Exterior';
      case 'interior': return 'Interior';
      case 'mechanical': return 'Mecánico';
      case 'documents': return 'Documentos';
      default: return category;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'entry': return 'Entrada';
      case 'exit': return 'Salida';
      case 'routine': return 'Rutina';
      default: return type;
    }
  };

  const getStatusBadge = (status: string, items: ChecklistItem[]) => {
    const checkedCount = items.filter(i => i.checked).length;
    const totalCount = items.length;
    
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
            <CheckCircle className="w-3 h-3" />
            Completado ({checkedCount}/{totalCount})
          </span>
        );
      case 'issues':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-700">
            <AlertTriangle className="w-3 h-3" />
            Con Problemas
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700">
            <Clock className="w-3 h-3" />
            Pendiente ({checkedCount}/{totalCount})
          </span>
        );
    }
  };

  const toggleItem = (itemId: string) => {
    setNewChecklist(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    }));
  };

  const handleAddChecklist = () => {
    const checkedCount = newChecklist.items.filter(i => i.checked).length;
    const status = checkedCount === newChecklist.items.length ? 'completed' : 
                   checkedCount < newChecklist.items.length / 2 ? 'issues' : 'pending';
    const vehicle = vehicles.find(v => v.id === newChecklist.vehicleId);
    
    onAddChecklist({
      ...newChecklist,
      vehiclePlate: vehicle?.plate || '',
      status,
    });
    setIsAddDialogOpen(false);
    setNewChecklist({
      vehicleId: '',
      vehiclePlate: '',
      date: new Date().toISOString().split('T')[0],
      type: 'entry',
      fuelLevel: 50,
      mileage: 0,
      inspector: '',
      notes: '',
      items: [...defaultChecklistItems],
      status: 'pending',
    });
  };

  const groupedItems = newChecklist.items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Checklist de Inspección</h2>
          <p className="text-gray-500">Control de entrada, salida y mantenimiento de vehículos</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Checklist
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Nuevo Checklist de Inspección</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-4">
              {/* Basic Info */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Vehículo *</Label>
                  <Select
                    value={newChecklist.vehicleId}
                    onValueChange={(value) => {
                      const vehicle = vehicles.find(v => v.id === value);
                      setNewChecklist({ 
                        ...newChecklist, 
                        vehicleId: value,
                        mileage: vehicle?.mileage || 0
                      });
                    }}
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
                  <Label>Tipo de Inspección *</Label>
                  <Select
                    value={newChecklist.type}
                    onValueChange={(value: 'entry' | 'exit' | 'routine') => 
                      setNewChecklist({ ...newChecklist, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entrada</SelectItem>
                      <SelectItem value="exit">Salida</SelectItem>
                      <SelectItem value="routine">Rutina</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Fecha *</Label>
                  <Input
                    type="date"
                    value={newChecklist.date}
                    onChange={(e) => setNewChecklist({ ...newChecklist, date: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Fuel className="w-4 h-4" />
                    Nivel de Combustible
                  </Label>
                  <Input
                    type="range"
                    min="0"
                    max="100"
                    value={newChecklist.fuelLevel}
                    onChange={(e) => setNewChecklist({ ...newChecklist, fuelLevel: parseInt(e.target.value) })}
                  />
                  <div className="text-center text-sm text-gray-500">{newChecklist.fuelLevel}%</div>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Gauge className="w-4 h-4" />
                    Kilometraje
                  </Label>
                  <Input
                    type="number"
                    value={newChecklist.mileage}
                    onChange={(e) => setNewChecklist({ ...newChecklist, mileage: parseInt(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Inspector
                  </Label>
                  <Input
                    value={newChecklist.inspector}
                    onChange={(e) => setNewChecklist({ ...newChecklist, inspector: e.target.value })}
                    placeholder="Nombre del inspector"
                  />
                </div>
              </div>

              {/* Checklist Items */}
              <Tabs defaultValue="exterior" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="exterior">Exterior</TabsTrigger>
                  <TabsTrigger value="interior">Interior</TabsTrigger>
                  <TabsTrigger value="mechanical">Mecánico</TabsTrigger>
                  <TabsTrigger value="documents">Documentos</TabsTrigger>
                </TabsList>
                
                {Object.entries(groupedItems).map(([category, items]) => (
                  <TabsContent key={category} value={category} className="mt-4">
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <Checkbox
                            id={item.id}
                            checked={item.checked}
                            onCheckedChange={() => toggleItem(item.id)}
                          />
                          <Label htmlFor={item.id} className="flex-1 cursor-pointer">
                            {item.name}
                          </Label>
                          {item.checked ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <XCircle className="w-5 h-5 text-gray-300" />
                          )}
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>

              {/* Notes */}
              <div className="space-y-2">
                <Label>Observaciones</Label>
                <Textarea
                  value={newChecklist.notes}
                  onChange={(e) => setNewChecklist({ ...newChecklist, notes: e.target.value })}
                  placeholder="Notas adicionales sobre la inspección..."
                  rows={3}
                />
              </div>

              {/* Progress */}
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-700">Progreso de la inspección</span>
                  <span className="text-sm font-bold text-blue-700">
                    {newChecklist.items.filter(i => i.checked).length} / {newChecklist.items.length}
                  </span>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${(newChecklist.items.filter(i => i.checked).length / newChecklist.items.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddChecklist} className="bg-blue-600 hover:bg-blue-700">
                <ClipboardCheck className="w-4 h-4 mr-2" />
                Guardar Checklist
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
              <ClipboardCheck className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{checklists.length}</div>
              <div className="text-sm text-gray-500">Total Inspecciones</div>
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
                {checklists.filter(c => c.status === 'completed').length}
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
                {checklists.filter(c => c.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-500">Pendientes</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">
                {checklists.filter(c => c.status === 'issues').length}
              </div>
              <div className="text-sm text-gray-500">Con Problemas</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Buscar por vehículo o inspector..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Checklists Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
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
                  Inspector
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Combustible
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
              {filteredChecklists.map((checklist) => {
                const vehicle = vehicles.find(v => v.id === checklist.vehicleId);
                return (
                  <tr key={checklist.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-900">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {new Date(checklist.date).toLocaleDateString()}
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
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        checklist.type === 'entry' ? 'bg-blue-100 text-blue-700' :
                        checklist.type === 'exit' ? 'bg-orange-100 text-orange-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {getTypeLabel(checklist.type)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-900">
                        <User className="w-4 h-4 text-gray-400" />
                        {checklist.inspector}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Fuel className="w-4 h-4 text-gray-400" />
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${checklist.fuelLevel}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{checklist.fuelLevel}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(checklist.status, checklist.items)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setSelectedChecklist(checklist)}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                          <FileText className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {filteredChecklists.length === 0 && (
        <div className="text-center py-12">
          <ClipboardCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No se encontraron inspecciones</h3>
          <p className="text-gray-500">Crea un nuevo checklist para comenzar</p>
        </div>
      )}

      {/* Checklist Detail Dialog */}
      <Dialog open={!!selectedChecklist} onOpenChange={() => setSelectedChecklist(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detalles del Checklist</DialogTitle>
          </DialogHeader>
          {selectedChecklist && (
            <div className="space-y-6">
              {(() => {
                const vehicle = vehicles.find(v => v.id === selectedChecklist.vehicleId);
                return (
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <Car className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{vehicle?.plate}</h3>
                      <p className="text-gray-500">{vehicle?.brand} {vehicle?.model}</p>
                    </div>
                    <div className="ml-auto">
                      {getStatusBadge(selectedChecklist.status, selectedChecklist.items)}
                    </div>
                  </div>
                );
              })()}

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-gray-500">Tipo</Label>
                  <p className="font-medium">{getTypeLabel(selectedChecklist.type)}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Fecha</Label>
                  <p className="font-medium">{new Date(selectedChecklist.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Inspector</Label>
                  <p className="font-medium">{selectedChecklist.inspector}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500 flex items-center gap-2">
                    <Fuel className="w-4 h-4" />
                    Nivel de Combustible
                  </Label>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-blue-600 h-3 rounded-full"
                        style={{ width: `${selectedChecklist.fuelLevel}%` }}
                      />
                    </div>
                    <span className="font-medium">{selectedChecklist.fuelLevel}%</span>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-500 flex items-center gap-2">
                    <Gauge className="w-4 h-4" />
                    Kilometraje
                  </Label>
                  <p className="font-medium">{selectedChecklist.mileage.toLocaleString()} km</p>
                </div>
              </div>

              <div>
                <Label className="text-gray-500 mb-2">Items Verificados</Label>
                <div className="space-y-2">
                  {selectedChecklist.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                      {item.checked ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-400" />
                      )}
                      <span className={item.checked ? '' : 'text-gray-500'}>{item.name}</span>
                      <span className="ml-auto text-xs text-gray-400">
                        {getCategoryLabel(item.category)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedChecklist.notes && (
                <div>
                  <Label className="text-gray-500">Observaciones</Label>
                  <p className="p-3 bg-yellow-50 rounded-lg text-gray-700">{selectedChecklist.notes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Missing import
import { Clock } from 'lucide-react';
