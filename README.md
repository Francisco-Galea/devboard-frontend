# DevBoard — Frontend

Frontend de DevBoard, un hub personal para desarrolladores en búsqueda laboral. Construido con Angular 22 usando standalone components y signals.

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Angular 22 |
| Componentes | Standalone components |
| Estado | Signals + computed() |
| Formularios | Reactive Forms |
| Estilos | SCSS |
| HTTP | HttpClient con interceptor JWT funcional |

---

## Arquitectura

```
src/app/
├── core/
│   ├── guards/          # authGuard — protege rutas autenticadas
│   ├── interceptors/    # jwtInterceptor — agrega Bearer token automáticamente
│   ├── models/          # interfaces TypeScript que reflejan los DTOs del backend
│   └── services/        # AuthService, DashboardService, JobApplicationService, ContactService, InterviewService
├── features/
│   ├── auth/            # login
│   ├── dashboard/       # dashboard principal
│   ├── job-applications/ # listado, detalle, formulario
│   └── contacts/        # listado, detalle, formulario
└── shared/
    └── components/
        └── navbar/      # navegación global
```

### Decisiones de diseño

- **Standalone components** — sin NgModules, cada componente declara sus propias dependencias.
- **Signals** para estado local — `signal()` para estado mutable, `computed()` para valores derivados como filtros.
- **Lazy loading** en todas las rutas — cada feature se carga solo cuando el usuario navega ahí.
- **JWT interceptor funcional** — agrega el header `Authorization: Bearer` automáticamente a cada request.
- **Auth guard funcional** — protege todas las rutas autenticadas, redirige a `/login` si no hay token.
- **SSR removido** — no es necesario para una app detrás de login; se removió para evitar conflictos con `localStorage`.

---

## Vistas

- **Login** — formulario con Reactive Forms y validación
- **Dashboard** — tarjetas de resumen, estado del mes, última postulación, próximas entrevistas, postulaciones sin actualizar
- **Postulaciones** — listado con filtros por estado y texto, navegación al detalle
- **Detalle de postulación** — información completa, historial de estados, entrevistas con formulario de creación
- **Formulario de postulación** — crear y editar en el mismo componente
- **Contactos** — listado con búsqueda, navegación al detalle
- **Detalle de contacto** — información completa con links a email y LinkedIn
- **Formulario de contacto** — crear y editar en el mismo componente

---

## Fases del proyecto

**Fase 1 — Backend + Auth** ✅

**Fase 2 — Frontend Angular** ✅
- Autenticación end-to-end
- Dashboard con estadísticas
- CRUD postulaciones, contactos, entrevistas
- Navbar global

**Fase 3 — Docker Compose** 🔄 Próxima

**Fase 4 — Deploy y documentación**

---

## Requisitos previos

- [Node.js 20+](https://nodejs.org/)
- [Angular CLI](https://angular.dev/tools/cli): `npm install -g @angular/cli`
- Backend corriendo en `http://localhost:5142` *(o el puerto configurado)*

## Configuración local

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/devboard-frontend.git
cd devboard-frontend

# Instalar dependencias
npm install

# Correr en desarrollo
ng serve
```

La app estará disponible en `http://localhost:4200`.

### Configuración del backend

Verificá que `src/environments/environment.ts` apunte al puerto correcto de tu API:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5142/api'
};
```

---

## Estructura del repositorio

```
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   │   └── auth.guard.ts
│   │   ├── interceptors/
│   │   │   └── jwt.interceptor.ts
│   │   ├── models/
│   │   │   ├── api-response.model.ts
│   │   │   ├── auth.model.ts
│   │   │   ├── contact.model.ts
│   │   │   ├── dashboard.model.ts
│   │   │   └── job-application.model.ts
│   │   └── services/
│   │       ├── auth.service.ts
│   │       ├── contact.service.ts
│   │       ├── dashboard.service.ts
│   │       ├── interview.service.ts
│   │       └── job-application.service.ts
│   ├── features/
│   │   ├── auth/
│   │   │   └── login/
│   │   ├── contacts/
│   │   │   ├── contact-detail/
│   │   │   ├── contact-form/
│   │   │   └── contacts.component.*
│   │   ├── dashboard/
│   │   │   └── dashboard.component.*
│   │   └── job-applications/
│   │       ├── job-application-detail/
│   │       ├── job-application-form/
│   │       └── job-applications.component.*
│   └── shared/
│       └── components/
│           └── navbar/
├── environments/
│   └── environment.ts
└── styles.scss
```