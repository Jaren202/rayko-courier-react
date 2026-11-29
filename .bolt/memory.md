# Project memory

## Product intent & audience

- **Rayko Courier**: aplicación de seguimiento de envíos/paquetes para una empresa de mensajería.
- Usuarios finales: clientes que rastrean sus paquetes; personal interno (despachador, repartidor, administrador).

## Brand personality & voice

- App en español.
- Tono práctico y directo; orientada a claridad operativa.

## Visual design & UX direction

- Tres páginas principales:
  - **Inicio**: portada con buscador de paquetes y explicación de cómo funciona el seguimiento.
  - **Seguimiento**: búsqueda de envío por código o cliente; muestra estados (En almacén, En ruta, Entregado).
  - **Login**: pantalla de acceso para personal con roles (despachador, repartidor, administrador).
- Framework: Vite + React.

## Decisions, constraints & rationale

- Los pedidos se almacenan actualmente en `localStorage` (sin backend ni base de datos).
- Se mencionó Supabase como opción futura para persistencia en la nube; aún no implementado.
- El proyecto compila sin errores tras la última actualización del repositorio.

## Open questions & assumptions

- ¿Cuándo/conectar Supabase para persistencia real de datos?
- ¿Qué roles tendrán permisos específicos en el sistema?
- ¿Existirán más páginas o flujos además de las tres actuales?