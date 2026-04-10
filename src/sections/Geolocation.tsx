import { useState } from 'react';
import { MapPin, Car, Navigation, Clock, Battery, Signal, RefreshCw, Locate, Eye, Route } from 'lucide-react';
import type { Vehicle } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Import Leaflet CSS and types
import 'leaflet/dist/leaflet.css';

interface GeolocationProps {
  vehicles: Vehicle[];
}

// Mock map component since we can't use actual Leaflet in this environment
function Map({ vehicles, selectedVehicle, onVehicleSelect }: { 
  vehicles: Vehicle[]; 
  selectedVehicle: Vehicle | null;
  onVehicleSelect: (vehicle: Vehicle) => void;
}) {
  return (
    <div className="w-full h-full bg-gray-100 relative overflow-hidden rounded-xl">
      {/* Mock Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
        {/* Grid lines to simulate map */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        
        {/* Mock roads */}
        <svg className="absolute inset-0 w-full h-full">
          <line x1="10%" y1="20%" x2="90%" y2="20%" stroke="#cbd5e1" strokeWidth="8" />
          <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="#cbd5e1" strokeWidth="8" />
          <line x1="10%" y1="80%" x2="90%" y2="80%" stroke="#cbd5e1" strokeWidth="8" />
          <line x1="25%" y1="10%" x2="25%" y2="90%" stroke="#cbd5e1" strokeWidth="8" />
          <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="#cbd5e1" strokeWidth="8" />
          <line x1="75%" y1="10%" x2="75%" y2="90%" stroke="#cbd5e1" strokeWidth="8" />
        </svg>

        {/* Vehicle markers */}
        {vehicles.filter(v => v.location).map((vehicle, index) => {
          const positions = [
            { left: '25%', top: '25%' },
            { left: '50%', top: '35%' },
            { left: '75%', top: '55%' },
            { left: '35%', top: '70%' },
            { left: '60%', top: '80%' },
            { left: '80%', top: '30%' },
          ];
          const pos = positions[index % positions.length];
          const isSelected = selectedVehicle?.id === vehicle.id;
          
          return (
            <button
              key={vehicle.id}
              onClick={() => onVehicleSelect(vehicle)}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                isSelected ? 'scale-125 z-10' : 'hover:scale-110'
              }`}
              style={{ left: pos.left, top: pos.top }}
            >
              <div className={`relative ${isSelected ? 'animate-bounce' : ''}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                  vehicle.status === 'active' ? 'bg-green-500' : 
                  vehicle.status === 'maintenance' ? 'bg-yellow-500' : 'bg-gray-500'
                }`}>
                  <Car className="w-5 h-5 text-white" />
                </div>
                {isSelected && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white" />
                )}
                {/* Pulse animation */}
                <div className="absolute inset-0 rounded-full animate-ping opacity-30 bg-current" />
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                {vehicle.plate}
              </div>
            </button>
          );
        })}
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50">
          <Navigation className="w-5 h-5 text-gray-600" />
        </button>
        <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50">
          <Locate className="w-5 h-5 text-gray-600" />
        </button>
        <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50">
          <Route className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg shadow-md p-3">
        <div className="text-sm font-medium text-gray-700 mb-2">Leyenda</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span>Activo</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span>Mantenimiento</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 rounded-full bg-gray-500" />
            <span>Inactivo</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Geolocation({ vehicles }: GeolocationProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const vehiclesWithLocation = vehicles.filter(v => v.location);
  
  const filteredVehicles = vehiclesWithLocation.filter(v => 
    v.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdate(new Date());
    }, 1500);
  };

  const activeVehicles = vehiclesWithLocation.filter(v => v.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Geolocalización</h2>
          <p className="text-gray-500">Seguimiento en tiempo real de la flota</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-500">
            Última actualización: {lastUpdate.toLocaleTimeString()}
          </div>
          <Button 
            variant="outline" 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{vehiclesWithLocation.length}</div>
              <div className="text-sm text-gray-500">Vehículos con GPS</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Car className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{activeVehicles}</div>
              <div className="text-sm text-gray-500">En movimiento</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Battery className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">85%</div>
              <div className="text-sm text-gray-500">Batería promedio</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Signal className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">98%</div>
              <div className="text-sm text-gray-500">Señal GPS</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Map */}
        <div className="lg:col-span-2 h-full">
          <Map 
            vehicles={filteredVehicles} 
            selectedVehicle={selectedVehicle}
            onVehicleSelect={setSelectedVehicle}
          />
        </div>

        {/* Vehicle List */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <Input
              placeholder="Buscar vehículo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="divide-y divide-gray-200">
              {filteredVehicles.map((vehicle) => (
                <button
                  key={vehicle.id}
                  onClick={() => setSelectedVehicle(vehicle)}
                  className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                    selectedVehicle?.id === vehicle.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        vehicle.status === 'active' ? 'bg-green-100' : 
                        vehicle.status === 'maintenance' ? 'bg-yellow-100' : 'bg-gray-100'
                      }`}>
                        <Car className={`w-5 h-5 ${
                          vehicle.status === 'active' ? 'text-green-600' : 
                          vehicle.status === 'maintenance' ? 'text-yellow-600' : 'text-gray-600'
                        }`} />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{vehicle.plate}</div>
                        <div className="text-sm text-gray-500">{vehicle.brand} {vehicle.model}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock className="w-3 h-3" />
                        {vehicle.location?.lastUpdate ? 
                          new Date(vehicle.location.lastUpdate).toLocaleTimeString() : 
                          'N/A'
                        }
                      </div>
                    </div>
                  </div>
                  {vehicle.location && (
                    <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      Lat: {vehicle.location.lat.toFixed(4)}, Lng: {vehicle.location.lng.toFixed(4)}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle Detail Dialog */}
      <Dialog open={!!selectedVehicle} onOpenChange={() => setSelectedVehicle(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Detalles del Vehículo</DialogTitle>
          </DialogHeader>
          {selectedVehicle && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                  selectedVehicle.status === 'active' ? 'bg-green-100' : 
                  selectedVehicle.status === 'maintenance' ? 'bg-yellow-100' : 'bg-gray-100'
                }`}>
                  <Car className={`w-8 h-8 ${
                    selectedVehicle.status === 'active' ? 'text-green-600' : 
                    selectedVehicle.status === 'maintenance' ? 'text-yellow-600' : 'text-gray-600'
                  }`} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedVehicle.plate}</h3>
                  <p className="text-gray-500">{selectedVehicle.brand} {selectedVehicle.model}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500">Estado</Label>
                  <p className="font-medium capitalize">{selectedVehicle.status}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Conductor</Label>
                  <p className="font-medium">{selectedVehicle.driver || 'No asignado'}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Kilometraje</Label>
                  <p className="font-medium">{selectedVehicle.mileage.toLocaleString()} km</p>
                </div>
                <div>
                  <Label className="text-gray-500">Última actualización</Label>
                  <p className="font-medium">
                    {selectedVehicle.location?.lastUpdate ? 
                      new Date(selectedVehicle.location.lastUpdate).toLocaleString() : 
                      'N/A'
                    }
                  </p>
                </div>
              </div>

              {selectedVehicle.location && (
                <div className="p-4 bg-blue-50 rounded-lg">
                  <Label className="text-blue-700 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Ubicación Actual
                  </Label>
                  <p className="text-blue-900 font-mono mt-1">
                    Latitud: {selectedVehicle.location.lat.toFixed(6)}<br />
                    Longitud: {selectedVehicle.location.lng.toFixed(6)}
                  </p>
                </div>
              )}

              <div className="flex gap-2">
                <Button className="flex-1" variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  Ver Historial
                </Button>
                <Button className="flex-1" variant="outline">
                  <Route className="w-4 h-4 mr-2" />
                  Ver Ruta
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
