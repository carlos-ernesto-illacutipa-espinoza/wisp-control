USE ENA2025_WEB
GO

-- Script para agregar el campo isActive a la tabla usuario
-- Este campo es requerido por la estrategia JWT para validar usuarios activos

-- Verificar si el campo isActive ya existe
IF NOT EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS
               WHERE TABLE_SCHEMA = 'adm'
               AND TABLE_NAME = 'usuario'
               AND COLUMN_NAME = 'isActive')
BEGIN
    -- Agregar el campo isActive
    ALTER TABLE adm.usuario
    ADD isActive BIT NOT NULL DEFAULT 1;

    PRINT 'Campo isActive agregado exitosamente a la tabla usuario.';
    PRINT 'Todos los usuarios existentes se marcan como activos (isActive = 1).';
END
ELSE
BEGIN
    PRINT 'El campo isActive ya existe en la tabla usuario.';
END

-- Verificar la estructura de la tabla
SELECT
    COLUMN_NAME,
    DATA_TYPE,
    IS_NULLABLE,
    COLUMN_DEFAULT
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'adm'
AND TABLE_NAME = 'usuario'
ORDER BY ORDINAL_POSITION;

-- Mostrar los usuarios actuales con su estado
SELECT
    Id,
    usuario,
    prenombres,
    apellidoPaterno,
    isActive
FROM adm.usuario;

PRINT 'Script ejecutado correctamente.';
GO
