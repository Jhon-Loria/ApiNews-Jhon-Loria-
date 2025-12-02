import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NewsService } from '../../services/news.service';
import { CategoryService } from '../../core/services/category.service';
import { StateService } from '../../core/services/state.service';
import { News } from '../../interfaces/news.interface';
import { Category } from '../../core/models/category.model';
import { State } from '../../core/models/state.model';

@Component({
  standalone: true,
  selector: 'app-news-list',
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="app-container">
        <!-- Encabezado -->
        <section class="section-header">
          <div class="header-accent"></div>
          <h1 class="header-title">Noticias</h1>
          <p class="header-subtitle">Últimas publicaciones</p>
        </section>

        <!-- Filtros -->
        <section class="filters-section" *ngIf="categories.length > 0 || states.length > 0">
          <div class="filter-group">
            <label for="category-filter" class="filter-label">Categoría</label>
            <select 
              id="category-filter" 
              (change)="onCategoryChange($event)" 
              class="filter-input"
            >
              <option value="">Todas</option>
              <option *ngFor="let cat of categories" [value]="cat.id">{{ cat.nombre }}</option>
            </select>
          </div>
          <div class="filter-group">
            <label for="state-filter" class="filter-label">Estado</label>
            <select 
              id="state-filter" 
              (change)="onStateChange($event)" 
              class="filter-input"
            >
              <option value="">Todos</option>
              <option *ngFor="let state of states" [value]="state.id">{{ state.nombre }}</option>
            </select>
          </div>
        </section>

        <!-- Contenido -->
        <section class="news-section">
          <div *ngIf="loading" class="loading-state">
            <div class="loader">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p class="loading-text">Cargando noticias...</p>
          </div>

          <div *ngIf="error && !loading" class="alert error">
            <span class="alert-icon">!</span>
            <div class="alert-message">
              <strong>Error al cargar noticias</strong>
              <p *ngIf="errorMessage" class="error-detail">{{ errorMessage }}</p>
            </div>
          </div>

          <div *ngIf="news.length === 0 && !loading && !error" class="empty-state">
            <svg class="empty-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <p class="empty-text">Sin resultados</p>
          </div>

          <section class="news-grid" *ngIf="news.length > 0 && !loading">
            <article 
              *ngFor="let item of news; let i = index" 
              class="news-card"
              [style.--index]="i"
            >
              <div class="news-card-image-wrapper">
                <img 
                  *ngIf="item.imagen" 
                  [src]="item.imagen" 
                  [alt]="item.titulo"
                  class="news-card-image"
                  loading="lazy"
                />
                <div *ngIf="!item.imagen" class="news-card-placeholder">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <line x1="7" y1="8" x2="17" y2="8"/>
                    <line x1="7" y1="12" x2="17" y2="12"/>
                    <line x1="7" y1="16" x2="13" y2="16"/>
                  </svg>
                </div>
              </div>
              <div class="news-card-content">
                <div class="news-card-header">
                  <span class="news-card-category" *ngIf="getCategoryName(item.categoria_id)">
                    {{ getCategoryName(item.categoria_id) }}
                  </span>
                  <span class="news-card-date">{{ item.fecha_publicacion | date: 'dd/MM' }}</span>
                </div>
                <h3 class="news-card-title">{{ item.titulo }}</h3>
                <p class="news-card-description">{{ item.descripcion }}</p>
                <div class="news-card-footer">
                  <span class="news-card-state" *ngIf="getStateName(item.estado_id)">
                    {{ getStateName(item.estado_id) }}
                  </span>
                  <button class="btn small primary" [routerLink]="['/news', item.id]">
                    Leer más →
                  </button>
                </div>
              </div>
            </article>
          </section>
        </section>
      </div>
    </div>
  `,
  styles: [
    `
      .page-container {
        min-height: calc(100vh - 80px);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        background-attachment: fixed;
        padding: var(--spacing-xl) 0;
        position: relative;
      }

      .page-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: 
          radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.3) 0%, transparent 50%);
        pointer-events: none;
      }

      .app-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 var(--spacing-lg);
        position: relative;
        z-index: 1;
      }

      /* SECCIÓN DE ENCABEZADO */
      .section-header {
        text-align: center;
        margin-bottom: var(--spacing-3xl);
        animation: slideInUp var(--transition-base);
        position: relative;
      }

      .header-accent {
        width: 60px;
        height: 4px;
        background: linear-gradient(90deg, #ffd700, #ffed4e);
        margin: 0 auto var(--spacing-md);
        border-radius: 2px;
        box-shadow: 0 2px 8px rgba(255, 215, 0, 0.4);
      }

      .header-title {
        font-size: clamp(2rem, 6vw, 3.5rem);
        font-weight: 800;
        background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin: 0 0 var(--spacing-sm) 0;
        letter-spacing: -0.03em;
        text-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      }

      .header-subtitle {
        font-size: 1.2rem;
        color: rgba(255, 255, 255, 0.9);
        margin: 0;
        font-weight: 400;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
      }

      /* SECCIÓN DE FILTROS */
      .filters-section {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: var(--spacing-lg);
        margin-bottom: var(--spacing-2xl);
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        padding: var(--spacing-xl);
        border-radius: 20px;
        border: 1px solid rgba(255, 255, 255, 0.3);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        animation: slideInUp var(--transition-base);
      }

      @media (prefers-color-scheme: dark) {
        .filters-section {
          background: rgba(30, 30, 30, 0.95);
          border-color: rgba(255, 255, 255, 0.1);
        }
      }

      .filter-group {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-sm);
      }

      .filter-label {
        font-weight: 600;
        font-size: 0.95rem;
        color: #2c3e50;
        letter-spacing: 0.3px;
      }

      @media (prefers-color-scheme: dark) {
        .filter-label {
          color: #ecf0f1;
        }
      }

      .filter-input {
        padding: 0.875rem 1.25rem;
        border: 2px solid #e0e0e0;
        border-radius: 12px;
        background: #ffffff;
        color: #1a1a1a;
        font-size: 1rem;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 500;
        font-family: inherit;
        height: auto;
        min-height: 48px;
        line-height: 1.5;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      }

      @media (prefers-color-scheme: dark) {
        .filter-input {
          background: #2c2c2c;
          border-color: #404040;
          color: #ffffff;
        }
      }

      .filter-input:hover {
        border-color: #667eea;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.25);
        transform: translateY(-2px);
      }

      .filter-input:focus {
        outline: none;
        border-color: #667eea;
        background: white;
        box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15);
      }

      @media (prefers-color-scheme: dark) {
        .filter-input:focus {
          background: #2c2c2c;
        }
      }

      .filter-input option {
        background: #ecf0f1;
        color: #1a1a1a;
        padding: 0.5rem;
      }

      .filter-input option[value=""] {
        color: #1a1a1a;
        font-weight: 600;
      }

      /* ESTADOS DE CARGA */
      .loading-state {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--spacing-lg);
        padding: var(--spacing-3xl) var(--spacing-lg);
        text-align: center;
      }

      .loader {
        display: flex;
        gap: var(--spacing-sm);
        align-items: center;
        justify-content: center;
      }

      .loader span {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--color-accent-primary);
        animation: softPulse var(--transition-base);
      }

      .loader span:nth-child(2) {
        animation-delay: 100ms;
      }

      .loader span:nth-child(3) {
        animation-delay: 200ms;
      }

      .loading-text {
        color: var(--color-text-secondary);
        font-size: 1rem;
        margin: 0;
      }

      .empty-state {
        text-align: center;
        padding: var(--spacing-3xl) var(--spacing-lg);
        color: var(--color-text-secondary);
      }

      .empty-icon {
        font-size: 4rem;
        display: inline-block;
        margin-bottom: var(--spacing-md);
        opacity: 0.5;
      }

      .empty-text {
        font-size: 1.1rem;
        margin: 0;
      }

      /* ALERTAS DE ERROR */
      .alert {
        display: flex;
        align-items: flex-start;
        gap: var(--spacing-md);
        padding: var(--spacing-lg);
        border-radius: var(--border-radius-lg);
        margin: var(--spacing-xl) 0;
        animation: slideInUp var(--transition-base);
      }

      .alert.error {
        background: #fff3cd;
        border: 1px solid #ffc107;
        color: #856404;
      }

      @media (prefers-color-scheme: dark) {
        .alert.error {
          background: rgba(255, 193, 7, 0.1);
          border-color: #ffc107;
          color: #ffc107;
        }
      }

      .alert-icon {
        font-size: 1.5rem;
        font-weight: 700;
        flex-shrink: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: currentColor;
        color: white;
        font-size: 0.875rem;
      }

      .alert.error .alert-icon {
        background: #ffc107;
        color: #856404;
      }

      @media (prefers-color-scheme: dark) {
        .alert.error .alert-icon {
          background: #ffc107;
          color: #1a1a1a;
        }
      }

      .alert-message {
        flex: 1;
      }

      .alert-message strong {
        display: block;
        margin-bottom: var(--spacing-xs);
        font-size: 1rem;
      }

      .error-detail {
        margin: var(--spacing-xs) 0 0 0;
        font-size: 0.875rem;
        opacity: 0.9;
        line-height: 1.5;
      }

      /* GRID DE NOTICIAS */
      .news-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: var(--spacing-xl);
        margin-top: var(--spacing-lg);
      }

      .news-card {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.3);
        border-radius: 24px;
        overflow: hidden;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        display: flex;
        flex-direction: column;
        cursor: pointer;
        animation: slideInUp var(--transition-base);
        animation-delay: calc(var(--index) * 50ms);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      }

      @media (prefers-color-scheme: dark) {
        .news-card {
          background: rgba(30, 30, 30, 0.95);
          border-color: rgba(255, 255, 255, 0.1);
        }
      }

      .news-card:hover {
        box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
        border-color: rgba(102, 126, 234, 0.5);
        transform: translateY(-12px) scale(1.02);
      }

      /* IMAGEN DE LA NOTICIA */
      .news-card-image-wrapper {
        width: 100%;
        height: 220px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        overflow: hidden;
        position: relative;
      }

      .news-card-image-wrapper::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.1) 100%);
        pointer-events: none;
      }

      .news-card-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }

      .news-card:hover .news-card-image {
        transform: scale(1.15);
        filter: brightness(1.1) saturate(1.1);
      }

      .news-card-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3rem;
        color: var(--color-text-tertiary);
        opacity: 0.3;
      }

      /* CONTENIDO DE LA NOTICIA */
      .news-card-content {
        padding: var(--spacing-lg);
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .news-card-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-md);
      }

      .news-card-category {
        display: inline-block;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #ffffff;
        padding: 0.4rem 1rem;
        border-radius: 20px;
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        transition: all 0.3s ease;
        box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
      }

      .news-card:hover .news-card-category {
        background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
        transform: scale(1.08);
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
      }

      .news-card-date {
        font-size: 0.8rem;
        color: var(--color-text-tertiary);
        font-weight: 500;
      }

      .news-card-title {
        font-size: 1.35rem;
        font-weight: 700;
        margin: 0 0 var(--spacing-md) 0;
        color: #2c3e50;
        line-height: 1.4;
        transition: all 0.3s ease;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      @media (prefers-color-scheme: dark) {
        .news-card-title {
          color: #ecf0f1;
        }
      }

      .news-card:hover .news-card-title {
        color: #667eea;
      }

      .news-card-description {
        font-size: 0.95rem;
        color: var(--color-text-secondary);
        line-height: 1.6;
        margin: 0 0 var(--spacing-lg) 0;
        flex: 1;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .news-card-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: var(--spacing-md);
        padding-top: var(--spacing-lg);
        border-top: 1px solid var(--color-border-light);
      }

      .news-card-state {
        display: inline-flex;
        align-items: center;
        font-size: 0.8rem;
        padding: 0.4rem 1rem;
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        border-radius: 20px;
        color: #2c3e50;
        font-weight: 600;
        transition: all 0.3s ease;
      }

      @media (prefers-color-scheme: dark) {
        .news-card-state {
          background: rgba(255, 255, 255, 0.1);
          color: #ecf0f1;
        }
      }

      .news-card:hover .news-card-state {
        transform: scale(1.05);
      }

      .news-card-footer .btn {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #ffffff;
        border: none;
        padding: 0.6rem 1.5rem;
        border-radius: 25px;
        font-weight: 600;
        font-size: 0.875rem;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }

      .news-card-footer .btn:hover {
        background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
        transform: translateX(4px);
        box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
      }

      .news-card-footer .btn:active {
        transform: translateX(2px) scale(0.98);
      }

      /* RESPONSIVE */
      @media (max-width: 768px) {
        .header-title {
          font-size: 1.75rem;
        }

        .filters-section {
          grid-template-columns: 1fr;
          gap: var(--spacing-md);
        }

        .news-grid {
          grid-template-columns: 1fr;
          gap: var(--spacing-lg);
        }
      }

      @media (max-width: 480px) {
        .page-container {
          padding: var(--spacing-lg) 0;
        }

        .section-header {
          margin-bottom: var(--spacing-2xl);
        }

        .header-icon {
          font-size: 2.5rem;
        }

        .header-title {
          font-size: 1.5rem;
        }

        .news-card-content {
          padding: var(--spacing-md);
        }

        .news-card-title {
          font-size: 1.1rem;
        }
      }
    `,
  ],
})
export class NewsListComponent implements OnInit {
  news: News[] = [];
  categories: Category[] = [];
  states: State[] = [];
  loading = false;
  error = false;
  errorMessage = '';

  private selectedCategoryId: number | null = null;
  private selectedStateId: number | null = null;

  constructor(
    private newsService: NewsService,
    private categoryService: CategoryService,
    private stateService: StateService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadStates();
    this.fetch();
  }

  fetch() {
    this.loading = true;
    this.error = false;
    this.errorMessage = '';

    if (this.selectedCategoryId !== null && !isNaN(this.selectedCategoryId)) {
      this.newsService.getByCategory(this.selectedCategoryId).subscribe({
        next: (data) => {
          this.news = data || [];
          this.loading = false;
          this.error = false;
        },
        error: (err) => {
          console.error('Error al cargar noticias por categoría:', err);
          this.error = true;
          this.errorMessage = this.getErrorMessage(err);
          this.loading = false;
        },
      });
    } else if (this.selectedStateId !== null && !isNaN(this.selectedStateId)) {
      this.newsService.getByState(this.selectedStateId).subscribe({
        next: (data) => {
          this.news = data || [];
          this.loading = false;
          this.error = false;
        },
        error: (err) => {
          console.error('Error al cargar noticias por estado:', err);
          this.error = true;
          this.errorMessage = this.getErrorMessage(err);
          this.loading = false;
        },
      });
    } else {
      this.newsService.getAll().subscribe({
        next: (data) => {
          this.news = data || [];
          this.loading = false;
          this.error = false;
        },
        error: (err) => {
          console.error('Error al cargar noticias:', err);
          this.error = true;
          this.errorMessage = this.getErrorMessage(err);
          this.loading = false;
        },
      });
    }
  }

  private getErrorMessage(err: any): string {
    if (err?.status === 0 || err?.message?.includes('Failed to fetch') || err?.message?.includes('NetworkError')) {
      return 'No se pudo conectar con el servidor. Verifica que el backend esté corriendo en http://localhost:3000';
    }
    if (err?.error?.message) {
      return err.error.message;
    }
    if (err?.message) {
      return err.message;
    }
    return 'Error al cargar noticias. Por favor, intenta de nuevo más tarde.';
  }

  loadCategories() {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data || [];
      },
      error: () => {
        console.error('Error cargando categorías');
      },
    });
  }

  loadStates() {
    this.stateService.getAll().subscribe({
      next: (data) => {
        this.states = data || [];
      },
      error: () => {
        console.error('Error cargando estados');
      },
    });
  }

  onCategoryChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    const parsed = value ? parseInt(value, 10) : null;
    this.selectedCategoryId = (parsed && !isNaN(parsed)) ? parsed : null;
    this.selectedStateId = null;
    console.log('Category changed to:', this.selectedCategoryId, 'Type:', typeof this.selectedCategoryId);
    this.fetch();
  }

  onStateChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    const parsed = value ? parseInt(value, 10) : null;
    this.selectedStateId = (parsed && !isNaN(parsed)) ? parsed : null;
    this.selectedCategoryId = null;
    console.log('State changed to:', this.selectedStateId, 'Type:', typeof this.selectedStateId);
    this.fetch();
  }

  getCategoryName(categoryId: number): string {
    const category = this.categories.find((c) => c.id === categoryId);
    return category ? category.nombre : '';
  }

  getStateName(stateId: number): string {
    const state = this.states.find((s) => s.id === stateId);
    return state ? state.nombre : '';
  }
}
