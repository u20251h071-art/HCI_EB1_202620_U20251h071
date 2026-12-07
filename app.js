// ==========================================================================
// DATOS DE LAS TRES INTERFACES
// ==========================================================================
const ofertasExplorar = [
  {
    id: 101,
    cargo: 'Practicante de Inteligencia de Negocios',
    empresa: 'TechAndes Perú',
    salario: 'S/ 1,500',
    ubicacion: 'Lima (Híbrido)',
    tipo: 'Prácticas',
    skills: ['Inglés', 'Excel', 'Power BI'],
    postulado: false
  },
  {
    id: 102,
    cargo: 'Asistente de Operaciones Internacionales',
    empresa: 'Global Trade SAC',
    salario: 'S/ 2,200',
    ubicacion: 'Remoto',
    tipo: 'Prácticas',
    skills: ['Árabe', 'Inglés', 'Francés'],
    postulado: false
  },
  {
    id: 103,
    cargo: 'Analista Junior de Procesos',
    empresa: 'Corporación Lima Sur',
    salario: 'S/ 2,800',
    ubicacion: 'Lima',
    tipo: 'Junior / Tiempo Completo',
    skills: ['Lean', 'Excel', 'SQL'],
    postulado: false
  }
];

const ofertasPorSector = {
  tech: [
    {
      empresa: 'DataPulse LATAM',
      puesto: 'Analista de Datos (Transición)',
      ubicacion: 'Remoto',
      detalle: 'Ideal para perfiles que dominan Excel Avanzado y Power BI.'
    },
    {
      empresa: 'InnovaCloud Perú',
      puesto: 'Product Analyst Jr.',
      ubicacion: 'Miraflores / Híbrido',
      detalle: 'Valora experiencia previa en gestión de equipos y análisis.'
    }
  ],
  fintech: [
    {
      empresa: 'PayFast Perú',
      puesto: 'Especialista de Riesgo Digital',
      ubicacion: 'San Isidro',
      detalle: 'Aprovecha tu capacidad analítica en productos financieros.'
    },
    {
      empresa: 'KreditoYa',
      puesto: 'Analista de Operaciones Fintech',
      ubicacion: 'Remoto',
      detalle: 'Requiere SQL básico y seguimiento de indicadores.'
    }
  ],
  ecommerce: [
    {
      empresa: 'MercadoAndino',
      puesto: 'Coordinador de Catálogo y Pricing',
      ubicacion: 'Lima / Híbrido',
      detalle: 'Enfoque comercial apoyado en Excel Avanzado.'
    },
    {
      empresa: 'LogiExpress',
      puesto: 'Analista de Cadena de Suministro',
      ubicacion: 'Surco',
      detalle: 'Transición directa desde gestión operativa.'
    }
  ]
};

// ==========================================================================
// CONTROL UNIFICADO DE NAVEGACIÓN ENTRE LAS 3 PANTALLAS
// ==========================================================================
function cambiarVista(targetId) {
  const allViews = document.querySelectorAll('.view-section');
  const targetSection = document.getElementById(targetId);

  if (!targetSection) return;

  // Ocultar todas las vistas y mostrar la elegida
  allViews.forEach((sec) => sec.classList.add('hidden'));
  targetSection.classList.remove('hidden');

  // Sincronizar botones de pestañas y píldoras
  document.querySelectorAll('.nav-btn[data-target], .seg-pill[data-target]').forEach((btn) => {
    if (btn.getAttribute('data-target') === targetId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Actualizar subtítulo en la barra superior según cada boceto
  const subtitulo = document.getElementById('subtitulo-perfil');
  if (targetId === 'view-comparador') {
    subtitulo.textContent = 'Senior Profesional';
  } else if (targetId === 'view-cambio-sector') {
    subtitulo.textContent = 'Cambio de Sector (IA)';
  } else {
    subtitulo.textContent = 'Perfil General';
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Asignar eventos a todos los botones de navegación
document.querySelectorAll('.nav-btn[data-target], .seg-pill[data-target]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const destino = btn.getAttribute('data-target');
    cambiarVista(destino);
  });
});

// Acceso directo a "Mis postulaciones"
document.getElementById('btn-ir-postulaciones').addEventListener('click', () => {
  cambiarVista('view-explorar');
  setTimeout(() => {
    document.getElementById('panel-postulaciones').scrollIntoView({ behavior: 'smooth' });
  }, 100);
});

// ==========================================================================
// PANTALLA 1: EXPLORAR + SUGERENCIAS IA
// ==========================================================================
function renderOportunidades(filtroTexto = '', filtroTipo = '') {
  const container = document.getElementById('lista-oportunidades');
  container.innerHTML = '';

  const filtradas = ofertasExplorar.filter((job) => {
    const matchTexto =
      job.cargo.toLowerCase().includes(filtroTexto.toLowerCase()) ||
      job.empresa.toLowerCase().includes(filtroTexto.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(filtroTexto.toLowerCase()));

    const matchTipo = !filtroTipo || filtroTipo === 'Todas' || job.tipo === filtroTipo;
    return matchTexto && matchTipo;
  });

  if (filtradas.length === 0) {
    container.innerHTML = `<div class="card"><p>No hay ofertas que coincidan con el filtro actual.</p></div>`;
    return;
  }

  filtradas.forEach((job) => {
    const card = document.createElement('article');
    card.className = 'card job-card';
    card.innerHTML = `
      <div>
        <h4>${job.cargo}</h4>
        <div class="job-meta">
          <span>🏢 ${job.empresa}</span>
          <span>💵 ${job.salario}</span>
          <span>📍 ${job.ubicacion}</span>
        </div>
        <div class="skill-tags">
          ${job.skills.map((skill) => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>
      </div>
      <div>
        <button type="button" class="btn-emerald" ${job.postulado ? 'disabled' : ''} onclick="postularOferta(${job.id})">
          ${job.postulado ? '✓ Postulado' : 'Postular'}
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

function postularOferta(id) {
  const job = ofertasExplorar.find((j) => j.id === id);
  if (!job || job.postulado) return;

  job.postulado = true;
  renderOportunidades(document.getElementById('global-search').value);
  agregarPostulacionAlPanel(`${job.empresa} — ${job.cargo}`);
  mostrarToast(`¡Postulación enviada a ${job.empresa}!`);
}

function agregarPostulacionAlPanel(descripcion) {
  const lista = document.getElementById('lista-estados');
  const item = document.createElement('li');
  item.className = 'status-item';
  item.innerHTML = `
    <span class="status-badge badge-received">● Recibida</span>
    <p class="company-name"><strong>Nueva postulación</strong> — ${descripcion}</p>
  `;
  lista.prepend(item);

  const countSpan = document.getElementById('count-postulaciones');
  countSpan.textContent = parseInt(countSpan.textContent, 10) + 1;
}

// Controles de la caja IA en Explorar
document.getElementById('btn-editar-pref').addEventListener('click', () => {
  document.getElementById('ia-preferences-display').classList.add('hidden');
  document.getElementById('ia-preferences-edit').classList.remove('hidden');
});

document.getElementById('btn-guardar-pref').addEventListener('click', () => {
  const nuevoTipo = document.getElementById('edit-tipo').value;
  const nuevaUbicacion = document.getElementById('edit-ubicacion').value;

  document.getElementById('pref-tipo').textContent = nuevoTipo;
  document.getElementById('pref-ubicacion').textContent = nuevaUbicacion;

  document.getElementById('ia-preferences-edit').classList.add('hidden');
  document.getElementById('ia-preferences-display').classList.remove('hidden');
  mostrarToast('Criterios de IA actualizados.');
});

document.getElementById('btn-aceptar-ia').addEventListener('click', () => {
  const tipoActual = document.getElementById('pref-tipo').textContent;
  document.getElementById('ia-feedback-msg').textContent =
    `✓ Sugerencia IA aplicada: Filtrando oportunidades de "${tipoActual}".`;
  renderOportunidades('', tipoActual);
});

document.getElementById('btn-rechazar-ia').addEventListener('click', () => {
  document.getElementById('ia-feedback-msg').textContent =
    'Sugerencia descartada. Mostrando todas las ofertas disponibles.';
  renderOportunidades();
});

document.getElementById('global-search').addEventListener('input', (e) => {
  renderOportunidades(e.target.value);
});

// ==========================================================================
// PANTALLA 2: COMPARADOR - SENIOR PROFESIONAL
// ==========================================================================
document.getElementById('btn-editar-criterios').addEventListener('click', () => {
  document.getElementById('panel-criterios-ia').classList.toggle('hidden');
});

document.querySelectorAll('input[name="prioridad_ia"]').forEach((radio) => {
  radio.addEventListener('change', (e) => {
    const v1 = document.getElementById('verdict-1');
    const v2 = document.getElementById('verdict-2');
    const b1 = document.getElementById('badge-rec-1');
    const b2 = document.getElementById('badge-rec-2');

    if (e.target.value === 'ubicacion') {
      v1.classList.remove('recommended-border');
      v2.classList.add('recommended-border');
      b1.classList.add('hidden');
      b2.classList.remove('hidden');
      mostrarToast('IA recalibrada: Opción 2 recomendada por ubicación en Surco.');
    } else {
      v2.classList.remove('recommended-border');
      v1.classList.add('recommended-border');
      b2.classList.add('hidden');
      b1.classList.remove('hidden');
      mostrarToast('IA recalibrada: Opción 1 recomendada por remuneración y remoto.');
    }
  });
});

document.getElementById('btn-verificar-requisitos').addEventListener('click', () => {
  mostrarToast('✓ Verificación IA completada: 96% de coincidencia con Trabajo 1.');
});

// Filtros superiores del comparador (feedback visual)
document.querySelectorAll('.filter-select').forEach((sel) => {
  sel.addEventListener('change', () => {
    mostrarToast(`Filtro actualizado: ${sel.options[sel.selectedIndex].text}`);
  });
});

function postularDesdeOtraVista(nombrePuesto) {
  agregarPostulacionAlPanel(nombrePuesto);
  mostrarToast(`¡Postulación registrada para ${nombrePuesto}!`);
}

// ==========================================================================
// PANTALLA 3: CAMBIO DE SECTOR (RUTA GUIADA IA)
// ==========================================================================
function renderOfertasCompatibles(sectorKey) {
  const container = document.getElementById('ofertas-compatibles-list');
  const ofertas = ofertasPorSector[sectorKey] || [];
  container.innerHTML = '';

  ofertas.forEach((of) => {
    const div = document.createElement('article');
    div.className = 'card compatible-card';
    div.innerHTML = `
      <div class="card-header-flex">
        <div>
          <p><strong>Empresa:</strong> ${of.empresa}</p>
          <p><strong>Puesto:</strong> ${of.puesto}</p>
          <p><strong>Ubicación:</strong> ${of.ubicacion}</p>
          <p><small><strong>Detalle:</strong> ${of.detalle}</small></p>
        </div>
        <button type="button" class="btn-emerald" onclick="postularDesdeOtraVista('${of.empresa} — ${of.puesto}')">
          Postular
        </button>
      </div>
    `;
    container.appendChild(div);
  });
}

document.querySelectorAll('#habilidades-chips .chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('active');
    mostrarToast('Habilidades actualizadas en el análisis de perfil IA.');
  });
});

document.querySelectorAll('#sectores-list .sector-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#sectores-list .sector-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderOfertasCompatibles(btn.getAttribute('data-sector'));
  });
});

const courseChecks = document.querySelectorAll('.course-check');
courseChecks.forEach((chk) => {
  chk.addEventListener('change', () => {
    let total = 0;
    courseChecks.forEach((c) => {
      if (c.checked) total += parseInt(c.getAttribute('data-pct'), 10);
    });
    document.getElementById('ruta-porcentaje').textContent = `${total}%`;
    document.getElementById('ruta-barra').style.width = `${total}%`;
  });
});

document.getElementById('btn-aceptar-ruta').addEventListener('click', () => {
  document.getElementById('ruta-feedback').textContent =
    '✓ Ruta de transición aceptada y guardada en tu perfil.';
  mostrarToast('Ruta de aprendizaje activada.');
});

document.getElementById('btn-modificar-ruta').addEventListener('click', () => {
  document.getElementById('ruta-feedback').textContent =
    'Marca o desmarca los cursos de la lista superior para recalcular tu porcentaje de avance.';
});

// ==========================================================================
// UTILIDAD TOAST E INICIALIZACIÓN
// ==========================================================================
function mostrarToast(mensaje) {
  const toast = document.getElementById('toast');
  toast.textContent = mensaje;
  toast.classList.remove('hidden');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

renderOportunidades();
renderOfertasCompatibles('tech');