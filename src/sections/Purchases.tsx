import { useState } from 'react';
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  Package, 
  CheckCircle, 
  XCircle, 
  Clock,
  Calendar,
  Car,
  Eye,
  Edit2,
  Trash2,
  TrendingDown
} from 'lucide-react';
import type { Purchase, Vehicle } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

interface PurchasesProps {
  purchases: Purchase[];
  vehicles: Vehicle[];
  onAddPurchase: (purchase: Omit<Purchase, 'id'>) => void;
  onUpdatePurchase: (purchase: Purchase) => void;
  onDeletePurchase: (id: string) => void;
}

export function Purchases({ purchases, vehicles, onAddPurchase, onUpdatePurchase: _onUpdatePurchase, onDeletePurchase }: PurchasesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedPurchase, setSelectedPurchase] = useState<Purchase | null>(null);
  const [newPurchase, setNewPurchase] = useState<{
    category: 'parts' | 'fuel' | 'accessories' | 'equipment' | 'other';
    item: string;
    quantity: number;
    unitPrice: number;
    supplier: string;
    date: string;
    status: 'pending' | 'received' | 'cancelled';
    vehicleId: string;
    description: string;
  }>({
    category: 'parts',
    item: '',
    quantity: 1,
    unitPrice: 0,
    supplier: '',
    date: new Date().toISOString().split('T')[0],
    status: 'pending',
    vehicleId: '',
    description: '',
  });

  const filteredPurchases = purchases.filter(p => {
    const matchesSearch = 
      p.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const totalSpent = purchases.filter(p => p.status === 'received').reduce((sum, p) => sum + p.total, 0);
  const totalPending = purchases.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.total, 0);

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'parts': return 'Repuestos';
      case 'fuel': return 'Combustible';
      case 'accessories': return 'Accesorios';
      case 'equipment': return 'Equipamiento';
      default: return 'Otro';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'parts': return <Package className="w-4 h-4" />;
      case 'fuel': return <TrendingDown className="w-4 h-4" />;
      case 'accessories': return <ShoppingCart className="w-4 h-4" />;
      case 'equipment': return <Car className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'received':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700"><CheckCircle className="w-3 h-3" /> Recibido</span>;
      case 'pending':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700"><Clock className="w-3 h-3" /> Pendiente</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700"><XCircle className="w-3 h-3" /> Cancelado</span>;
    }
  };

  const handleAddPurchase = () => {
    onAddPurchase({
      ...newPurchase,
      total: newPurchase.quantity * newPurchase.unitPrice,
    });
    setIsAddDialogOpen(false);
    setNewPurchase({
      category: 'parts',
      item: '',
      quantity: 1,
      unitPrice: 0,
      supplier: '',
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      vehicleId: '',
      description: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Compras</h2>
          <p className="text-gray-500">Gestión de compras y proveedores</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Nueva Compra
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Registrar Nueva Compra</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>Categoría *</Label>
                <Select
                  value={newPurchase.category}
                  onValueChange={(value: 'parts' | 'fuel' | 'accessories' | 'equipment' | 'other') => 
                    setNewPurchase({ ...newPurchase, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="parts">Repuestos</SelectItem>
                    <SelectItem value="fuel">Combustible</SelectItem>
                    <SelectItem value="accessories">Accesorios</SelectItem>
                    <SelectItem value="equipment">Equipamiento</SelectItem>
                    <SelectItem value="other">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Vehículo (Opcional)</Label>
                <Select
                  value={newPurchase.vehicleId}
                  onValueChange={(value) => setNewPurchase({ ...newPurchase, vehicleId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar vehículo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Ninguno</SelectItem>
                    {vehicles.map(v => (
                      <SelectItem key={v.id} value={v.id}>{v.plate} - {v.brand} {v.model}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Item / Producto *</Label>
                <Input
                  value={newPurchase.item}
                  onChange={(e) => setNewPurchase({ ...newPurchase, item: e.target.value })}
                  placeholder="Nombre del producto o servicio"
                />
              </div>
              <div className="space-y-2">
                <Label>Cantidad *</Label>
                <Input
                  type="number"
                  min="1"
                  value={newPurchase.quantity}
                  onChange={(e) => setNewPurchase({ ...newPurchase, quantity: parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label>Precio Unitario *</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={newPurchase.unitPrice}
                  onChange={(e) => setNewPurchase({ ...newPurchase, unitPrice: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label>Proveedor *</Label>
                <Input
                  value={newPurchase.supplier}
                  onChange={(e) => setNewPurchase({ ...newPurchase, supplier: e.target.value })}
                  placeholder="Nombre del proveedor"
                />
              </div>
              <div className="space-y-2">
                <Label>Fecha *</Label>
                <Input
                  type="date"
                  value={newPurchase.date}
                  onChange={(e) => setNewPurchase({ ...newPurchase, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Estado *</Label>
                <Select
                  value={newPurchase.status}
                  onValueChange={(value: 'pending' | 'received' | 'cancelled') => 
                    setNewPurchase({ ...newPurchase, status: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pendiente</SelectItem>
                    <SelectItem value="received">Recibido</SelectItem>
                    <SelectItem value="cancelled">Cancelado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Total Estimado</Label>
                <div className="text-2xl font-bold text-blue-600">
                  ${(newPurchase.quantity * newPurchase.unitPrice).toLocaleString()}
                </div>
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Descripción</Label>
                <Textarea
                  value={newPurchase.description}
                  onChange={(e) => setNewPurchase({ ...newPurchase, description: e.target.value })}
                  placeholder="Detalles adicionales..."
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAddPurchase} className="bg-blue-600 hover:bg-blue-700">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Guardar Compra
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
              <ShoppingCart className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{purchases.length}</div>
              <div className="text-sm text-gray-500">Total Compras</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">${totalSpent.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Compras Recibidas</div>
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
              <div className="text-sm text-gray-500">Compras Pendientes</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {purchases.filter(p => p.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-500">Órdenes Pendientes</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Buscar por item, proveedor o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="parts">Repuestos</SelectItem>
            <SelectItem value="fuel">Combustible</SelectItem>
            <SelectItem value="accessories">Accesorios</SelectItem>
            <SelectItem value="equipment">Equipamiento</SelectItem>
            <SelectItem value="other">Otro</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="pending">Pendientes</SelectItem>
            <SelectItem value="received">Recibidos</SelectItem>
            <SelectItem value="cancelled">Cancelados</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Purchases Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <Tabs defaultValue="all" className="w-full">
          <div className="px-6 pt-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">Todas</TabsTrigger>
              <TabsTrigger value="received">Recibidas</TabsTrigger>
              <TabsTrigger value="pending">Pendientes</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="all" className="mt-0">
            <PurchasesTable 
              purchases={filteredPurchases} 
              vehicles={vehicles}
              getCategoryLabel={getCategoryLabel}
              getCategoryIcon={getCategoryIcon}
              getStatusBadge={getStatusBadge}
              onView={setSelectedPurchase}
              onDelete={onDeletePurchase}
            />
          </TabsContent>
          <TabsContent value="received" className="mt-0">
            <PurchasesTable 
              purchases={filteredPurchases.filter(p => p.status === 'received')} 
              vehicles={vehicles}
              getCategoryLabel={getCategoryLabel}
              getCategoryIcon={getCategoryIcon}
              getStatusBadge={getStatusBadge}
              onView={setSelectedPurchase}
              onDelete={onDeletePurchase}
            />
          </TabsContent>
          <TabsContent value="pending" className="mt-0">
            <PurchasesTable 
              purchases={filteredPurchases.filter(p => p.status === 'pending')} 
              vehicles={vehicles}
              getCategoryLabel={getCategoryLabel}
              getCategoryIcon={getCategoryIcon}
              getStatusBadge={getStatusBadge}
              onView={setSelectedPurchase}
              onDelete={onDeletePurchase}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Purchase Detail Dialog */}
      <Dialog open={!!selectedPurchase} onOpenChange={() => setSelectedPurchase(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Detalles de la Compra</DialogTitle>
          </DialogHeader>
          {selectedPurchase && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  {getCategoryIcon(selectedPurchase.category)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedPurchase.item}</h3>
                  <p className="text-gray-500">{getCategoryLabel(selectedPurchase.category)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500">Proveedor</Label>
                  <p className="font-medium">{selectedPurchase.supplier}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Fecha</Label>
                  <p className="font-medium">{new Date(selectedPurchase.date).toLocaleDateString()}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Cantidad</Label>
                  <p className="font-medium">{selectedPurchase.quantity}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Precio Unitario</Label>
                  <p className="font-medium">${selectedPurchase.unitPrice.toLocaleString()}</p>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <Label className="text-blue-700">Total</Label>
                <p className="text-3xl font-bold text-blue-900">${selectedPurchase.total.toLocaleString()}</p>
              </div>

              <div>
                <Label className="text-gray-500">Estado</Label>
                <div className="mt-1">{getStatusBadge(selectedPurchase.status)}</div>
              </div>

              {selectedPurchase.vehicleId && (
                <div>
                  <Label className="text-gray-500">Vehículo Asociado</Label>
                  {(() => {
                    const vehicle = vehicles.find(v => v.id === selectedPurchase.vehicleId);
                    return (
                      <p className="font-medium flex items-center gap-2">
                        <Car className="w-4 h-4" />
                        {vehicle?.plate} - {vehicle?.brand} {vehicle?.model}
                      </p>
                    );
                  })()}
                </div>
              )}

              {selectedPurchase.description && (
                <div>
                  <Label className="text-gray-500">Descripción</Label>
                  <p className="p-3 bg-gray-50 rounded-lg text-gray-700">{selectedPurchase.description}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

interface PurchasesTableProps {
  purchases: Purchase[];
  vehicles: Vehicle[];
  getCategoryLabel: (category: string) => string;
  getCategoryIcon: (category: string) => React.ReactNode;
  getStatusBadge: (status: string) => React.ReactNode;
  onView: (purchase: Purchase) => void;
  onDelete: (id: string) => void;
}

function PurchasesTable({ purchases, vehicles: _vehicles, getCategoryLabel, getCategoryIcon, getStatusBadge, onView, onDelete }: PurchasesTableProps) {
  if (purchases.length === 0) {
    return (
      <div className="text-center py-12">
        <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900">No se encontraron compras</h3>
        <p className="text-gray-500">No hay compras registradas en esta categoría</p>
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
              Item
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Categoría
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Cantidad
            </th>
            <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Total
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
          {purchases.map((purchase) => (
            <tr key={purchase.id} className="hover:bg-gray-50">
              <td className="px-6 py-4">
                <div className="flex items-center gap-2 text-sm text-gray-900">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  {new Date(purchase.date).toLocaleDateString()}
                </div>
              </td>
              <td className="px-6 py-4">
                <div>
                  <div className="font-medium text-gray-900">{purchase.item}</div>
                  <div className="text-sm text-gray-500">{purchase.supplier}</div>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                  {getCategoryIcon(purchase.category)}
                  {getCategoryLabel(purchase.category)}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-900">
                {purchase.quantity}
              </td>
              <td className="px-6 py-4">
                <span className="text-lg font-bold text-gray-900">
                  ${purchase.total.toLocaleString()}
                </span>
              </td>
              <td className="px-6 py-4">
                {getStatusBadge(purchase.status)}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onView(purchase)}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => onDelete(purchase.id)}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
