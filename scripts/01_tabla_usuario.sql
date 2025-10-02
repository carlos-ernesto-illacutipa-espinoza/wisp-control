USE ENA2025_WEB
GO

/****** Object:  Table [adm].[usuario]    Script Date: 09/09/2025 08:58:57 ******/
SET ANSI_NULLS ON
GO

SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE adm.usuario(
	Id INT IDENTITY(1,1) NOT NULL,
	usuario VARCHAR(25) NOT NULL,
	password VARCHAR(35) NOT NULL,
	prenombres VARCHAR(50) NOT NULL,
	apellidoPaterno VARCHAR(50) NOT NULL,
	apellidoMaterno VARCHAR(50) NULL,
	fecharegistro DATETIME NOT NULL,
	usuarioCargo VARCHAR(35) NULL,
	dni CHAR(8) NOT NULL,
	correo_institucional VARCHAR(80) NULL,
	correo_personal VARCHAR(80) NOT NULL,
	celular VARCHAR(15) NOT NULL,
	codSede VARCHAR(2) NULL,
 CONSTRAINT PK_usuario PRIMARY KEY NONCLUSTERED 
(
	Id ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT dni_UQ UNIQUE NONCLUSTERED 
(
	dni ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY],
 CONSTRAINT usuario_UQ UNIQUE NONCLUSTERED 
(
	usuario ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE adm.usuario  WITH CHECK ADD  CONSTRAINT T_SEDES_OPERATIVAS_usuario FOREIGN KEY(codSede)
REFERENCES dbo.T_SEDES_OPERATIVAS (COD_SEDE)
GO

ALTER TABLE adm.usuario CHECK CONSTRAINT T_SEDES_OPERATIVAS_usuario
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'login de usuario' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'usuario'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'password' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'password'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'nombres del usuario' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'prenombres'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'apellidos paterno' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'apellidoPaterno'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'apellidos materno' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'apellidoMaterno'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'fecha de registro' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'fecharegistro'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'cargo del usuario' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'usuarioCargo'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'dni' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'dni'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'correo institucional' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'correo_institucional'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'correo personal' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'correo_personal'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'número de celular' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'celular'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'codigo de sede' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario', @level2type=N'COLUMN',@level2name=N'codSede'
GO

EXEC sys.sp_addextendedproperty @name=N'MS_Description', @value=N'Tabla donde se almacena los usarios que administran el módulo de seguimineto y llamada y del cuestionario' , @level0type=N'SCHEMA',@level0name=N'adm', @level1type=N'TABLE',@level1name=N'usuario'
GO


