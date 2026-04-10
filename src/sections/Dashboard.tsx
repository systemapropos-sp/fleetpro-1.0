import { 
  Car, 
  DollarSign, 
  Receipt, 
  TrendingUp, 
  ArrowUp, 
  Trophy,
  Bell,
  AlertTriangle,
  AlertCircle,
  ChartArea
} from 'lucide-react';
import type { Vehicle, Alert } from '@/types';

interface DashboardProps {
  vehicles: Vehicle[];
  alerts: Alert[];
  stats: {
    totalVehicles: number;
    activeVehicles: number;
    monthlyIncome: number;
    monthlyExpenses: number;
    netProfit: number;
    incomeTrend: number;
  };
}

export function Dashboard({ vehicles, alerts, stats }: DashboardProps) {
  const topVehicles = [...vehicles]
    .map(v => ({
      ...v,
      roi: v.income > 0 ? ((v.income - v.expenses) / v.income * 100) : 0,
      profit: v.income - v.expenses
    }))
    .sort((a, b) => b.roi - a.roi)
    .slice(0, 5);

  const getProfitBadge = (roi: number) => {
    if (roi >= 20) return { class: 'bg-green-100 text-green-700', label: `🟢 ${roi.toFixed(0)}%` };
    if (roi >= 10) return { class: 'bg-emerald-100 text-emerald-700', label: `🟢 ${roi.toFixed(0)}%` };
    if (roi >= 0) return { class: 'bg-yellow-100 text-yellow-700', label: `🟡 ${roi.toFixed(0)}%` };
    return { class: 'bg-red-100 text-red-700', label: `🔴 ${roi.toFixed(0)}%` };
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Car className="w-5 h-5 text-blue-600" />
            </div>
            <span className="flex items-center gap-1 text-sm text-green-600 font-medium">
              <ArrowUp className="w-4 h-4" />
              {stats.activeVehicles} activos
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.totalVehicles}</div>
          <div className="text-sm text-gray-500 mt-1">Total Vehículos</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <span className="flex items-center gap-1 text-sm text-green-600 font-medium">
              <ArrowUp className="w-4 h-4" />
              {stats.incomeTrend}%
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900">
            ${stats.monthlyIncome.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 mt-1">Ingresos del Mes</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Receipt className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Gastos</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">
            ${stats.monthlyExpenses.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 mt-1">Gastos del Mes</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm text-green-600 font-medium">Ganancia</span>
          </div>
          <div className={`text-3xl font-bold ${stats.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ${stats.netProfit.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 mt-1">Rentabilidad Neta</div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Vehicles */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Vehículos Más Rentables
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Ver todos
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Vehículo
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Ingresos
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Gastos
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    ROI
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topVehicles.map((vehicle) => {
                  const badge = getProfitBadge(vehicle.roi);
                  return (
                    <tr key={vehicle.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{vehicle.plate}</div>
                        <div className="text-sm text-gray-500">{vehicle.brand} {vehicle.model}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        ${vehicle.income.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-gray-900">
                        ${vehicle.expenses.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${badge.class}`}>
                          {badge.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Bell className="w-5 h-5 text-red-500" />
              Alertas
            </h3>
            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
              {alerts.filter(a => !a.read).length} pendientes
            </span>
          </div>
          <div className="p-6 space-y-4">
            {alerts.slice(0, 3).map((alert) => (
              <div
                key={alert.id}
                className={`flex items-start gap-3 p-4 rounded-lg border-l-4 ${
                  alert.type === 'danger'
                    ? 'bg-red-50 border-red-500'
                    : alert.type === 'warning'
                    ? 'bg-yellow-50 border-yellow-500'
                    : 'bg-blue-50 border-blue-500'
                }`}
              >
                {alert.type === 'danger' ? (
                  <AlertCircle className={`w-5 h-5 text-red-500 flex-shrink-0 mt-0.5`} />
                ) : alert.type === 'warning' ? (
                  <AlertTriangle className={`w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5`} />
                ) : (
                  <Bell className={`w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5`} />
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900">{alert.title}</div>
                  <div className="text-sm text-gray-500">{alert.message}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <ChartArea className="w-5 h-5 text-blue-500" />
            Tendencia de Rentabilidad
          </h3>
        </div>
        <div className="p-6">
          <div className="h-64 bg-gray-50 rounded-lg flex flex-col items-center justify-center text-gray-400">
            <TrendingUp className="w-12 h-12 mb-4" />
            <p className="text-lg">Gráfico de ingresos vs gastos últimos 12 meses</p>
            <p className="text-sm">Datos actualizados en tiempo real</p>
          </div>
        </div>
      </div>
    </div>
  );
}
