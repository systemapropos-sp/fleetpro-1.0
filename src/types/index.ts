// Tipos de datos para FleetPro

export interface Vehicle {
  id: string;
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
  image?: string;
  location?: {
    lat: number;
    lng: number;
    lastUpdate: string;
  };
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  document: string;
  address: string;
  city: string;
  type: 'individual' | 'company';
  status: 'active' | 'inactive';
  createdAt: string;
  totalRentals: number;
  totalSpent: number;
}

export interface Payment {
  id: string;
  vehicleId: string;
  vehiclePlate: string;
  clientId?: string;
  clientName?: string;
  amount: number;
  type: 'rental' | 'deposit' | 'fine' | 'other';
  method: 'cash' | 'card' | 'transfer' | 'check';
  date: string;
  description: string;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface Expense {
  id: string;
  vehicleId: string;
  vehiclePlate: string;
  category: 'fuel' | 'maintenance' | 'repairs' | 'insurance' | 'taxes' | 'parts' | 'other';
  amount: number;
  date: string;
  provider: string;
  description: string;
  receipt?: string;
}

export interface Purchase {
  id: string;
  category: 'parts' | 'fuel' | 'accessories' | 'equipment' | 'other';
  item: string;
  quantity: number;
  unitPrice: number;
  total: number;
  supplier: string;
  date: string;
  status: 'pending' | 'received' | 'cancelled';
  vehicleId?: string;
  description: string;
}

export interface ChecklistItem {
  id: string;
  name: string;
  category: 'exterior' | 'interior' | 'mechanical' | 'documents';
  checked: boolean;
  notes?: string;
}

export interface VehicleChecklist {
  id: string;
  vehicleId: string;
  vehiclePlate: string;
  date: string;
  type: 'entry' | 'exit' | 'routine';
  items: ChecklistItem[];
  fuelLevel: number;
  mileage: number;
  inspector: string;
  notes: string;
  status: 'pending' | 'completed' | 'issues';
}

export interface Alert {
  id: string;
  type: 'warning' | 'danger' | 'info';
  title: string;
  message: string;
  vehicleId?: string;
  date: string;
  read: boolean;
}
