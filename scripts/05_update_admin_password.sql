USE ENA2025_WEB
GO

-- Script para actualizar la contraseña del usuario admin
-- Nueva contraseña: Ena2026@1
-- Hash generado con bcryptjs (salt rounds: 10)

-- Verificar si existe el usuario admin
IF EXISTS (SELECT 1 FROM adm.usuario WHERE usuario = 'admin')
BEGIN
    -- Actualizar la contraseña del usuario admin
    UPDATE adm.usuario
    SET password = '$2b$10$0aBQqUODY2o26p0C.b45ge46t8qGNK2nM4ytT6KDLhhFSd5m6RUaK',
        isActive = 1
    WHERE usuario = 'admin';

    PRINT 'Contraseña del usuario admin actualizada exitosamente.';
    PRINT 'Nueva contraseña: Ena2026@1';
END
ELSE
BEGIN
    PRINT 'El usuario admin no existe en la base de datos.';
    PRINT 'Creando usuario admin...';

    -- Crear el usuario admin si no existe
    INSERT INTO adm.usuario (
        usuario,
        password,
        prenombres,
        apellidoPaterno,
        apellidoMaterno,
        fecharegistro,
        usuarioCargo,
        dni,
        correo_institucional,
        correo_personal,
        celular,
        codSede,
        isActive
    ) VALUES (
        'admin',
        '$2b$10$0aBQqUODY2o26p0C.b45ge46t8qGNK2nM4ytT6KDLhhFSd5m6RUaK',
        'Administrador',
        'Sistema',
        'ENA',
        GETDATE(),
        'Administrador del Sistema',
        '00000000',
        'admin@ena.edu.pe',
        'admin@ena.edu.pe',
        '999999999',
        '01',
        1
    );

    PRINT 'Usuario admin creado exitosamente.';
    PRINT 'Usuario: admin';
    PRINT 'Contraseña: Ena2026@1';
END

-- Verificar la actualización
SELECT
    Id,
    usuario,
    prenombres,
    apellidoPaterno,
    apellidoMaterno,
    usuarioCargo,
    dni,
    correo_institucional,
    correo_personal,
    celular,
    codSede,
    isActive,
    fecharegistro
FROM adm.usuario
WHERE usuario = 'admin';

PRINT 'Script ejecutado correctamente.';
GO
