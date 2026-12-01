# Modelo de datos común

Lo que comparten todas las apps que guardan datos. La skill `aar-crear-app` apunta aquí.

## Reglas

- Una base SQLite por app.
- Tablas en plural y en `snake_case`: `tareas`, `citas_medicas`.
- Columnas en `snake_case`.
- `id` es un UUID en texto, generado por la app.
- Fechas en UTC, en formato ISO 8601 (`2026-12-01T09:30:00Z`). La pantalla las enseña en la hora local.
- No se borra: se marca `borrado_en`. Lo borrado no sale en las listas y se puede recuperar.
- Las métricas se guardan como foto por fecha y nunca se sobrescriben.
- Los valores cerrados (estados, tipos) salen de `valores.json`.

## Campos fijos de toda tabla

| Campo | Tipo | Qué guarda |
|---|---|---|
| `id` | texto (UUID) | Identificador fijo |
| `creado_en` | texto (fecha UTC) | Cuándo se creó |
| `creado_por` | texto | Quién lo creó: la persona, un agente o un proceso |
| `actualizado_en` | texto (fecha UTC) | Último cambio |
| `actualizado_por` | texto | Quién hizo el último cambio |
| `borrado_en` | texto (fecha UTC) o nulo | Cuándo se marcó como borrado |

## Ejemplo

```sql
CREATE TABLE tareas (
  id TEXT PRIMARY KEY,
  titulo TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'borrador',
  creado_en TEXT NOT NULL,
  creado_por TEXT NOT NULL,
  actualizado_en TEXT NOT NULL,
  actualizado_por TEXT NOT NULL,
  borrado_en TEXT
);
```
