/**
 * Transformadores de string reutilizables para DTOs
 *
 * Estas funciones helper proporcionan transformaciones seguras y consistentes
 * para los campos de string en los DTOs de la aplicación.
 */

/**
 * Convierte un valor a string de manera segura
 * @param value - Valor a convertir
 * @returns String seguro
 */
function safeToString(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }
  if (value == null) {
    return '';
  }
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (typeof value === 'bigint') {
    return value.toString();
  }
  // Para objetos, arrays, etc., devolver string vacío en lugar de '[object Object]'
  return '';
}

/**
 * Elimina espacios en blanco al inicio y final de un string
 * @param value - Valor a transformar
 * @returns String sin espacios al inicio y final
 */
export const trimString = (value: unknown): string => {
  return safeToString(value).trim();
};

/**
 * Normaliza un string a minúsculas y elimina espacios en blanco
 * @param value - Valor a transformar
 * @returns String normalizado en minúsculas y sin espacios
 */
export const normalizeString = (value: unknown): string => {
  return safeToString(value).toLowerCase().trim();
};

/**
 * Convierte un string a mayúsculas y elimina espacios en blanco
 * @param value - Valor a transformar
 * @returns String en mayúsculas y sin espacios
 */
export const toUpperCaseString = (value: unknown): string => {
  return safeToString(value).toUpperCase().trim();
};

/**
 * Capitaliza la primera letra de cada palabra en un string
 * @param value - Valor a transformar
 * @returns String con la primera letra de cada palabra en mayúscula
 */
export const capitalizeString = (value: unknown): string => {
  const str = safeToString(value).trim();
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};

/**
 * Elimina caracteres especiales y normaliza un string para nombres de usuario
 * @param value - Valor a transformar
 * @returns String normalizado para nombres de usuario
 */
export const normalizeUsername = (value: unknown): string => {
  const str = safeToString(value).trim();
  return str.toLowerCase().replace(/[^a-z0-9_-]/g, '');
};
