import { useState } from 'react';
import { 
  LayoutDashboard, 
  Car, 
  Users, 
  CreditCard, 
  MapPin, 
  ClipboardCheck, 
  ShoppingCart,
  Wrench,
  Bell,
  TrendingUp,
  TrendingDown,
  DollarSign,
  History,
  ChevronLeft,
  ChevronRight,
  Menu
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { Vehicle, Client } from '@/types';

type Section = 'dashboard' | 'vehicles' | 'clients' | 'payments' | 'geolocation' | 'checklist' | 'purchases' | 'maintenance' | 'alerts' | 'activity';

interface SidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
  alertCount: number;
  vehicles: Vehicle[];
  clients: Client[];
  onAddPayment: (payment: Omit<import('@/types').Payment, 'id'>) => void;
  onAddExpense: (expense: { vehicleId: string; category: string; amount: number; date: string; provider: string; description: string }) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const navItems = [
  { id: 'dashboard' as Section, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'vehicles' as Section, label: 'Flota', icon: Car },
  { id: 'clients' as Section, label: 'Clientes', icon: Users },
  { id: 'payments' as Section, label: 'Pagos', icon: CreditCard },
  { id: 'geolocation' as Section, label: 'Geolocalización', icon: MapPin },
  { id: 'checklist' as Section, label: 'Checklist', icon: ClipboardCheck },
  { id: 'purchases' as Section, label: 'Compras', icon: ShoppingCart },
  { id: 'maintenance' as Section, label: 'Mantenimiento', icon: Wrench },
  { id: 'alerts' as Section, label: 'Alertas', icon: Bell, badge: true },
  { id: 'activity' as Section, label: 'Actividad', icon: History },
];

export function Sidebar({ 
  activeSection, 
  onSectionChange, 
  alertCount, 
  vehicles, 
  clients, 
  onAddPayment, 
  onAddExpense,
  isCollapsed,
  onToggleCollapse 
}: SidebarProps) {
  const [incomeModalOpen, setIncomeModalOpen] = useState(false);
  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  
  const [incomeData, setIncomeData] = useState<{
    vehicleId: string;
    clientId: string;
    amount: number;
    type: 'rental' | 'deposit' | 'fine' | 'other';
    method: 'cash' | 'card' | 'transfer' | 'check';
    date: string;
    description: string;
  }>({
    vehicleId: '',
    clientId: '',
    amount: 0,
    type: 'rental',
    method: 'cash',
    date: new Date().toISOString().split('T')[0],
    description: '',
  });
  
  const [expenseData, setExpenseData] = useState({
    vehicleId: '',
    category: 'fuel',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    provider: '',
    description: '',
  });

  const handleIncomeSubmit = () => {
    const vehicle = vehicles.find(v => v.id === incomeData.vehicleId);
    const client = clients.find(c => c.id === incomeData.clientId);
    onAddPayment({
      ...incomeData,
      status: 'completed',
      vehiclePlate: vehicle?.plate || '',
      clientName: client?.name || '',
    });
    setIncomeModalOpen(false);
    setIncomeData({
      vehicleId: '',
      clientId: '',
      amount: 0,
      type: 'rental',
      method: 'cash',
      date: new Date().toISOString().split('T')[0],
      description: '',
    });
  };

  const handleExpenseSubmit = () => {
    onAddExpense(expenseData);
    setExpenseModalOpen(false);
    setExpenseData({
      vehicleId: '',
      category: 'fuel',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      provider: '',
      description: '',
    });
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={onToggleCollapse}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center border border-gray-200"
      >
        <Menu className="w-5 h-5 text-gray-600" />
      </button>

      {/* Sidebar */}
      <aside className={cn(
        "bg-white border-r border-gray-200 fixed h-screen overflow-y-auto transition-all duration-300 z-40",
        isCollapsed ? "w-20" : "w-64"
      )}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
              <div className="text-xl font-bold">
                Fleet<span className="text-blue-600">Pro</span>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mx-auto">
              <Car className="w-5 h-5 text-white" />
            </div>
          )}
          {!isCollapsed && (
            <button
              onClick={onToggleCollapse}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
          )}
        </div>
        
        {/* Toggle button when collapsed */}
        {isCollapsed && (
          <button
            onClick={onToggleCollapse}
            className="w-full py-3 flex justify-center hover:bg-gray-50 border-b border-gray-200"
          >
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        )}
        
        <nav className="p-2">
          <div className="space-y-1">
            {!isCollapsed && (
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
                Principal
              </div>
            )}
            {navItems.slice(0, 2).map((item) => (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  activeSection === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  isCollapsed && "justify-center px-2"
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            ))}
          </div>
          
          <div className="mt-4 space-y-1">
            {!isCollapsed && (
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
                Operaciones
              </div>
            )}
            {navItems.slice(2, 7).map((item) => (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  activeSection === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  isCollapsed && "justify-center px-2"
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            ))}
          </div>
          
          <div className="mt-4 space-y-1">
            {!isCollapsed && (
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
                Gestión
              </div>
            )}
            {navItems.slice(7).map((item) => (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  activeSection === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  isCollapsed && "justify-center px-2"
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <div className="relative">
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {item.badge && alertCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {alertCount > 9 ? '9+' : alertCount}
                    </span>
                  )}
                </div>
                {!isCollapsed && (
                  <>
                    <span>{item.label}</span>
                    {item.badge && alertCount > 0 && (
                      <span className="ml-auto bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-semibold">
                        {alertCount}
                      </span>
                    )}
                  </>
                )}
              </button>
            ))}
          </div>
        </nav>
        
        {/* Quick Actions - Only show when expanded */}
        {!isCollapsed && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
            <div className="flex gap-2">
              <button 
                onClick={() => setIncomeModalOpen(true)}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
              >
                <TrendingUp className="w-4 h-4" />
                Ingreso
              </button>
              <button 
                onClick={() => setExpenseModalOpen(true)}
                className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                <TrendingDown className="w-4 h-4" />
                Gasto
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Income Modal */}
      <Dialog open={incomeModalOpen} onOpenChange={setIncomeModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-green-600">
              <TrendingUp className="w-5 h-5" />
              Registrar Ingreso Rápido
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vehículo *</Label>
                <Select
                  value={incomeData.vehicleId}
                  onValueChange={(value) => setIncomeData({ ...incomeData, vehicleId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map(v => (
                      <SelectItem key={v.id} value={v.id}>{v.plate} - {v.brand}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Cliente *</Label>
                <Select
                  value={incomeData.clientId}
                  onValueChange={(value) => setIncomeData({ ...incomeData, clientId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map(c => (
                      <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Monto *</Label>
                <Input
                  type="number"
                  value={incomeData.amount}
                  onChange={(e) => setIncomeData({ ...incomeData, amount: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label>Fecha *</Label>
                <Input
                  type="date"
                  value={incomeData.date}
                  onChange={(e) => setIncomeData({ ...incomeData, date: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tipo *</Label>
                <Select
                  value={incomeData.type}
                  onValueChange={(value: 'rental' | 'deposit' | 'fine' | 'other') => setIncomeData({ ...incomeData, type: value })}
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
                <Label>Método *</Label>
                <Select
                  value={incomeData.method}
                  onValueChange={(value: 'cash' | 'card' | 'transfer' | 'check') => setIncomeData({ ...incomeData, method: value })}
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
            </div>
            <div className="space-y-2">
              <Label>Descripción</Label>
              <Textarea
                value={incomeData.description}
                onChange={(e) => setIncomeData({ ...incomeData, description: e.target.value })}
                placeholder="Detalles adicionales..."
                rows={2}
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIncomeModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleIncomeSubmit} className="bg-green-600 hover:bg-green-700">
              <DollarSign className="w-4 h-4 mr-2" />
              Guardar Ingreso
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Expense Modal */}
      <Dialog open={expenseModalOpen} onOpenChange={setExpenseModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <TrendingDown className="w-5 h-5" />
              Registrar Gasto Rápido
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vehículo *</Label>
                <Select
                  value={expenseData.vehicleId}
                  onValueChange={(value) => setExpenseData({ ...expenseData, vehicleId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map(v => (
                      <SelectItem key={v.id} value={v.id}>{v.plate} - {v.brand}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Categoría *</Label>
                <Select
                  value={expenseData.category}
                  onValueChange={(value) => setExpenseData({ ...expenseData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fuel">Combustible</SelectItem>
                    <SelectItem value="maintenance">Mantenimiento</SelectItem>
                    <SelectItem value="repairs">Reparaciones</SelectItem>
                    <SelectItem value="insurance">Seguro</SelectItem>
                    <SelectItem value="taxes">Impuestos</SelectItem>
                    <SelectItem value="other">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Monto *</Label>
                <Input
                  type="number"
                  value={expenseData.amount}
                  onChange={(e) => setExpenseData({ ...expenseData, amount: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label>Fecha *</Label>
                <Input
                  type="date"
                  value={expenseData.date}
                  onChange={(e) => setExpenseData({ ...expenseData, date: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Proveedor / Taller</Label>
              <Input
                value={expenseData.provider}
                onChange={(e) => setExpenseData({ ...expenseData, provider: e.target.value })}
                placeholder="Shell, Copec, Taller..."
              />
            </div>
            <div className="space-y-2">
              <Label>Descripción</Label>
              <Textarea
                value={expenseData.description}
                onChange={(e) => setExpenseData({ ...expenseData, description: e.target.value })}
                placeholder="Detalles del gasto..."
                rows={2}
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setExpenseModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleExpenseSubmit} className="bg-red-600 hover:bg-red-700">
              <DollarSign className="w-4 h-4 mr-2" />
              Guardar Gasto
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
