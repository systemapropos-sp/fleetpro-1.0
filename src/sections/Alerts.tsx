import { useState } from 'react';
import { 
  Bell, 
  CheckCircle, 
  AlertTriangle, 
  AlertCircle,
  Car,
  Calendar,
  Clock,
  Trash2,
  Eye,
  Filter
} from 'lucide-react';
import type { Alert, Vehicle } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface AlertsProps {
  alerts: Alert[];
  vehicles: Vehicle[];
  onMarkAsRead: (id: string) => void;
  onDeleteAlert: (id: string) => void;
  onClearAll: () => void;
}

export function Alerts({ alerts, vehicles, onMarkAsRead, onDeleteAlert, onClearAll }: AlertsProps) {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  const filteredAlerts = alerts.filter(a => {
    const matchesType = typeFilter === 'all' || a.type === typeFilter;
    return matchesType;
  });

  const unreadCount = alerts.filter(a => !a.read).length;
  const warningCount = alerts.filter(a => a.type === 'warning').length;
  const dangerCount = alerts.filter(a => a.type === 'danger').length;
  const infoCount = alerts.filter(a => a.type === 'info').length;

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'danger':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default:
        return <Bell className="w-5 h-5 text-blue-500" />;
    }
  };

  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'danger':
        return 'bg-red-50 border-red-200 hover:bg-red-100';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100';
      default:
        return 'bg-blue-50 border-blue-200 hover:bg-blue-100';
    }
  };

  const getBadgeStyles = (type: string) => {
    switch (type) {
      case 'danger':
        return 'bg-red-100 text-red-700';
      case 'warning':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Alertas</h2>
          <p className="text-gray-500">Notificaciones y recordatorios del sistema</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={onClearAll}>
            <CheckCircle className="w-4 h-4 mr-2" />
            Marcar todas como leídas
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{alerts.length}</div>
              <div className="text-sm text-gray-500">Total Alertas</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">{dangerCount}</div>
              <div className="text-sm text-gray-500">Críticas</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-600">{warningCount}</div>
              <div className="text-sm text-gray-500">Advertencias</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{infoCount}</div>
              <div className="text-sm text-gray-500">Informativas</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <Filter className="w-5 h-5 text-gray-400" />
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filtrar por tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las alertas</SelectItem>
            <SelectItem value="danger">Críticas</SelectItem>
            <SelectItem value="warning">Advertencias</SelectItem>
            <SelectItem value="info">Informativas</SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto text-sm text-gray-500">
          {unreadCount} alertas sin leer
        </div>
      </div>

      {/* Alerts List */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <Tabs defaultValue="all" className="w-full">
          <div className="px-6 pt-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">Todas ({alerts.length})</TabsTrigger>
              <TabsTrigger value="unread">Sin Leer ({unreadCount})</TabsTrigger>
              <TabsTrigger value="read">Leídas ({alerts.length - unreadCount})</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="all" className="mt-0">
            <AlertsList 
              alerts={filteredAlerts} 
              vehicles={vehicles}
              getAlertIcon={getAlertIcon}
              getAlertStyles={getAlertStyles}
              getBadgeStyles={getBadgeStyles}
              onView={setSelectedAlert}
              onMarkAsRead={onMarkAsRead}
              onDelete={onDeleteAlert}
            />
          </TabsContent>
          <TabsContent value="unread" className="mt-0">
            <AlertsList 
              alerts={filteredAlerts.filter(a => !a.read)} 
              vehicles={vehicles}
              getAlertIcon={getAlertIcon}
              getAlertStyles={getAlertStyles}
              getBadgeStyles={getBadgeStyles}
              onView={setSelectedAlert}
              onMarkAsRead={onMarkAsRead}
              onDelete={onDeleteAlert}
            />
          </TabsContent>
          <TabsContent value="read" className="mt-0">
            <AlertsList 
              alerts={filteredAlerts.filter(a => a.read)} 
              vehicles={vehicles}
              getAlertIcon={getAlertIcon}
              getAlertStyles={getAlertStyles}
              getBadgeStyles={getBadgeStyles}
              onView={setSelectedAlert}
              onMarkAsRead={onMarkAsRead}
              onDelete={onDeleteAlert}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Alert Detail Dialog */}
      <Dialog open={!!selectedAlert} onOpenChange={() => setSelectedAlert(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedAlert && getAlertIcon(selectedAlert.type)}
              Detalles de la Alerta
            </DialogTitle>
          </DialogHeader>
          {selectedAlert && (
            <div className="space-y-4">
              <div className={`p-4 rounded-lg ${getAlertStyles(selectedAlert.type)}`}>
                <h3 className="text-lg font-bold text-gray-900">{selectedAlert.title}</h3>
                <p className="text-gray-700 mt-1">{selectedAlert.message}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Fecha
                  </Label>
                  <p className="font-medium">{new Date(selectedAlert.date).toLocaleString()}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Tipo</Label>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getBadgeStyles(selectedAlert.type)}`}>
                    {selectedAlert.type === 'danger' ? 'Crítica' : selectedAlert.type === 'warning' ? 'Advertencia' : 'Informativa'}
                  </span>
                </div>
              </div>

              {selectedAlert.vehicleId && (
                <div>
                  <Label className="text-gray-500 flex items-center gap-2">
                    <Car className="w-4 h-4" />
                    Vehículo Relacionado
                  </Label>
                  {(() => {
                    const vehicle = vehicles.find(v => v.id === selectedAlert.vehicleId);
                    return (
                      <p className="font-medium">
                        {vehicle?.plate} - {vehicle?.brand} {vehicle?.model}
                      </p>
                    );
                  })()}
                </div>
              )}

              <div className="flex gap-2 pt-4">
                {!selectedAlert.read && (
                  <Button 
                    className="flex-1" 
                    onClick={() => {
                      onMarkAsRead(selectedAlert.id);
                      setSelectedAlert(null);
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Marcar como leída
                  </Button>
                )}
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => {
                    onDeleteAlert(selectedAlert.id);
                    setSelectedAlert(null);
                  }}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Eliminar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Missing import
import { Label } from '@/components/ui/label';

interface AlertsListProps {
  alerts: Alert[];
  vehicles: Vehicle[];
  getAlertIcon: (type: string) => React.ReactNode;
  getAlertStyles: (type: string) => string;
  getBadgeStyles: (type: string) => string;
  onView: (alert: Alert) => void;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

function AlertsList({ alerts, vehicles, getAlertIcon, getAlertStyles, getBadgeStyles, onView, onMarkAsRead, onDelete }: AlertsListProps) {
  if (alerts.length === 0) {
    return (
      <div className="text-center py-12">
        <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900">No hay alertas</h3>
        <p className="text-gray-500">No tienes alertas en esta categoría</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-200">
      {alerts.map((alert) => {
        const vehicle = alert.vehicleId ? vehicles.find(v => v.id === alert.vehicleId) : null;
        return (
          <div 
            key={alert.id} 
            className={`p-4 hover:bg-gray-50 transition-colors ${!alert.read ? 'bg-blue-50/30' : ''}`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-2 rounded-lg ${getAlertStyles(alert.type)}`}>
                {getAlertIcon(alert.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{alert.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{alert.message}</p>
                    {vehicle && (
                      <p className="text-sm text-gray-400 mt-1 flex items-center gap-1">
                        <Car className="w-3 h-3" />
                        {vehicle.plate} - {vehicle.brand} {vehicle.model}
                      </p>
                    )}
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(alert.date).toLocaleDateString()}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${getBadgeStyles(alert.type)}`}>
                        {alert.type === 'danger' ? 'Crítica' : alert.type === 'warning' ? 'Advertencia' : 'Informativa'}
                      </span>
                      {!alert.read && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700">
                          Nueva
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => onView(alert)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    {!alert.read && (
                      <button 
                        onClick={() => onMarkAsRead(alert.id)}
                        className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                    )}
                    <button 
                      onClick={() => onDelete(alert.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
