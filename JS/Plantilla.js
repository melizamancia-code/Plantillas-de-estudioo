// Template data
const templates = [
  {
    id: 1,
    title: "Planificador Semanal Minimalista",
    description:
      "Organiza tu semana con este elegante planificador minimalista. Perfecto para estudiantes y profesionales.",
    category: "planners",
    tags: ["semanal", "minimalista", "productividad"],
    image: "../JS/IMG/Plantilla de calendario minimalista.png",
  },
  {
    id: 2,
    title: "Horario de Clases Universitario",
    description: "Mantén organizadas todas tus clases, horarios y ubicaciones en un formato claro y visual.",
    category: "schedules",
    tags: ["universiule.pngdad", "horario", "clases"],
    image: "../JS/IMG/Horario de clases para universitarios.PNG",
  },
  {
    id: 3,
    title: "Notas de Estudio Cornell",
    description: "Sistema de notas Cornell para maximizar tu aprendizaje y retención de información.",
    category: "notes",
    tags: ["cornell", "notas", "estudio"],
    image: "../JS/IMG/Screenshot 2025-08-21 090809.PNG",
  },
  {
    id: 4,
    title: "Mapa Mental Creativo",
    description: "Visualiza y conecta ideas de manera creativa con este template de mapa mental colorido.",
    category: "mindmaps",
    tags: ["creativo", "ideas", "visual"],
    image: "../JS/IMG/Mapa mental interactivo.PNG",
  },
  {
    id: 5,
    title: "Calendario Mensual Académico",
    description: "Planifica todo tu mes académico con fechas importantes, exámenes y entregas.",
    category: "calendars",
    tags: ["mensual", "académico", "exámenes"],
    image: "../JS/IMG/Calendario Mensual.PNG",
  },
  {
    id: 6,
    title: "Flashcards",
    description: "Aprende de manera efectiva con estas tarjetas de estudio interactivas.",
    category: "flashcards",
    tags: ["vocabulario", "idiomas", "memorización"],
    image: "../JS/IMG/Flashcards interactivas.PNG",
  },
  {
    id: 7,
    title: "Planificador de Proyectos",
    description: "Gestiona tus proyectos académicos desde la planificación hasta la entrega final.",
    category: "planners",
    tags: ["proyectos", "gestión", "académico"],
    image: "../JS/IMG/Planificador de proyectos.PNG",
  },
  {

    id: 9,
    title: "Notas de Lectura",
    description: "Organiza tus notas de lectura con secciones para resúmenes, citas y reflexiones.",
    category: "notes",
    tags: ["lectura", "resumen", "análisis"],
    image: "../JS/IMG/Notas de lectura.PNG",
  },
  {
    id: 10,
    title: "Mapa Conceptual",
    description: "Conecta conceptos complejos de manera visual para un mejor entendimiento.",
    category: "mindmaps",
    tags: ["conceptual", "académico", "conexiones"],
    image: "../JS/IMG/Mapa conceptual.PNG",
  },
  {
    id: 11,
    title: "Calendario de Exámenes",
    description: "Nunca olvides una fecha de examen con este calendario especializado para estudiantes.",
    category: "calendars",
    tags: ["exámenes", "fechas", "recordatorios"],
    image: "../JS/IMG/Calendario para examenes.PNG",
  },
  
  
]

// State management
let currentCategory = "all"
let displayedTemplates = 6
let filteredTemplates = templates
const favoriteTemplates = []
let recentTemplates = []
let currentTemplateId = null

// DOM elements
const templatesGrid = document.getElementById("templatesGrid")
const loadMoreBtn = document.getElementById("loadMoreBtn")
const searchInput = document.querySelector(".search-input")
const categoryCards = document.querySelectorAll(".category-card")
const navItems = document.querySelectorAll(".nav-dropdown-content .nav-item[data-category]")
const sidebarNavItems = document.querySelectorAll(".nav-dropdown-content .nav-item:not([data-category])")
const templateModal = document.getElementById("templateModal")
const closeModal = document.getElementById("closeModal")
const favoritesBtn = document.getElementById("favoritesBtn")
const heartIcon = document.getElementById("heartIcon")
const favoritesText = document.getElementById("favoritesText")

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  renderTemplates()
  setupEventListeners()
})

// Setup event listeners
function setupEventListeners() {
  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.dataset.category
      filterTemplates(category)
      clearAllActiveStates()
      card.classList.add("active")
    })
  })

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const category = item.dataset.category
      filterTemplates(category)
      clearAllActiveStates()
      item.classList.add("active")
    })
  })

  sidebarNavItems.forEach((item) => {
    item.addEventListener("click", () => {
      const text = item.querySelector("span").textContent
      clearAllActiveStates()
      item.classList.add("active")

      if (text === "Inicio") {
        showAllTemplates()
      } else if (text === "Favoritos") {
        showFavoriteTemplates()
      } else if (text === "Recientes") {
        showRecentTemplates()
      }
    })
  })

  let searchTimeout
  searchInput.addEventListener("input", (e) => {
    clearTimeout(searchTimeout)
    searchTimeout = setTimeout(() => {
      searchTemplates(e.target.value)
    }, 300)
  })

  loadMoreBtn.addEventListener("click", loadMoreTemplates)

  closeModal.addEventListener("click", closeTemplateModal)
  templateModal.addEventListener("click", (e) => {
    if (e.target === templateModal) {
      closeTemplateModal()
    }
  })

  document.addEventListener("click", (e) => {
    if (e.target.closest("#favoritesBtn")) {
      toggleFavorite()
    }
  })

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && templateModal.classList.contains("active")) {
      closeTemplateModal()
    }
  })
}

function clearAllActiveStates() {
  categoryCards.forEach((card) => card.classList.remove("active"))
  navItems.forEach((item) => item.classList.remove("active"))
  sidebarNavItems.forEach((item) => item.classList.remove("active"))
}

function setActiveNavItem(activeItem) {
  clearAllActiveStates()
  if (activeItem) {
    activeItem.classList.add("active")
  }
}

function showAllTemplates() {
  currentCategory = "all"
  filteredTemplates = templates
  displayedTemplates = 6
  renderTemplates()
  updateLoadMoreButton()
}

function showFavoriteTemplates() {
  currentCategory = "favorites"
  filteredTemplates = favoriteTemplates
  displayedTemplates = favoriteTemplates.length
  renderTemplates()
  updateLoadMoreButton()
}

function showRecentTemplates() {
  currentCategory = "recent"
  filteredTemplates = recentTemplates
  displayedTemplates = recentTemplates.length
  renderTemplates()
  updateLoadMoreButton()
}

function filterTemplates(category) {
  currentCategory = category
  displayedTemplates = 6

  if (category === "all") {
    filteredTemplates = templates
  } else {
    filteredTemplates = templates.filter((template) => template.category === category)
  }

  renderTemplates()
  updateLoadMoreButton()
}

function searchTemplates(query) {
  const searchTerm = query.toLowerCase().trim()

  if (searchTerm === "") {
    filterTemplates(currentCategory)
    return
  }

  filteredTemplates = templates.filter((template) => {
    return (
      template.title.toLowerCase().includes(searchTerm) ||
      template.description.toLowerCase().includes(searchTerm) ||
      template.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
    )
  })

  displayedTemplates = filteredTemplates.length
  renderTemplates()
  updateLoadMoreButton()
}

function renderTemplates() {
  const templatesToShow = filteredTemplates.slice(0, displayedTemplates)

  if (templatesToShow.length === 0) {
    let message = "No se encontraron plantillas."
    if (currentCategory === "favorites") {
      message = "No tienes plantillas favoritas aún. ¡Agrega algunas!"
    } else if (currentCategory === "recent") {
      message = "No has visto plantillas recientemente."
    }

    templatesGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
        <i class="fas fa-search" style="font-size: 3rem; color: #cbd5e1; margin-bottom: 1rem;"></i>
        <p style="color: #64748b; font-size: 1.1rem;">${message}</p>
      </div>
    `
    return
  }

  templatesGrid.innerHTML = templatesToShow
    .map(
      (template) => `
        <div class="template-card" onclick="openTemplateModal(${template.id})">
            <img src="${template.image}" alt="${template.title}" class="template-image">
            <div class="template-content">
                <h3 class="template-title">${template.title}</h3>
                <p class="template-description">${template.description}</p>
                <div class="template-tags">
                    ${template.tags.map((tag) => `<span class="template-tag">${tag}</span>`).join("")}
                </div>
            </div>
        </div>
    `,
    )
    .join("")

  updateLoadMoreButton()
}

function loadMoreTemplates() {
  displayedTemplates += 6
  renderTemplates()
}

function updateLoadMoreButton() {
  if (displayedTemplates >= filteredTemplates.length) {
    loadMoreBtn.style.display = "none"
  } else {
    loadMoreBtn.style.display = "inline-flex"
  }
}

function openTemplateModal(templateId) {
  const template = templates.find((t) => t.id === templateId)
  if (!template) return

  currentTemplateId = templateId
  addToRecentTemplates(template)

  document.getElementById("modalTitle").textContent = template.title
  document.getElementById("modalDescription").textContent = template.description
  document.getElementById("modalImage").src = template.image
  document.getElementById("modalImage").alt = template.title

  updateFavoritesButton(template)

  templateModal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function updateFavoritesButton(template) {
  const isFavorited = favoriteTemplates.some((fav) => fav.id === template.id)

  if (isFavorited) {
    heartIcon.className = "fas fa-heart"
    favoritesText.textContent = "Quitar de favoritos"
    favoritesBtn.classList.add("favorited")
  } else {
    heartIcon.className = "far fa-heart"
    favoritesText.textContent = "Guardar en favoritos"
    favoritesBtn.classList.remove("favorited")
  }
}

function toggleFavorite() {
  if (!currentTemplateId) return

  const template = templates.find((t) => t.id === currentTemplateId)
  if (!template) return

  const existingIndex = favoriteTemplates.findIndex((fav) => fav.id === template.id)

  if (existingIndex > -1) {
    // Remove from favorites
    favoriteTemplates.splice(existingIndex, 1)
  } else {
    // Add to favorites
    favoriteTemplates.push(template)
  }

  // Update button appearance
  updateFavoritesButton(template)

  // If currently viewing favorites, refresh the view
  if (currentCategory === "favorites") {
    showFavoriteTemplates()
  }
}

function addToRecentTemplates(template) {
  recentTemplates = recentTemplates.filter((t) => t.id !== template.id)
  recentTemplates.unshift(template)
  if (recentTemplates.length > 10) {
    recentTemplates = recentTemplates.slice(0, 10)
  }
}

function closeTemplateModal() {
  templateModal.classList.remove("active")
  document.body.style.overflow = "auto"
}

function smoothScrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

function showLoading() {
  templatesGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
            <div style="display: inline-block; width: 40px; height: 40px; border: 3px solid #e2e8f0; border-top: 3px solid #6366f1; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <p style="margin-top: 1rem; color: #64748b;">Cargando plantillas...</p>
        </div>
    `
}

const style = document.createElement("style")
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`
document.head.appendChild(style)
