// ========================================
// State Management
// ========================================
const state = {
    docentes: [],
    materias: [],
    aulas: [],
    configuracion: {
        horaInicio: '08:00',
        duracionClase: 50,
        duracionReceso: 10,
        clasesporDia: 7
    },
    horarioGenerado: null,
    currentTheme: 'light'
};

// ========================================
// Utility Functions
// ========================================
const generateId = () => '_' + Math.random().toString(36).substr(2, 9);

const saveToLocalStorage = () => {
    try {
        localStorage.setItem('horarioApp', JSON.stringify(state));
    } catch (e) {
        showToast('Error al guardar datos localmente', 'error');
    }
};

const loadFromLocalStorage = () => {
    try {
        const data = localStorage.getItem('horarioApp');
        if (data) {
            const loaded = JSON.parse(data);
            Object.assign(state, loaded);
        }
    } catch (e) {
        showToast('Error al cargar datos guardados', 'error');
    }
};

const showToast = (message, type = 'info') => {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '<svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" style="color: #48bb78;"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>',
        error: '<svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" style="color: #f56565;"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"/></svg>',
        info: '<svg width="24" height="24" viewBox="0 0 20 20" fill="currentColor" style="color: #4299e1;"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"/></svg>'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">${icons[type]}</div>
        <div class="toast-message">${message}</div>
    `;
    
    container.appendChild(toast);

    
    setTimeout(() => {
        toast.style.animation = 'toastSlideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// ========================================
// Tab Navigation
// ========================================
const initTabs = () => {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
            
            if (targetTab === 'generate') {
                updateInfoSistema();
            } else if (targetTab === 'schedule') {
                updateVistaHorario();
            }
        });
    });
};

// ========================================
// Theme Toggle
// ========================================
const initTheme = () => {
    const btnTheme = document.getElementById('btnTheme');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        state.currentTheme = 'dark';
    }
    
    btnTheme.addEventListener('click', () => {
        const newTheme = state.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        state.currentTheme = newTheme;
        localStorage.setItem('theme', newTheme);
    });
};



// ========================================
// Docentes Management
// ========================================
const initDocentes = () => {
    const form = document.getElementById('formDocente');
    const selectMateria = document.getElementById('docenteMateria');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById('docenteNombre').value.trim();
        const materias = Array.from(selectMateria.selectedOptions).map(opt => opt.value);
        const horasMaximas = parseInt(document.getElementById('docenteHoras').value);
        const diasDisponibles = Array.from(form.querySelectorAll('input[type="checkbox"]:checked'))
            .map(cb => cb.value);
        
        if (materias.length === 0) {
            showToast('Debes seleccionar al menos una materia', 'error');
            return;
        }
        
        if (diasDisponibles.length === 0) {
            showToast('Debes seleccionar al menos un día disponible', 'error');
            return;
        }
        
        const docente = {
            id: generateId(),
            nombre,
            materias,
            horasMaximas,
            diasDisponibles
        };
        
        state.docentes.push(docente);
        saveToLocalStorage();
        renderDocentes();
        form.reset();
        form.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = true);
        showToast('Docente agregado exitosamente', 'success');
    });
    
    renderDocentes();
};

const renderDocentes = () => {
    const container = document.getElementById('listaDocentes');
    
    if (state.docentes.length === 0) {
        container.innerHTML = '<p style="color: var(--text-tertiary); text-align: center; padding: 2rem;">No hay docentes registrados</p>';
        return;
    }

    
    container.innerHTML = state.docentes.map(docente => {
        const materiasNombres = docente.materias.map(materiaId => {
            const materia = state.materias.find(m => m.id === materiaId);
            return materia ? materia.nombre : materiaId;
        }).join(', ');
        
        return `
            <div class="list-item">
                <div class="list-item-content">
                    <div class="list-item-title">${docente.nombre}</div>
                    <div class="list-item-details">
                        Materias: ${materiasNombres || 'Sin materias asignadas'}<br>
                        Horas máximas: ${docente.horasMaximas} hrs/semana<br>
                        Días: ${docente.diasDisponibles.join(', ')}
                    </div>
                </div>
                <button class="btn btn-danger" onclick="eliminarDocente('${docente.id}')">Eliminar</button>
            </div>
        `;
    }).join('');
};

window.eliminarDocente = (id) => {
    if (confirm('¿Estás seguro de eliminar este docente?')) {
        state.docentes = state.docentes.filter(d => d.id !== id);
        saveToLocalStorage();
        renderDocentes();
        showToast('Docente eliminado', 'success');
    }
};

// ========================================
// Materias Management
// ========================================
const initMaterias = () => {
    const form = document.getElementById('formMateria');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById('materiaNombre').value.trim();
        const grado = document.getElementById('materiaGrado').value;
        const grupo = document.getElementById('materiaGrupo').value.trim().toUpperCase();
        const horasSemana = parseInt(document.getElementById('materiaHorasSemana').value);
        
        const materia = {
            id: generateId(),
            nombre,
            grado,
            grupo,
            horasSemana,
            curso: `${grado}° ${grupo}`
        };
        
        state.materias.push(materia);
        saveToLocalStorage();
        renderMaterias();
        updateDocenteMateriaSelect();
        form.reset();
        showToast('Materia agregada exitosamente', 'success');
    });
    
    renderMaterias();
};



const renderMaterias = () => {
    const container = document.getElementById('listaMaterias');
    
    if (state.materias.length === 0) {
        container.innerHTML = '<p style="color: var(--text-tertiary); text-align: center; padding: 2rem;">No hay materias registradas</p>';
        return;
    }
    
    container.innerHTML = state.materias.map(materia => `
        <div class="list-item">
            <div class="list-item-content">
                <div class="list-item-title">${materia.nombre}</div>
                <div class="list-item-details">
                    Curso: ${materia.curso}<br>
                    Horas por semana: ${materia.horasSemana}
                </div>
            </div>
            <button class="btn btn-danger" onclick="eliminarMateria('${materia.id}')">Eliminar</button>
        </div>
    `).join('');
};

window.eliminarMateria = (id) => {
    if (confirm('¿Estás seguro de eliminar esta materia?')) {
        state.materias = state.materias.filter(m => m.id !== id);
        saveToLocalStorage();
        renderMaterias();
        updateDocenteMateriaSelect();
        showToast('Materia eliminada', 'success');
    }
};

const updateDocenteMateriaSelect = () => {
    const select = document.getElementById('docenteMateria');
    select.innerHTML = state.materias.map(materia => 
        `<option value="${materia.id}">${materia.nombre} - ${materia.curso}</option>`
    ).join('');
};

// ========================================
// Aulas Management
// ========================================
const initAulas = () => {
    const form = document.getElementById('formAula');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById('aulaNombre').value.trim();
        const capacidad = parseInt(document.getElementById('aulaCapacidad').value);
        const tipo = document.getElementById('aulaTipo').value;
        
        const aula = {
            id: generateId(),
            nombre,
            capacidad,
            tipo
        };
        
        state.aulas.push(aula);
        saveToLocalStorage();
        renderAulas();
        form.reset();
        showToast('Aula agregada exitosamente', 'success');
    });
    
    renderAulas();
};



const renderAulas = () => {
    const container = document.getElementById('listaAulas');
    
    if (state.aulas.length === 0) {
        container.innerHTML = '<p style="color: var(--text-tertiary); text-align: center; padding: 2rem;">No hay aulas registradas</p>';
        return;
    }
    
    container.innerHTML = state.aulas.map(aula => `
        <div class="list-item">
            <div class="list-item-content">
                <div class="list-item-title">${aula.nombre}</div>
                <div class="list-item-details">
                    Capacidad: ${aula.capacidad} estudiantes<br>
                    Tipo: ${aula.tipo}
                </div>
            </div>
            <button class="btn btn-danger" onclick="eliminarAula('${aula.id}')">Eliminar</button>
        </div>
    `).join('');
};

window.eliminarAula = (id) => {
    if (confirm('¿Estás seguro de eliminar esta aula?')) {
        state.aulas = state.aulas.filter(a => a.id !== id);
        saveToLocalStorage();
        renderAulas();
        showToast('Aula eliminada', 'success');
    }
};

// ========================================
// Configuración Horario
// ========================================
const initConfigHorario = () => {
    const form = document.getElementById('formConfigHorario');
    
    // Load saved config
    document.getElementById('horaInicio').value = state.configuracion.horaInicio;
    document.getElementById('duracionClase').value = state.configuracion.duracionClase;
    document.getElementById('duracionReceso').value = state.configuracion.duracionReceso;
    document.getElementById('clasesporDia').value = state.configuracion.clasesporDia;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        state.configuracion = {
            horaInicio: document.getElementById('horaInicio').value,
            duracionClase: parseInt(document.getElementById('duracionClase').value),
            duracionReceso: parseInt(document.getElementById('duracionReceso').value),
            clasesporDia: parseInt(document.getElementById('clasesporDia').value)
        };
        
        saveToLocalStorage();
        showToast('Configuración guardada', 'success');
    });
};



// ========================================
// Horario Generation Algorithm
// ========================================
const generarHorario = () => {
    const btnGenerar = document.getElementById('btnGenerar');
    const resultadoDiv = document.getElementById('resultadoGeneracion');
    
    // Validations
    if (state.docentes.length === 0) {
        showToast('Debes agregar al menos un docente', 'error');
        return;
    }
    
    if (state.materias.length === 0) {
        showToast('Debes agregar al menos una materia', 'error');
        return;
    }
    
    if (state.aulas.length === 0) {
        showToast('Debes agregar al menos un aula', 'error');
        return;
    }
    
    btnGenerar.disabled = true;
    btnGenerar.innerHTML = '<div class="spinner"></div> Generando...';
    resultadoDiv.style.display = 'block';
    resultadoDiv.className = 'result-box';
    resultadoDiv.innerHTML = '<p>Procesando algoritmo de generación...</p>';
    
    setTimeout(() => {
        try {
            const horario = algoritmoGeneracionHorario();
            
            if (horario) {
                state.horarioGenerado = horario;
                saveToLocalStorage();
                resultadoDiv.className = 'result-box success';
                resultadoDiv.innerHTML = `
                    <h3 style="color: var(--success); margin-bottom: 0.5rem;">✓ Horario generado exitosamente</h3>
                    <p>Se han asignado ${horario.asignaciones.length} clases en el horario.</p>
                    <p>Ve a la pestaña "Ver Horarios" para revisar el resultado.</p>
                `;
                showToast('¡Horario generado con éxito!', 'success');
            } else {
                throw new Error('No se pudo generar un horario válido');
            }
        } catch (error) {
            resultadoDiv.className = 'result-box error';
            resultadoDiv.innerHTML = `
                <h3 style="color: var(--danger); margin-bottom: 0.5rem;">✗ Error al generar horario</h3>
                <p>${error.message}</p>
                <p>Verifica que los datos ingresados sean coherentes.</p>
            `;
            showToast('Error al generar horario', 'error');
        }
        
        btnGenerar.disabled = false;
        btnGenerar.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"/>
            </svg>
            Generar Horarios
        `;
    }, 1500);
};



const algoritmoGeneracionHorario = () => {
    const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
    const horasPorDia = state.configuracion.clasesporDia;
    const asignaciones = [];
    
    // Create time slots
    const slots = [];
    for (let dia of dias) {
        for (let hora = 0; hora < horasPorDia; hora++) {
            slots.push({ dia, hora, ocupado: false, aulaOcupada: {} });
        }
    }
    
    // Get options
    const optimizarDocentes = document.getElementById('optimizarDocentes')?.checked ?? true;
    const evitarHuecos = document.getElementById('evitarHuecos')?.checked ?? true;
    
    // Track teacher hours
    const horasDocente = {};
    state.docentes.forEach(d => {
        horasDocente[d.id] = 0;
    });
    
    // Group materias by curso
    const materiasPorCurso = {};
    state.materias.forEach(materia => {
        if (!materiasPorCurso[materia.curso]) {
            materiasPorCurso[materia.curso] = [];
        }
        materiasPorCurso[materia.curso].push(materia);
    });
    
    // For each curso, assign all classes
    for (let curso in materiasPorCurso) {
        const materiasDelCurso = materiasPorCurso[curso];
        
        for (let materia of materiasDelCurso) {
            // Find teacher that can teach this subject
            const docentesDisponibles = state.docentes.filter(d => 
                d.materias.includes(materia.id) && 
                horasDocente[d.id] + materia.horasSemana <= d.horasMaximas
            );
            
            if (docentesDisponibles.length === 0) {
                throw new Error(`No hay docentes disponibles para ${materia.nombre} - ${curso}`);
            }
            
            // Sort by current hours (balance load)
            docentesDisponibles.sort((a, b) => horasDocente[a.id] - horasDocente[b.id]);
            const docente = docentesDisponibles[0];
            
            // Assign hours for this subject
            let horasAsignadas = 0;
            
            for (let slot of slots) {
                if (horasAsignadas >= materia.horasSemana) break;
                
                // Check constraints
                if (!docente.diasDisponibles.includes(slot.dia)) continue;
                if (slot.ocupado) continue;
                
                // Check if teacher is available at this slot
                const docenteOcupado = asignaciones.some(a => 
                    a.docenteId === docente.id && a.dia === slot.dia && a.hora === slot.hora
                );
                if (docenteOcupado) continue;

                
                // Check if curso is available at this slot
                const cursoOcupado = asignaciones.some(a => 
                    a.curso === curso && a.dia === slot.dia && a.hora === slot.hora
                );
                if (cursoOcupado) continue;
                
                // Find available aula
                const aulaDisponible = state.aulas.find(aula => !slot.aulaOcupada[aula.id]);
                if (!aulaDisponible) continue;
                
                // Assign class
                asignaciones.push({
                    id: generateId(),
                    materiaId: materia.id,
                    materiaNombre: materia.nombre,
                    docenteId: docente.id,
                    docenteNombre: docente.nombre,
                    aulaId: aulaDisponible.id,
                    aulaNombre: aulaDisponible.nombre,
                    curso: curso,
                    dia: slot.dia,
                    hora: slot.hora
                });
                
                slot.ocupado = true;
                slot.aulaOcupada[aulaDisponible.id] = true;
                horasDocente[docente.id]++;
                horasAsignadas++;
            }
            
            if (horasAsignadas < materia.horasSemana) {
                throw new Error(`No se pudieron asignar todas las horas de ${materia.nombre} - ${curso}`);
            }
        }
    }
    
    return {
        asignaciones,
        fechaGeneracion: new Date().toISOString()
    };
};

// ========================================
// Info Sistema
// ========================================
const updateInfoSistema = () => {
    const infoList = document.getElementById('infoSistema');
    
    const totalHorasRequeridas = state.materias.reduce((sum, m) => sum + m.horasSemana, 0);
    const totalCursos = [...new Set(state.materias.map(m => m.curso))].length;
    
    infoList.innerHTML = `
        <li>${state.docentes.length} docente(s) registrado(s)</li>
        <li>${state.materias.length} materia(s) registrada(s)</li>
        <li>${state.aulas.length} aula(s) disponible(s)</li>
        <li>${totalCursos} curso(s) diferente(s)</li>
        <li>${totalHorasRequeridas} horas totales de clase por semana</li>
    `;
};



// ========================================
// Schedule Visualization
// ========================================
const initScheduleView = () => {
    const vistaSelect = document.getElementById('vistaHorario');
    const filtroSelect = document.getElementById('filtroHorario');
    
    vistaSelect.addEventListener('change', () => {
        updateFiltroOptions();
        updateVistaHorario();
    });
    
    filtroSelect.addEventListener('change', () => {
        updateVistaHorario();
    });
    
    updateFiltroOptions();
};

const updateFiltroOptions = () => {
    const vista = document.getElementById('vistaHorario').value;
    const filtroSelect = document.getElementById('filtroHorario');
    
    let options = '<option value="">Seleccionar...</option>';
    
    if (vista === 'curso') {
        const cursos = [...new Set(state.materias.map(m => m.curso))];
        options += cursos.map(c => `<option value="${c}">${c}</option>`).join('');
    } else if (vista === 'docente') {
        options += state.docentes.map(d => `<option value="${d.id}">${d.nombre}</option>`).join('');
    } else if (vista === 'aula') {
        options += state.aulas.map(a => `<option value="${a.id}">${a.nombre}</option>`).join('');
    }
    
    filtroSelect.innerHTML = options;
};

const updateVistaHorario = () => {
    const display = document.getElementById('horarioDisplay');
    
    if (!state.horarioGenerado) {
        display.innerHTML = `
            <div class="empty-state">
                <svg width="64" height="64" viewBox="0 0 20 20" fill="currentColor" opacity="0.3">
                    <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"/>
                </svg>
                <p>No hay horarios generados aún</p>
                <p>Ve a la pestaña "Generar Horarios" para crear uno</p>
            </div>
        `;
        return;
    }
    
    const vista = document.getElementById('vistaHorario').value;
    const filtro = document.getElementById('filtroHorario').value;
    
    if (!filtro) {
        display.innerHTML = `
            <div class="empty-state">
                <p>Selecciona un filtro para visualizar el horario</p>
            </div>
        `;
        return;
    }
    
    let asignacionesFiltradas = state.horarioGenerado.asignaciones;

    
    if (vista === 'curso') {
        asignacionesFiltradas = asignacionesFiltradas.filter(a => a.curso === filtro);
    } else if (vista === 'docente') {
        asignacionesFiltradas = asignacionesFiltradas.filter(a => a.docenteId === filtro);
    } else if (vista === 'aula') {
        asignacionesFiltradas = asignacionesFiltradas.filter(a => a.aulaId === filtro);
    }
    
    display.innerHTML = renderScheduleTable(asignacionesFiltradas, vista, filtro);
};

const renderScheduleTable = (asignaciones, vista, filtro) => {
    const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
    const horasPorDia = state.configuracion.clasesporDia;
    
    // Calculate time for each hour
    const calcularHora = (horaIndex) => {
        const [h, m] = state.configuracion.horaInicio.split(':').map(Number);
        const minutosTotales = h * 60 + m + (horaIndex * (state.configuracion.duracionClase + state.configuracion.duracionReceso));
        const horas = Math.floor(minutosTotales / 60);
        const minutos = minutosTotales % 60;
        return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}`;
    };
    
    // Get title
    let titulo = '';
    if (vista === 'curso') {
        titulo = `Horario - Curso ${filtro}`;
    } else if (vista === 'docente') {
        const docente = state.docentes.find(d => d.id === filtro);
        titulo = `Horario - Docente: ${docente?.nombre || 'Desconocido'}`;
    } else if (vista === 'aula') {
        const aula = state.aulas.find(a => a.id === filtro);
        titulo = `Horario - Aula: ${aula?.nombre || 'Desconocido'}`;
    }
    
    let html = `<h3 style="margin-bottom: 1rem; color: var(--text-primary);">${titulo}</h3>`;
    html += '<table class="schedule-table">';
    html += '<thead><tr><th>Hora</th>';
    
    dias.forEach(dia => {
        html += `<th>${dia}</th>`;
    });
    
    html += '</tr></thead><tbody>';
    
    for (let hora = 0; hora < horasPorDia; hora++) {
        html += '<tr>';
        html += `<td style="font-weight: 600; white-space: nowrap;">${calcularHora(hora)}</td>`;
        
        dias.forEach(dia => {
            const clase = asignaciones.find(a => a.dia === dia && a.hora === hora);
            
            if (clase) {
                let detalles = '';
                if (vista === 'curso') {
                    detalles = `${clase.materiaNombre}<br><small>Docente: ${clase.docenteNombre}<br>Aula: ${clase.aulaNombre}</small>`;
                } else if (vista === 'docente') {
                    detalles = `${clase.materiaNombre}<br><small>Curso: ${clase.curso}<br>Aula: ${clase.aulaNombre}</small>`;
                } else if (vista === 'aula') {
                    detalles = `${clase.materiaNombre}<br><small>Curso: ${clase.curso}<br>Docente: ${clase.docenteNombre}</small>`;
                }
                
                html += `<td><div class="schedule-item"><div class="schedule-item-title">${detalles}</div></div></td>`;
            } else {
                html += '<td><div class="schedule-cell"></div></td>';
            }
        });
        
        html += '</tr>';
    }
    
    html += '</tbody></table>';
    return html;
};



// ========================================
// Export & Print
// ========================================
const initExportPrint = () => {
    document.getElementById('btnImprimir').addEventListener('click', () => {
        if (!state.horarioGenerado) {
            showToast('No hay horario para imprimir', 'error');
            return;
        }
        window.print();
    });
    
    document.getElementById('btnExportar').addEventListener('click', () => {
        if (!state.horarioGenerado) {
            showToast('No hay horario para exportar', 'error');
            return;
        }
        
        showToast('Funcionalidad de exportación a PDF en desarrollo', 'info');
        // En una implementación completa, aquí se usaría una librería como jsPDF
    });
};

// ========================================
// Initialization
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    initTabs();
    initTheme();
    initDocentes();
    initMaterias();
    initAulas();
    initConfigHorario();
    initScheduleView();
    initExportPrint();
    
    // Update materia select on load
    updateDocenteMateriaSelect();
    
    // Attach event to generate button
    document.getElementById('btnGenerar').addEventListener('click', generarHorario);
    
    console.log('✓ Sistema de Horarios Escolares inicializado correctamente');
});
