import { useMemo } from 'react'
import type { Recipe } from './types'

type Props = {
  recipes: Recipe[]
  loading: boolean
  loadError: string
  onReload: () => void
}

// Category-based selection; never infer a drink from its name or ingredients.
function isCocktail(recipe: Recipe) {
  const category = (recipe.category ?? '').trim().toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/\s+/g, ' ')
  return /^(?:(?:алкогольные|безалкогольные|классические|авторские|фирменные|сезонные|горячие|холодные) )?коктейли(?:$|\s*[-–—:(])/.test(category)
}

export function CocktailCards({ recipes, loading, loadError, onReload }: Props) {
  const cocktails = useMemo(() => recipes.filter(isCocktail), [recipes])
  return <div className="cocktails-page">
    <div className="cocktails-heading">
      <h1>Коктейли</h1>
      {!loading && !loadError && <span>{cocktails.length}</span>}
    </div>
    {loading ? <div className="empty-state" role="status">Загружаем коктейли…</div>
      : loadError ? <div className="empty-state" role="status">
        <b>Не удалось загрузить коктейли</b>
        <button className="subtle-btn" onClick={onReload}>Повторить загрузку</button>
      </div>
      : !cocktails.length ? <div className="empty-state" role="status">
        <b>Коктейли не найдены</b>
        <span>Добавьте техкарту в категорию «Коктейли».</span>
      </div>
      : <>
        <div className="cocktail-deck" tabIndex={0} role="region" aria-label="Карточки коктейлей">
          {cocktails.map((recipe, index) => <article className="cocktail-card" key={recipe.id} aria-labelledby={'cocktail-' + recipe.id}>
            <div className="cocktail-card-header">
              <span className="eyebrow">КОКТЕЙЛЬ</span>
              <span className="cocktail-count">{index + 1} / {cocktails.length}</span>
            </div>
            <h2 id={'cocktail-' + recipe.id}>{recipe.name}</h2>
            <h3>Ингредиенты</h3>
            {(recipe.ingredients ?? []).length ? <div className="ingredient-list cocktail-ingredients">
              {(recipe.ingredients ?? []).map((ingredient, i) => <div key={i}>
                <span>{ingredient.name}</span>
                <b>{[ingredient.amount, ingredient.unit].filter(value => value !== undefined && value !== null && value !== '').join(' ') || '—'}</b>
              </div>)}
            </div> : <p className="cocktail-method">Состав не указан.</p>}
            <h3>Метод приготовления</h3>
            <p className="cocktail-method">{recipe.preparation?.trim() || 'Способ приготовления не указан.'}</p>
            <div className="cocktail-card-footer" aria-hidden="true">{index + 1 < cocktails.length ? '↓  Следующий коктейль' : 'Последняя карточка'}</div>
          </article>)}
        </div>
        {cocktails.length > 1 && <div className="cocktail-hint">Листайте вверх и вниз</div>}
      </>}
  </div>
}
