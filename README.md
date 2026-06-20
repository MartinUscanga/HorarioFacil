# 📚 HorarioFácil - Sistema de Gestión Automatizada de Horarios Escolares

Sistema web inteligente para la generación automática de horarios escolares en instituciones de bachillerato. Optimiza la asignación de docentes, materias y aulas de forma eficiente.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Características Principales

- 🤖 **Generación Automática**: Algoritmo inteligente que genera horarios optimizados
- 👨‍🏫 **Gestión de Docentes**: Registro completo con disponibilidad y materias asignadas
- 📖 **Gestión de Materias**: Control por grado, grupo y horas semanales
- 🏫 **Gestión de Aulas**: Diferentes tipos y capacidades
- 📊 **Múltiples Vistas**: Visualización por curso, docente o aula
- 💾 **Almacenamiento Local**: Los datos persisten automáticamente
- 🌙 **Modo Oscuro**: Interfaz adaptable para reducir fatiga visual
- 📱 **Responsive Design**: Funciona en cualquier dispositivo
- 🖨️ **Impresión**: Exporta horarios directamente desde el navegador

## 🚀 Inicio Rápido

### Instalación

1. Clona este repositorio:
```bash
git clone https://github.com/MartinUscanga/HorarioFacil.git
cd HorarioFacil
```

2. Abre `index.html` en tu navegador favorito:
```bash
# En Linux/Mac
open index.html

# En Windows
start index.html
```

¡Eso es todo! No requiere instalación de dependencias ni servidor.

## 📖 Guía de Uso

### 1️⃣ Configuración Inicial

#### Agregar Materias
1. Ve a la pestaña **"Configuración"**
2. En la sección **"Materias"**, completa:
   - Nombre de la materia (ej: Matemáticas)
   - Grado (1°, 2° o 3° de Bachillerato)
   - Grupo (A, B, C, etc.)
   - Horas por semana
3. Click en **"Agregar Materia"**

#### Agregar Docentes

1. En la sección **"Docentes"**, completa:
   - Nombre completo del docente
   - Materias que imparte (selección múltiple con Ctrl)
   - Horas máximas por semana
   - Días disponibles
2. Click en **"Agregar Docente"**

#### Agregar Aulas
1. En la sección **"Aulas"**, completa:
   - Nombre/Número del aula (ej: Aula 101)
   - Capacidad de estudiantes
   - Tipo (Normal, Laboratorio, Informática, Audiovisuales)
2. Click en **"Agregar Aula"**

#### Configurar Horario
1. En la sección **"Configuración de Horario"**:
   - Hora de inicio de clases
   - Duración de cada clase en minutos
   - Duración de recesos
   - Número de clases por día
2. Click en **"Guardar Configuración"**

### 2️⃣ Generar Horarios

1. Ve a la pestaña **"Generar Horarios"**
2. Revisa la información del sistema
3. Selecciona las opciones de optimización:
   - ✅ Optimizar distribución de docentes
   - ✅ Evitar huecos en horarios
   - ✅ Balancear carga diaria
4. Click en **"Generar Horarios"**
5. El sistema procesará y mostrará el resultado

### 3️⃣ Visualizar Horarios

1. Ve a la pestaña **"Ver Horarios"**
2. Selecciona el tipo de vista:
   - **Por Curso**: Ver horario de un grupo específico
   - **Por Docente**: Ver carga horaria de un profesor
   - **Por Aula**: Ver ocupación de un salón
3. Selecciona el elemento específico en el filtro
4. Visualiza la tabla de horarios generada

### 4️⃣ Exportar/Imprimir

- Click en **"Imprimir"** para imprimir el horario actual
- Click en **"Exportar PDF"** para guardar como documento

## 🧠 Algoritmo de Generación

El sistema utiliza un algoritmo inteligente que:

1. **Analiza restricciones**:
   - Disponibilidad de docentes por día
   - Horas máximas por docente
   - Conflictos de horario
   - Disponibilidad de aulas

2. **Optimiza asignaciones**:
   - Distribuye equitativamente la carga entre docentes
   - Evita espacios vacíos en los horarios
   - Balancea las clases por día
   - Maximiza el uso eficiente de recursos

3. **Valida resultados**:
   - Garantiza que no haya conflictos
   - Verifica que todas las horas se asignen
   - Asegura cumplimiento de restricciones

## 🎨 Características Técnicas

### Arquitectura


- **Frontend**: HTML5, CSS3, JavaScript Vanilla (sin frameworks)
- **Almacenamiento**: LocalStorage API
- **Diseño**: CSS Grid, Flexbox, Variables CSS
- **Animaciones**: Transiciones CSS nativas

### Estructura de Archivos
```
HorarioFacil/
├── index.html          # Estructura principal de la aplicación
├── styles.css          # Estilos y diseño responsivo
├── app.js              # Lógica y algoritmo de generación
└── README.md           # Documentación
```

### Compatibilidad
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Opera 76+
- 📱 Responsive: Móviles, tablets y escritorio

## 📊 Modelo de Datos

### Docente
```javascript
{
  id: string,
  nombre: string,
  materias: string[],           // IDs de materias
  horasMaximas: number,
  diasDisponibles: string[]     // ['Lunes', 'Martes', ...]
}
```

### Materia
```javascript
{
  id: string,
  nombre: string,
  grado: string,                // '1', '2', '3'
  grupo: string,                // 'A', 'B', 'C'
  horasSemana: number,
  curso: string                 // '1° A'
}
```

### Aula
```javascript
{
  id: string,
  nombre: string,
  capacidad: number,
  tipo: string                  // 'normal', 'laboratorio', etc.
}
```

### Asignación (Horario Generado)
```javascript
{
  id: string,
  materiaId: string,
  docenteId: string,
  aulaId: string,
  curso: string,
  dia: string,                  // 'Lunes', 'Martes', ...
  hora: number                  // 0-6 (índice de hora)
}
```

## 🛠️ Personalización

### Cambiar Colores
Edita las variables CSS en `styles.css`:
```css
:root {
    --primary: #667eea;         /* Color principal */
    --secondary: #764ba2;       /* Color secundario */
    --success: #48bb78;         /* Color de éxito */
    --danger: #f56565;          /* Color de error */
    /* ... más variables */
}
```

### Modificar Horarios
Ajusta la configuración en la interfaz o edita los valores por defecto en `app.js`:
```javascript
configuracion: {
    horaInicio: '08:00',
    duracionClase: 50,          // minutos
    duracionReceso: 10,         // minutos
    clasesporDia: 7
}
```

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si deseas mejorar el proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/MejorFeature`)
3. Commit tus cambios (`git commit -m 'Agrega MejorFeature'`)
4. Push a la rama (`git push origin feature/MejorFeature`)
5. Abre un Pull Request

## 📝 Roadmap

- [ ] Exportación a PDF nativa
- [ ] Importación/exportación de datos (JSON/CSV)
- [ ] Validación avanzada de conflictos
- [ ] Sugerencias automáticas de mejoras
- [ ] Múltiples plantillas de horario
- [ ] Historial de versiones de horarios
- [ ] Modo colaborativo multi-usuario
- [ ] API REST para integración

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Martin Uscanga**
- GitHub: [@MartinUscanga](https://github.com/MartinUscanga)

## 🙏 Agradecimientos

- A todos los docentes que inspiraron este proyecto
- A la comunidad de desarrolladores open source

---

⭐ Si este proyecto te fue útil, ¡no olvides darle una estrella!

**Desarrollado con ❤️ para facilitar la vida de docentes y administradores escolares**
