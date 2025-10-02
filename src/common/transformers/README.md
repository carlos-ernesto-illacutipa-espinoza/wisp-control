# Transformadores Comunes

Este directorio contiene funciones helper reutilizables para transformaciones de datos en DTOs.

## 📁 Estructura

```
src/common/transformers/
├── string.transformers.ts    # Transformadores para strings
├── index.ts                 # Exportaciones centralizadas
└── README.md               # Esta documentación
```

## 🔧 Funciones Disponibles

### String Transformers (`string.transformers.ts`)

#### `trimString(value: unknown): string`

- **Propósito**: Elimina espacios en blanco al inicio y final
- **Uso**: Para campos de texto que no deben tener espacios extra
- **Ejemplo**: `@Transform(({ value }) => trimString(value))`

#### `normalizeString(value: unknown): string`

- **Propósito**: Convierte a minúsculas y elimina espacios
- **Uso**: Para emails, nombres de usuario, etc.
- **Ejemplo**: `@Transform(({ value }) => normalizeString(value))`

#### `toUpperCaseString(value: unknown): string`

- **Propósito**: Convierte a mayúsculas y elimina espacios
- **Uso**: Para códigos, identificadores, etc.
- **Ejemplo**: `@Transform(({ value }) => toUpperCaseString(value))`

#### `capitalizeString(value: unknown): string`

- **Propósito**: Capitaliza la primera letra de cada palabra
- **Uso**: Para nombres propios, títulos, etc.
- **Ejemplo**: `@Transform(({ value }) => capitalizeString(value))`

#### `normalizeUsername(value: unknown): string`

- **Propósito**: Normaliza para nombres de usuario válidos
- **Uso**: Para campos de usuario que deben ser alfanuméricos
- **Ejemplo**: `@Transform(({ value }) => normalizeUsername(value))`

## 📖 Cómo Usar

### Importación Directa

```typescript
import { trimString, normalizeString } from '../../../common/transformers';
```

### Importación desde Common

```typescript
import { trimString, normalizeString } from '../../../common';
```

### Uso en DTOs

```typescript
export class CreateUsuarioDto {
  @Transform(({ value }) => trimString(value))
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @Transform(({ value }) => normalizeString(value))
  @IsEmail()
  email: string;
}
```

## 🎯 Beneficios

1. **Reutilización**: Las mismas transformaciones en múltiples DTOs
2. **Consistencia**: Comportamiento uniforme en toda la aplicación
3. **Mantenibilidad**: Cambios centralizados en un solo lugar
4. **Tipado**: Funciones con tipos TypeScript seguros
5. **Documentación**: Código autodocumentado y fácil de entender

## 🔄 Extensión

Para agregar nuevos transformadores:

1. Agrega la función en el archivo correspondiente (ej: `string.transformers.ts`)
2. Exporta la función en `index.ts`
3. Actualiza esta documentación
4. Agrega tests si es necesario

## 📝 Ejemplos de Uso Común

```typescript
// Para nombres de personas
@Transform(({ value }) => capitalizeString(value))
prenombres: string;

// Para emails
@Transform(({ value }) => normalizeString(value))
correo: string;

// Para códigos
@Transform(({ value }) => toUpperCaseString(value))
codigo: string;

// Para texto libre
@Transform(({ value }) => trimString(value))
descripcion: string;
```
