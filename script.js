const mallaData = [
    { ciclo: 1, cursos: [
        { id: 1957, nombre: "Introducción a la Ingeniería Industrial", cr: 2, pre: [] },
        { id: 1958, nombre: "Expresión Gráfica en Ingeniería", cr: 2, pre: [] },
        { id: 1854, nombre: "Desarrollo Personal", cr: 3, pre: [] },
        { id: 1855, nombre: "Desarrollo del Pensamiento Lógico Matemático", cr: 3, pre: [] },
        { id: 1857, nombre: "Lectura Crítica y Redacción de Textos Académicos", cr: 3, pre: [] },
        { id: 1863, nombre: "Introducción al Análisis Matemático", cr: 4, pre: [] },
        { id: 1864, nombre: "Química General", cr: 4, pre: [] },
        { id: 1883, nombre: "Electivo I (EL 1)", cr: 1, pre: [] }
    ]},
    { ciclo: 2, cursos: [
        { id: 2047, nombre: "Álgebra Lineal", cr: 4, pre: [1855] },
        { id: 1858, nombre: "Sociedad, Cultura y Ecología", cr: 3, pre: [] },
        { id: 1859, nombre: "Cultura Investigativa y Pensamiento Crítico", cr: 3, pre: [] },
        { id: 1860, nombre: "Ética, Convivencia Humana y Ciudadanía", cr: 3, pre: [] },
        { id: 1861, nombre: "Análisis Matemático", cr: 4, pre: [1863] },
        { id: 1875, nombre: "Física General", cr: 4, pre: [1863] },
        { id: 1888, nombre: "Electivo II (EL 1)", cr: 1, pre: [] }
    ]},
    { ciclo: 3, cursos: [
        { id: 2242, nombre: "Diseño de Ingeniería I", cr: 3, pre: [1958] },
        { id: 2243, nombre: "Química Industrial", cr: 4, pre: [1864] },
        { id: 2244, nombre: "Física General II", cr: 4, pre: [1875] },
        { id: 2245, nombre: "Análisis Matemático II", cr: 4, pre: [1861] },
        { id: 2246, nombre: "Lenguajes de Programación", cr: 4, pre: [2047] },
        { id: 2247, nombre: "Microeconomía", cr: 3, pre: [] }
    ]},
    { ciclo: 4, cursos: [
        { id: 2494, nombre: "Diseño de Ingeniería II", cr: 3, pre: [2242] },
        { id: 2495, nombre: "Estadística I", cr: 4, pre: [1861] },
        { id: 2496, nombre: "Mecánica de Sólidos", cr: 4, pre: [1875] },
        { id: 2497, nombre: "Ecuaciones Diferenciales", cr: 4, pre: [2245] },
        { id: 2498, nombre: "Macroeconomía", cr: 3, pre: [2247] },
        { id: 2499, nombre: "Termodinámica", cr: 4, pre: [2243, 2244] }
    ]},
    { ciclo: 5, cursos: [
        { id: 2712, nombre: "Ingeniería Eléctrica Industrial", cr: 4, pre: [2244] },
        { id: 2713, nombre: "Estadística II", cr: 4, pre: [2495] },
        { id: 2714, nombre: "Metodología de la Investigación", cr: 3, pre: [2495] },
        { id: 2715, nombre: "Materiales Industriales", cr: 3, pre: [2496] },
        { id: 2716, nombre: "Contabilidad Empresarial", cr: 3, pre: [2498] },
        { id: 2717, nombre: "Operaciones y Procesos Unitarios", cr: 3, pre: [2499] },
        { id: 2718, nombre: "Electivo III (EL 1)", cr: 2, pre: [] }
    ]},
    { ciclo: 6, cursos: [
        { id: 3133, nombre: "Estudio de Trabajo I", cr: 3, pre: [2713] },
        { id: 3134, nombre: "Investigación de Mercados", cr: 2, pre: [2713] },
        { id: 3135, nombre: "Maquinarias y Equipos Industriales", cr: 3, pre: [2717] },
        { id: 3136, nombre: "Base de Datos", cr: 3, pre: [2246] },
        { id: 3137, nombre: "Costos Industriales", cr: 3, pre: [2716] },
        { id: 3138, nombre: "Procesos Industriales", cr: 3, pre: [2715, 2717] },
        { id: 3139, nombre: "Métodos Numéricos Computacionales", cr: 3, pre: [2497] },
        { id: 3140, nombre: "Electivo IV (EL 1)", cr: 2, pre: [] }
    ]},
    { ciclo: 7, cursos: [
        { id: 3452, nombre: "Marketing", cr: 3, pre: [3134] },
        { id: 3453, nombre: "Investigación de Operaciones I", cr: 4, pre: [3139] },
        { id: 3454, nombre: "Seguridad y Salud Ocupacional", cr: 4, pre: [3133] },
        { id: 3455, nombre: "Estudio del Trabajo II", cr: 3, pre: [3133] },
        { id: 3456, nombre: "Gestión de Procesos", cr: 3, pre: [3133] },
        { id: 3457, nombre: "Ingeniería Económica y Financiera", cr: 3, pre: [3137] },
        { id: 3458, nombre: "Electivo V (EL 1)", cr: 2, pre: [] }
    ]},
    { ciclo: 8, cursos: [
        { id: 4351, nombre: "Logística", cr: 3, pre: [3452] },
        { id: 4352, nombre: "Investigación de Operaciones II", cr: 4, pre: [3453] },
        { id: 4353, nombre: "Ingeniería Ambiental", cr: 3, pre: [3454] },
        { id: 4354, nombre: "Planeamiento y Control de Operaciones", cr: 4, pre: [3455] },
        { id: 4355, nombre: "Control de Calidad", cr: 2, pre: [3456] },
        { id: 4356, nombre: "Diseño de Productos", cr: 2, pre: [2494] },
        { id: 4357, nombre: "Prácticas Pre Profesionales", cr: 2, pre: [3454, 3455] },
        { id: 4358, nombre: "Electivo VI (EL 1)", cr: 2, pre: [] }
    ]},
    { ciclo: 9, cursos: [
        { id: 4360, nombre: "Simulación de Sistemas", cr: 4, pre: [4352] },
        { id: 4361, nombre: "Gestión de la Calidad", cr: 3, pre: [4355] },
        { id: 4362, nombre: "Ingeniería de Software", cr: 3, pre: [3136] },
        { id: 4363, nombre: "Formulación y Evaluación de Proyectos", cr: 4, pre: [3457] },
        { id: 4364, nombre: "Sistemas Integrados de Gestión", cr: 3, pre: [3454, 4353] },
        { id: 4365, nombre: "Sistemas de Producción Avanzados", cr: 3, pre: [3138] },
        { id: 4366, nombre: "Electivo VII (EL 1)", cr: 2, pre: [] }
    ]},
    { ciclo: 10, cursos: [
        { id: 4368, nombre: "Gestión Estratégica de Organizaciones", cr: 3, pre: [3452] },
        { id: 4369, nombre: "Administración de Recursos Humanos", cr: 2, pre: [1854] },
        { id: 4370, nombre: "Diseño de Plantas Industriales", cr: 3, pre: [4365] },
        { id: 4371, nombre: "Gerencia de Proyectos", cr: 3, pre: [4363] },
        { id: 4373, nombre: "Sistemas de Información Gerencial", cr: 3, pre: [4362] },
        { id: 4374, nombre: "Gerencia de Operaciones", cr: 3, pre: [4354] },
        { id: 5269, nombre: "Trabajo de Investigación", cr: 3, pre: [2714] },
        { id: 4375, nombre: "Electivo VIII (EL 1)", cr: 2, pre: [] }
    ]}
];

let aprobados = JSON.parse(localStorage.getItem("ind_ap")) || [];
let planeados = JSON.parse(localStorage.getItem("ind_pl")) || [];
let cycleFilter = localStorage.getItem("ind_cycle_filter") || "all";

function findCurso(id) {
    for (const sem of mallaData) {
        const curso = sem.cursos.find(c => c.id === id);
        if (curso) return curso;
    }
    return null;
}

function uncheckDependents(courseId) {
    mallaData.forEach(sem => {
        sem.cursos.forEach(curso => {
            if (curso.pre.includes(courseId) && aprobados.includes(curso.id)) {
                aprobados = aprobados.filter(id => id !== curso.id);
                uncheckDependents(curso.id);
            }
        });
    });
}

function matchesCycleFilter(ciclo) {
    if (cycleFilter === "odd") return ciclo % 2 !== 0;
    if (cycleFilter === "even") return ciclo % 2 === 0;
    return true;
}

function setCycleFilter(mode) {
    cycleFilter = mode;
    localStorage.setItem("ind_cycle_filter", cycleFilter);
    syncFilterButtons();
    render();
}

function syncFilterButtons() {
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === cycleFilter);
    });
}

function render() {
    const grid = document.getElementById("malla-grid");
    if (!grid) return;
    grid.innerHTML = "";

    let totalAprobadosCr = 0;
    let totalCarreraCr = 0;

    mallaData.forEach((sem, index) => {
        const isCycleMatch = matchesCycleFilter(sem.ciclo);
        const col = document.createElement("div");
        col.className = `ciclo-col ${!isCycleMatch ? "ciclo-atenuado" : ""}`;

        const allIds = sem.cursos.map(c => c.id);
        const isCycleDone = allIds.every(id => aprobados.includes(id));
        const labelText = isCycleDone ? "Sí" : "No";

        let sumCicloAp = 0;
        let sumCicloTotal = 0;
        let bodyHtml = "";

        sem.cursos.forEach(c => {
            sumCicloTotal += c.cr;
            totalCarreraCr += c.cr;

            const isAp = aprobados.includes(c.id);
            const isPl = planeados.includes(c.id);
            const unmet = c.pre.filter(p => !aprobados.includes(p));
            const isLock = !isAp && unmet.length > 0;
            const highlightClass = cycleFilter !== "all" && isCycleMatch && !isAp ? "ciclo-resaltado" : "";

            if (isAp) {
                sumCicloAp += c.cr;
                totalAprobadosCr += c.cr;
            }

            bodyHtml += `
                <div class="curso ${isAp ? "aprobado" : ""} ${isPl ? "planeado" : ""} ${isLock ? "bloqueado" : ""} ${highlightClass}"
                     data-id="${c.id}">
                    <strong>${c.id}</strong> - ${c.nombre}<br>
                    <small>Ciclo ${sem.ciclo} · ${c.cr} cr.</small>
                </div>`;
        });

        col.innerHTML = `
            <div class="ciclo-header">
                Ciclo ${sem.ciclo} (${sem.ciclo % 2 === 0 ? "Par" : "Impar"})
                <label class="ciclo-check-container">
                    <span class="ciclo-label">${labelText}</span>
                    <input type="checkbox" ${isCycleDone ? "checked" : ""}
                           onchange="toggleCiclo(${index}, this.checked)">
                </label>
            </div>
            <div class="ciclo-body">${bodyHtml}</div>
            <div class="ciclo-footer">Aprobados: ${sumCicloAp} / ${sumCicloTotal} cr.</div>`;

        grid.appendChild(col);
    });

    const statsEl = document.getElementById("total-ap-credits");
    if (statsEl) {
        statsEl.innerText = `${totalAprobadosCr} / ${totalCarreraCr}`;
    }

    document.querySelectorAll(".curso").forEach(card => {
        const id = parseInt(card.dataset.id, 10);
        const curso = findCurso(id);
        if (!curso) return;

        let longPressTimer = null;
        let longPressTriggered = false;

        card.addEventListener("touchstart", () => {
            longPressTriggered = false;
            longPressTimer = setTimeout(() => {
                longPressTriggered = true;
                togglePl(id);
            }, 500);
        }, { passive: true });

        card.addEventListener("touchend", () => {
            clearTimeout(longPressTimer);
        });

        card.addEventListener("touchmove", () => {
            clearTimeout(longPressTimer);
        });

        card.addEventListener("click", () => {
            if (longPressTriggered) {
                longPressTriggered = false;
                return;
            }
            const unmet = curso.pre.filter(p => !aprobados.includes(p));
            if (!aprobados.includes(id) && unmet.length > 0) {
                const nombres = unmet.map(pid => {
                    const preCurso = findCurso(pid);
                    return preCurso ? `${preCurso.id} - ${preCurso.nombre}` : pid;
                }).join(", ");
                alert(`Curso bloqueado. Prerrequisitos pendientes: ${nombres}`);
            } else {
                toggleAp(id);
            }
        });

        card.addEventListener("contextmenu", (e) => {
            e.preventDefault();
            togglePl(id);
        });
    });

    updatePlanner();
}

function toggleCiclo(semIdx, isChecked) {
    const ids = mallaData[semIdx].cursos.map(c => c.id);
    if (isChecked) {
        ids.forEach(id => {
            if (!aprobados.includes(id)) aprobados.push(id);
            planeados = planeados.filter(p => p !== id);
        });
    } else {
        ids.forEach(id => {
            aprobados = aprobados.filter(a => a !== id);
            uncheckDependents(id);
        });
    }
    save();
}

function togglePlanner() {
    document.getElementById("planner-panel").classList.toggle("active");
}

function toggleAp(id) {
    if (aprobados.includes(id)) {
        aprobados = aprobados.filter(i => i !== id);
        uncheckDependents(id);
    } else {
        aprobados.push(id);
        planeados = planeados.filter(i => i !== id);
    }
    save();
}

function togglePl(id) {
    if (aprobados.includes(id)) return;
    if (planeados.includes(id)) {
        planeados = planeados.filter(i => i !== id);
    } else {
        planeados.push(id);
    }
    save();
}

function updatePlanner() {
    const list = document.getElementById("planned-list");
    const totalDisp = document.getElementById("planned-total");
    const btnTotal = document.getElementById("btn-total");
    const card = document.getElementById("status-card");
    const warning = document.getElementById("warning-msg");

    if (!list) return;
    list.innerHTML = "";
    let total = 0;

    planeados.forEach(id => {
        const curso = findCurso(id);
        if (curso) {
            total += curso.cr;
            list.innerHTML += `<li><span>${curso.nombre}</span> <strong>${curso.cr} cr.</strong></li>`;
        }
    });

    if (totalDisp) totalDisp.innerText = total;
    if (btnTotal) btnTotal.innerText = total;

    if (total > 22) {
        if (totalDisp) totalDisp.className = "over-limit-text";
        if (card) card.classList.add("over-limit");
        if (warning) warning.style.display = "block";
    } else {
        if (totalDisp) totalDisp.className = "";
        if (card) card.classList.remove("over-limit");
        if (warning) warning.style.display = "none";
    }
}

function save() {
    localStorage.setItem("ind_ap", JSON.stringify(aprobados));
    localStorage.setItem("ind_pl", JSON.stringify(planeados));
    render();
}

function resetAll() {
    if (confirm("¿Seguro que quieres borrar todo tu progreso y planificación?")) {
        aprobados = [];
        planeados = [];
        save();
    }
}

syncFilterButtons();
render();