# FleetPro - Sistema de Gestión de Flotas

![FleetPro Logo](./public/logo.png)

FleetPro es una aplicación web moderna para la gestión completa de flotas de vehículos. Permite controlar vehículos, clientes, pagos, gastos, mantenimiento, geolocalización y más.

## 🚀 Características

### 📊 Dashboard
- Estadísticas en tiempo real de la flota
- Ingresos, gastos y rentabilidad neta
- Vehículos más rentables
- Alertas y notificaciones

### 🚗 Gestión de Vehículos
- Registro completo de vehículos (placa, marca, modelo, año, etc.)
- Control de estado (activo, mantenimiento, inactivo)
- Asignación de conductores
- Seguimiento de kilometraje
- Cálculo automático de rentabilidad por vehículo

### 👥 Gestión de Clientes
- Registro de personas naturales y empresas
- Historial de alquileres
- Control de pagos por cliente
- Información de contacto completa

### 💳 Pagos y Facturación
- Registro de pagos con múltiples métodos (efectivo, tarjeta, transferencia, cheque)
- Tipos de pago: alquiler, depósito, multa, otro
- Estados: pendiente, completado, cancelado
- Estadísticas de ingresos

### 📍 Geolocalización
- Mapa interactivo con ubicación de vehículos
- Marcadores de colores según estado
- Lista de vehículos con GPS activo
- Estadísticas de señal y batería

### ✅ Checklist de Inspección
- Checklist categorizado:
  - **Exterior**: carrocería, parabrisas, luces, neumáticos, espejos
  - **Interior**: asientos, cinturones, tablero, aire acondicionado
  - **Mecánico**: niveles de aceite, frenos, batería, dirección
  - **Documentos**: tarjeta de propiedad, SOAT, revisión técnica
- Control de nivel de combustible y kilometraje
- Tipos: entrada, salida, rutina

### 🛒 Compras y Gastos
- Registro de compras por categoría
- Gestión de proveedores
- Estados: pendiente, recibido, cancelado
- Control de inventario

### 🔧 Mantenimiento
- Registro de mantenimientos preventivos, correctivos y overhaul
- Programación de próximos mantenimientos
- Control de costos por taller/mecánico
- Historial completo

### 🔔 Sistema de Alertas
- Notificaciones por seguros próximos a vencer
- Alertas por revisiones técnicas
- Advertencias por pérdidas consecutivas
- Diferentes niveles: críticas, advertencias, informativas

### 📜 Historial de Actividad
- Registro completo de todos los movimientos
- Filtros por tipo y período
- Estadísticas de balance
- Exportación de datos

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Maps**: Leaflet (React-Leaflet)

## 📦 Instalación

### Requisitos Previos
- Node.js 18+
- npm o yarn

### Pasos

1. Clonar el repositorio:
```bash
git clone https://github.com/tu-usuario/fleetpro.git
cd fleetpro
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

4. Abrir en el navegador:
```
http://localhost:5173
```

## 🏗️ Construcción para Producción

```bash
npm run build
```

Los archivos de producción se generarán en la carpeta `dist/`.

## 📁 Estructura del Proyecto

```
fleetpro/
├── src/
│   ├── components/     # Componentes reutilizables
│   │   ├── Sidebar.tsx
│   │   └── FloatingActions.tsx
│   ├── sections/       # Secciones principales de la app
│   │   ├── Dashboard.tsx
│   │   ├── Vehicles.tsx
│   │   ├── Clients.tsx
│   │   ├── Payments.tsx
│   │   ├── Geolocation.tsx
│   │   ├── Checklist.tsx
│   │   ├── Purchases.tsx
│   │   ├── Maintenance.tsx
│   │   ├── Alerts.tsx
│   │   └── Activity.tsx
│   ├── types/          # Definiciones de TypeScript
│   ├── hooks/          # Custom hooks
│   ├── lib/            # Utilidades
│   ├── App.tsx         # Componente principal
│   └── main.tsx        # Punto de entrada
├── public/             # Archivos estáticos
├── dist/               # Build de producción
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎨 Personalización

### Temas
La aplicación utiliza Tailwind CSS con variables CSS personalizadas. Puedes modificar los colores en:
- `src/index.css` - Variables CSS
- `tailwind.config.js` - Configuración de Tailwind

### Componentes UI
Los componentes de UI están basados en shadcn/ui y se encuentran en:
- `src/components/ui/`

## 🔐 Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# API Keys (si es necesario)
VITE_API_URL=https://api.tu-servidor.com
VITE_MAP_API_KEY=tu-api-key
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Tu Nombre** - [@tu-usuario](https://github.com/tu-usuario)

## 🙏 Agradecimientos

- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI hermosos
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utilitario
- [Lucide Icons](https://lucide.dev/) - Iconos hermosos
- [Leaflet](https://leafletjs.com/) - Biblioteca de mapas interactivos

---

⭐ ¡No olvides darle una estrella al proyecto si te fue útil!
