import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { FloatingActions } from '@/components/FloatingActions';
import { Dashboard } from '@/sections/Dashboard';
import { Vehicles } from '@/sections/Vehicles';
import { Clients } from '@/sections/Clients';
import { Payments } from '@/sections/Payments';
import { Geolocation } from '@/sections/Geolocation';
import { ChecklistSection } from '@/sections/Checklist';
import { Purchases } from '@/sections/Purchases';
import { Maintenance } from '@/sections/Maintenance';
import { Alerts } from '@/sections/Alerts';
import { Activity } from '@/sections/Activity';
import type { Vehicle, Client, Payment, Purchase, VehicleChecklist, Alert } from '@/types';

// Mock data
const mockVehicles: Vehicle[] = [
  {
    id: '1',
    plate: 'ABC-123',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2020,
    color: 'Blanco Perla',
    mileage: 45230,
    status: 'active',
    driver: 'Juan Pérez',
    income: 12500,
    expenses: 8500,
    location: { lat: -12.0464, lng: -77.0428, lastUpdate: new Date().toISOString() },
  },
  {
    id: '2',
    plate: 'DEF-456',
    brand: 'Honda',
    model: 'Civic',
    year: 2019,
    color: 'Gris Metalizado',
    mileage: 62000,
    status: 'maintenance',
    driver: 'María González',
    income: 8200,
    expenses: 9100,
    location: { lat: -12.0564, lng: -77.0528, lastUpdate: new Date().toISOString() },
  },
  {
    id: '3',
    plate: 'GHI-789',
    brand: 'Ford',
    model: 'Transit',
    year: 2021,
    color: 'Blanco',
    mileage: 28000,
    status: 'active',
    driver: 'Carlos Ruiz',
    income: 15300,
    expenses: 7800,
    location: { lat: -12.0364, lng: -77.0328, lastUpdate: new Date().toISOString() },
  },
  {
    id: '4',
    plate: 'JKL-012',
    brand: 'Hyundai',
    model: 'Accent',
    year: 2018,
    color: 'Rojo',
    mileage: 75000,
    status: 'active',
    driver: 'Ana López',
    income: 9500,
    expenses: 7200,
    location: { lat: -12.0664, lng: -77.0628, lastUpdate: new Date().toISOString() },
  },
  {
    id: '5',
    plate: 'MNO-345',
    brand: 'Chevrolet',
    model: 'Spark',
    year: 2017,
    color: 'Azul',
    mileage: 89000,
    status: 'inactive',
    driver: 'Pedro Martínez',
    income: 8200,
    expenses: 9100,
  },
];

const mockClients: Client[] = [
  {
    id: '1',
    name: 'Empresa Transportes Rápidos S.A.C.',
    email: 'contacto@transportesrapidos.com',
    phone: '+51 1 234 5678',
    document: '20123456789',
    address: 'Av. Industrial 123',
    city: 'Lima',
    type: 'company',
    status: 'active',
    createdAt: '2023-01-15',
    totalRentals: 45,
    totalSpent: 125000,
  },
  {
    id: '2',
    name: 'Carlos Alberto Mendoza',
    email: 'carlos.mendoza@email.com',
    phone: '+51 999 888 777',
    document: '45678912',
    address: 'Calle Los Pinos 456',
    city: 'Lima',
    type: 'individual',
    status: 'active',
    createdAt: '2023-03-20',
    totalRentals: 12,
    totalSpent: 28000,
  },
  {
    id: '3',
    name: 'María Elena Torres',
    email: 'maria.torres@email.com',
    phone: '+51 999 777 666',
    document: '47896523',
    address: 'Jr. Comercio 789',
    city: 'Callao',
    type: 'individual',
    status: 'active',
    createdAt: '2023-06-10',
    totalRentals: 8,
    totalSpent: 18500,
  },
  {
    id: '4',
    name: 'Constructora El Progreso S.A.',
    email: 'admin@elprogreso.com',
    phone: '+51 1 987 6543',
    document: '20987654321',
    address: 'Av. Constructores 456',
    city: 'Lima',
    type: 'company',
    status: 'active',
    createdAt: '2023-08-05',
    totalRentals: 32,
    totalSpent: 95000,
  },
];

const mockPayments: Payment[] = [
  {
    id: '1',
    vehicleId: '1',
    vehiclePlate: 'ABC-123',
    clientId: '1',
    clientName: 'Empresa Transportes Rápidos S.A.C.',
    amount: 2500,
    type: 'rental',
    method: 'transfer',
    date: '2024-04-01',
    description: 'Alquiler mensual abril',
    status: 'completed',
  },
  {
    id: '2',
    vehicleId: '2',
    vehiclePlate: 'DEF-456',
    clientId: '2',
    clientName: 'Carlos Alberto Mendoza',
    amount: 1800,
    type: 'rental',
    method: 'cash',
    date: '2024-04-05',
    description: 'Alquiler semanal',
    status: 'completed',
  },
  {
    id: '3',
    vehicleId: '3',
    vehiclePlate: 'GHI-789',
    clientId: '4',
    clientName: 'Constructora El Progreso S.A.',
    amount: 3500,
    type: 'rental',
    method: 'check',
    date: '2024-04-08',
    description: 'Servicio de flete',
    status: 'pending',
  },
  {
    id: '4',
    vehicleId: '1',
    vehiclePlate: 'ABC-123',
    clientId: '3',
    clientName: 'María Elena Torres',
    amount: 500,
    type: 'deposit',
    method: 'card',
    date: '2024-04-10',
    description: 'Depósito de garantía',
    status: 'completed',
  },
];

const mockPurchases: Purchase[] = [
  {
    id: '1',
    category: 'parts',
    item: 'Filtro de aceite Toyota',
    quantity: 10,
    unitPrice: 25,
    total: 250,
    supplier: 'Autopartes del Perú',
    date: '2024-04-01',
    status: 'received',
    vehicleId: '1',
    description: 'Filtros para mantenimiento preventivo',
  },
  {
    id: '2',
    category: 'fuel',
    item: 'Gasolina 95',
    quantity: 200,
    unitPrice: 18.5,
    total: 3700,
    supplier: 'Primax',
    date: '2024-04-05',
    status: 'received',
    description: 'Carga de combustible para flota',
  },
  {
    id: '3',
    category: 'accessories',
    item: 'GPS Tracker',
    quantity: 5,
    unitPrice: 150,
    total: 750,
    supplier: 'TechSecurity S.A.C.',
    date: '2024-04-08',
    status: 'pending',
    description: 'Rastreadores GPS para nuevos vehículos',
  },
];

const mockChecklists: VehicleChecklist[] = [
  {
    id: '1',
    vehicleId: '1',
    vehiclePlate: 'ABC-123',
    date: '2024-04-01',
    type: 'entry',
    fuelLevel: 75,
    mileage: 45230,
    inspector: 'Luis Sánchez',
    notes: 'Vehículo en buenas condiciones',
    status: 'completed',
    items: [
      { id: '1', name: 'Carrocería', category: 'exterior', checked: true },
      { id: '2', name: 'Parabrisas', category: 'exterior', checked: true },
      { id: '7', name: 'Asientos', category: 'interior', checked: true },
      { id: '13', name: 'Nivel de aceite', category: 'mechanical', checked: true },
    ],
  },
];

const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Seguro por vencer',
    message: 'El seguro del vehículo ABC-123 vence en 3 días.',
    vehicleId: '1',
    date: new Date().toISOString(),
    read: false,
  },
  {
    id: '2',
    type: 'warning',
    title: 'Revisión técnica próxima',
    message: 'La revisión técnica del vehículo DEF-456 vence en 5 días.',
    vehicleId: '2',
    date: new Date(Date.now() - 86400000).toISOString(),
    read: false,
  },
  {
    id: '3',
    type: 'danger',
    title: 'Pérdidas consecutivas',
    message: 'El vehículo MNO-345 tiene pérdidas por 3 meses consecutivos.',
    vehicleId: '5',
    date: new Date(Date.now() - 172800000).toISOString(),
    read: false,
  },
  {
    id: '4',
    type: 'info',
    title: 'Mantenimiento completado',
    message: 'El mantenimiento del vehículo GHI-789 ha sido completado.',
    vehicleId: '3',
    date: new Date(Date.now() - 259200000).toISOString(),
    read: true,
  },
];

type Section = 'dashboard' | 'vehicles' | 'clients' | 'payments' | 'geolocation' | 'checklist' | 'purchases' | 'maintenance' | 'alerts' | 'activity';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>(mockVehicles);
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  const [purchases, setPurchases] = useState<Purchase[]>(mockPurchases);
  const [checklists, setChecklists] = useState<VehicleChecklist[]>(mockChecklists);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  const stats = {
    totalVehicles: vehicles.length,
    activeVehicles: vehicles.filter(v => v.status === 'active').length,
    monthlyIncome: payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0),
    monthlyExpenses: purchases.filter(p => p.status === 'received').reduce((sum, p) => sum + p.total, 0),
    netProfit: 26780,
    incomeTrend: 12,
  };

  // Vehicle handlers
  const handleAddVehicle = (vehicle: Omit<Vehicle, 'id'>) => {
    const newVehicle: Vehicle = {
      ...vehicle,
      id: Date.now().toString(),
    };
    setVehicles([...vehicles, newVehicle]);
  };

  const handleUpdateVehicle = (vehicle: Vehicle) => {
    setVehicles(vehicles.map(v => v.id === vehicle.id ? vehicle : v));
  };

  // Client handlers
  const handleAddClient = (client: Omit<Client, 'id' | 'createdAt' | 'totalRentals' | 'totalSpent'>) => {
    const newClient: Client = {
      ...client,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      totalRentals: 0,
      totalSpent: 0,
    };
    setClients([...clients, newClient]);
  };

  const handleUpdateClient = (client: Client) => {
    setClients(clients.map(c => c.id === client.id ? client : c));
  };

  const handleDeleteClient = (id: string) => {
    setClients(clients.filter(c => c.id !== id));
  };

  // Payment handlers
  const handleAddPayment = (payment: Omit<Payment, 'id'>) => {
    const newPayment: Payment = {
      ...payment,
      id: Date.now().toString(),
    };
    setPayments([...payments, newPayment]);
  };

  // Purchase handlers
  const handleAddPurchase = (purchase: Omit<Purchase, 'id'>) => {
    const newPurchase: Purchase = {
      ...purchase,
      id: Date.now().toString(),
    };
    setPurchases([...purchases, newPurchase]);
  };

  const handleDeletePurchase = (id: string) => {
    setPurchases(purchases.filter(p => p.id !== id));
  };

  // Quick expense handler from sidebar
  const handleQuickExpense = (expense: { vehicleId: string; category: string; amount: number; date: string; provider: string; description: string }) => {
    const categoryMap: Record<string, 'fuel' | 'parts' | 'accessories' | 'equipment' | 'other'> = {
      'fuel': 'fuel',
      'maintenance': 'parts',
      'repairs': 'parts',
      'insurance': 'other',
      'taxes': 'other',
      'other': 'other',
    };
    
    const newPurchase: Purchase = {
      id: Date.now().toString(),
      category: categoryMap[expense.category] || 'other',
      item: expense.category === 'fuel' ? 'Combustible' : 
            expense.category === 'maintenance' ? 'Mantenimiento' :
            expense.category === 'repairs' ? 'Reparaciones' :
            expense.category === 'insurance' ? 'Seguro' :
            expense.category === 'taxes' ? 'Impuestos' : 'Otro',
      quantity: 1,
      unitPrice: expense.amount,
      total: expense.amount,
      supplier: expense.provider || 'Sin proveedor',
      date: expense.date,
      status: 'received',
      vehicleId: expense.vehicleId,
      description: expense.description,
    };
    setPurchases([...purchases, newPurchase]);
    
    // Update vehicle expenses
    setVehicles(vehicles.map(v => 
      v.id === expense.vehicleId 
        ? { ...v, expenses: v.expenses + expense.amount }
        : v
    ));
  };

  // Checklist handlers
  const handleAddChecklist = (checklist: Omit<VehicleChecklist, 'id'>) => {
    const newChecklist: VehicleChecklist = {
      ...checklist,
      id: Date.now().toString(),
    };
    setChecklists([...checklists, newChecklist]);
  };

  // Alert handlers
  const handleMarkAlertAsRead = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, read: true } : a));
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  const handleClearAllAlerts = () => {
    setAlerts(alerts.map(a => ({ ...a, read: true })));
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard vehicles={vehicles} alerts={alerts} stats={stats} />;
      case 'vehicles':
        return (
          <Vehicles
            vehicles={vehicles}
            onUpdateVehicle={handleUpdateVehicle}
            onAddVehicle={handleAddVehicle}
          />
        );
      case 'clients':
        return (
          <Clients
            clients={clients}
            onAddClient={handleAddClient}
            onUpdateClient={handleUpdateClient}
            onDeleteClient={handleDeleteClient}
          />
        );
      case 'payments':
        return (
          <Payments
            payments={payments}
            vehicles={vehicles}
            clients={clients}
            onAddPayment={handleAddPayment}
            onUpdatePayment={() => {}}
          />
        );
      case 'geolocation':
        return <Geolocation vehicles={vehicles} />;
      case 'checklist':
        return (
          <ChecklistSection
            vehicles={vehicles}
            checklists={checklists}
            onAddChecklist={handleAddChecklist}
          />
        );
      case 'purchases':
        return (
          <Purchases
            purchases={purchases}
            vehicles={vehicles}
            onAddPurchase={handleAddPurchase}
            onUpdatePurchase={() => {}}
            onDeletePurchase={handleDeletePurchase}
          />
        );
      case 'maintenance':
        return <Maintenance vehicles={vehicles} />;
      case 'alerts':
        return (
          <Alerts
            alerts={alerts}
            vehicles={vehicles}
            onMarkAsRead={handleMarkAlertAsRead}
            onDeleteAlert={handleDeleteAlert}
            onClearAll={handleClearAllAlerts}
          />
        );
      case 'activity':
        return (
          <Activity
            payments={payments}
            purchases={purchases}
            vehicles={vehicles}
            clients={clients}
            checklists={checklists}
          />
        );
      default:
        return <Dashboard vehicles={vehicles} alerts={alerts} stats={stats} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
        alertCount={alerts.filter(a => !a.read).length}
        vehicles={vehicles}
        clients={clients}
        onAddPayment={handleAddPayment}
        onAddExpense={handleQuickExpense}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {activeSection === 'dashboard' && 'Dashboard'}
                {activeSection === 'vehicles' && 'Flota de Vehículos'}
                {activeSection === 'clients' && 'Clientes'}
                {activeSection === 'payments' && 'Registro de Pagos'}
                {activeSection === 'geolocation' && 'Geolocalización'}
                {activeSection === 'checklist' && 'Checklist de Inspección'}
                {activeSection === 'purchases' && 'Compras'}
                {activeSection === 'maintenance' && 'Mantenimiento'}
                {activeSection === 'alerts' && 'Alertas'}
                {activeSection === 'activity' && 'Historial de Actividad'}
              </h1>
              <p className="text-gray-500">Sistema de Rentabilidad de Flotas</p>
            </div>
          </div>
        </header>
        <div className="p-8">
          {renderSection()}
        </div>
        
        {/* Floating Action Button */}
        <FloatingActions
          onIncome={() => setActiveSection('payments')}
          onExpense={() => setActiveSection('purchases')}
          onNewClient={() => setActiveSection('clients')}
          onNewChecklist={() => setActiveSection('checklist')}
        />
      </main>
    </div>
  );
}

export default App;
