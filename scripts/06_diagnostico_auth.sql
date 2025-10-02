USE ENA2025_WEB
GO

-- Script de diagnóstico para verificar el estado de la autenticación
PRINT '=== DIAGNÓSTICO DE AUTENTICACIÓN ===';
PRINT '';

-- 1. Verificar estructura de la tabla usuario
PRINT '1. Estructura de la tabla usuario:';
SELECT
    COLUMN_NAME,
    DATA_TYPE,
    IS_NULLABLE,
    COLUMN_DEFAULT
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'adm'
AND TABLE_NAME = 'usuario'
ORDER BY ORDINAL_POSITION;

PRINT '';

-- 2. Verificar si existe el campo isActive
IF EXISTS (SELECT * FROM INFORMATION_SCHEMA.COLUMNS
           WHERE TABLE_SCHEMA = 'adm'
           AND TABLE_NAME = 'usuario'
           AND COLUMN_NAME = 'isActive')
BEGIN
    PRINT '2. Campo isActive: ✅ EXISTE';
END
ELSE
BEGIN
    PRINT '2. Campo isActive: ❌ NO EXISTE - Ejecutar script 04_add_isactive_field.sql';
END

PRINT '';

-- 3. Verificar usuarios existentes
PRINT '3. Usuarios en la base de datos:';
SELECT
    Id,
    usuario,
    prenombres,
    apellidoPaterno,
    isActive,
    CASE
        WHEN isActive = 1 THEN '✅ ACTIVO'
        ELSE '❌ INACTIVO'
    END as Estado
FROM adm.usuario;

PRINT '';

-- 4. Verificar usuario admin específicamente
PRINT '4. Estado del usuario admin:';
IF EXISTS (SELECT 1 FROM adm.usuario WHERE usuario = 'admin')
BEGIN
    SELECT
        Id,
        usuario,
        prenombres,
        apellidoPaterno,
        isActive,
        CASE
            WHEN isActive = 1 THEN '✅ ACTIVO'
            ELSE '❌ INACTIVO'
        END as Estado,
        LEN(password) as PasswordLength,
        CASE
            WHEN password LIKE '$2b$%' THEN '✅ HASH BCRYPT'
            ELSE '❌ NO ES HASH BCRYPT'
        END as PasswordType
    FROM adm.usuario
    WHERE usuario = 'admin';
END
ELSE
BEGIN
    PRINT '❌ El usuario admin NO EXISTE - Ejecutar script 05_update_admin_password.sql';
END

PRINT '';

-- 5. Verificar sedes operativas
PRINT '5. Sedes operativas disponibles:';
SELECT
    codSede,
    sede
FROM dbo.T_SEDES_OPERATIVAS;

PRINT '';

-- 6. Verificar relaciones
PRINT '6. Relaciones usuario-sede:';
SELECT
    u.Id,
    u.usuario,
    u.codSede,
    s.sede
FROM adm.usuario u
LEFT JOIN dbo.T_SEDES_OPERATIVAS s ON u.codSede = s.codSede;

PRINT '';
PRINT '=== FIN DEL DIAGNÓSTICO ===';
PRINT 'Si hay problemas, ejecutar los scripts correspondientes.';
GO
