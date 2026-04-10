import { useState } from 'react';
import { Car, Plus, Search, Filter, Eye, Edit2, MapPin, CheckCircle, XCircle } from 'lucide-react';
import type { Vehicle } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface VehiclesProps {
  vehicles: Vehicle[];
  onUpdateVehicle: (vehicle: Vehicle) => void;
  onAddVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
}

export function Vehicles({ vehicles, onUpdateVehicle: _onUpdateVehicle, onAddVehicle }: VehiclesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newVehicle, setNewVehicle] = useState<{
    plate: string;
    brand: string;
    model: string;
    year: number;
    color: string;
    mileage: number;
    status: 'active' | 'maintenance' | 'inactive';
    driver: string;
    income: number;
    expenses: number;
  }>({
    plate: '',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    color: '',
    mileage: 0,
    status: 'active',
    driver: '',
    income: 0,
    expenses: 0,
  });

  const filteredVehicles = vehicles.filter(v => {
    const matchesSearch = v.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         v.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         v.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         v.driver.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || v.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700"><CheckCircle className="w-3 h-3" /> Activo</span>;
      case 'maintenance':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700"><Car className="w-3 h-3" /> Mantenimiento</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700"><XCircle className="w-3 h-3" /> Inactivo</span>;
    }
  };

  const getProfitBadge = (income: number, expenses: number) => {
    const roi = income > 0 ? ((income - expenses) / income * 100) : 0;
    const profit = income - expenses;
    if (roi >= 20) return { class: 'bg-green-100 text-green-700', label: `🟢 ${roi.toFixed(0)}%`, profitClass: 'text-green-600', profitText: `+$${profit.toLocaleString()}` };
    if (roi >= 10) return { class: 'bg-emerald-100 text-emerald-700', label: `🟢 ${roi.toFixed(0)}%`, profitClass: 'text-green-600', profitText: `+$${profit.toLocaleString()}` };
    if (roi >= 0) return { class: 'bg-yellow-100 text-yellow-700', label: `🟡 ${roi.toFixed(0)}%`, profitClass: 'text-yellow-600', profitText: `+$${profit.toLocaleString()}` };
    return { class: 'bg-red-100 text-red-700', label: `🔴 ${roi.toFixed(0)}%`, profitClass: 'text-red-600', profitText: `-$${Math.abs(profit).toLocaleString()}` };
  };

  const handleAddVehicle = () => {
    onAddVehicle(newVehicle);
    setIsAddDialogOpen(false);
    setNewVehicle({
      plate: '',
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      color: '',
      mileage: 0,
      status: 'active',
      driver: '',
      income: 0,
      expenses: 0,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-900">Flota de Vehículos</h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Vehículo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Agregar Nuevo Vehículo</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="plate">Placa *</Label>
                <Input
                  id="plate"
                  value={newVehicle.plate}
                  onChange={(e) => setNewVehicle({ ...newVehicle, plate: e.target.value })}
                  placeholder="ABC-123"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="brand">Marca *</Label>
                <Input
                  id="brand"
                  value={newVehicle.brand}
                  onChange={(e) => setNewVehicle({ ...newVehicle, brand: e.target.value })}
                  placeholder="Toyota"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">Modelo *</Label>
                <Input
                  id="model"
                  value={newVehicle.model}
                  onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                  placeholder="Corolla"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Año</Label>
                <Input
                  id="year"
                  type="number"
                  value={newVehicle.year}
                  onChange={(e) => setNewVehicle({ ...newVehicle, year: parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Input
                  id="color"
                  value={newVehicle.color}
                  onChange={(e) => setNewVehicle({ ...newVehicle, color: e.target.value })}
                  placeholder="Blanco"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mileage">Kilometraje</Label>
                <Input
                  id="mileage"
                  type="number"
                  value={newVehicle.mileage}
                  onChange={(e) => setNewVehicle({ ...newVehicle, mileage: parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="driver">Conductor Asignado</Label>
                <Input
                  id="driver"
                  value={newVehicle.driver}
                  onChange={(e) => setNewVehicle({ ...newVehicle, driver: e.target.value })}
                  placeholder="Nombre del conductor"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Estado</Label>
                <Select
                  value={newVehicle.status}
                  onValueChange={(value: 'active' | 'maintenance' | 'inactive') => setNewVehicle({ ...newVehicle, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Activo</SelectItem>
                    <SelectItem value="maintenance">Mantenimiento</SelectItem>
                    <SelectItem value="inactive">Inactivo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddVehicle} className="bg-blue-600 hover:bg-blue-700">
                Guardar Vehículo
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Buscar por placa, marca, modelo o conductor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="active">Activos</SelectItem>
              <SelectItem value="maintenance">Mantenimiento</SelectItem>
              <SelectItem value="inactive">Inactivos</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVehicles.map((vehicle) => {
          const badge = getProfitBadge(vehicle.income, vehicle.expenses);
          return (
            <div key={vehicle.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-40 bg-gray-100 flex items-center justify-center relative">
                <Car className="w-16 h-16 text-gray-400" />
                <div className="absolute top-4 right-4">
                  {getStatusBadge(vehicle.status)}
                </div>
                {vehicle.location && (
                  <div className="absolute bottom-4 left-4 flex items-center gap-1 text-sm text-gray-600 bg-white/90 px-2 py-1 rounded-lg">
                    <MapPin className="w-4 h-4" />
                    GPS Activo
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-lg font-mono font-bold text-sm mb-2">
                  {vehicle.plate}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{vehicle.brand} {vehicle.model}</h3>
                <p className="text-sm text-gray-500">{vehicle.mileage.toLocaleString()} km • {vehicle.color}</p>
                <p className="text-sm text-gray-500 mt-1">
                  <span className="inline-flex items-center gap-1">
                    <Car className="w-4 h-4" />
                    {vehicle.driver || 'Sin conductor'}
                  </span>
                </p>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-gray-500">Rentabilidad</div>
                      <div className="text-xs text-gray-600">Ingresos: ${vehicle.income.toLocaleString()}</div>
                      <div className="text-xs text-gray-600">Gastos: ${vehicle.expenses.toLocaleString()}</div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${badge.class}`}>
                        {badge.label}
                      </span>
                      <div className={`text-sm font-bold mt-1 ${badge.profitClass}`}>
                        {badge.profitText}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                    <Eye className="w-4 h-4" />
                    Ver
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                    <Edit2 className="w-4 h-4" />
                    Editar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredVehicles.length === 0 && (
        <div className="text-center py-12">
          <Car className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No se encontraron vehículos</h3>
          <p className="text-gray-500">Intenta con otros filtros de búsqueda</p>
        </div>
      )}
    </div>
  );
}
