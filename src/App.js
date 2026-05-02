import React, {useEffect, useState} from 'react'

const dishesApiUrl =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

export default function App() {
  const [data, setData] = useState(null)
  const [activeTab, setActiveTab] = useState(0)
  const [counts, setCounts] = useState({})

  useEffect(() => {
    async function loadData() {
      const response = await fetch(dishesApiUrl)
      const result = await response.json()
      setData(result[0])
    }

    loadData()
  }, [])

  if (!data) {
    return <p>Loading...</p>
  }

  const categories = data.table_menu_list
  const dishes = categories[activeTab].category_dishes
  const cartCount = Object.values(counts).reduce((a, b) => a + b, 0)

  const increment = id => {
    setCounts(prev => ({...prev, [id]: (prev[id] || 0) + 1}))
  }

  const decrement = id => {
    setCounts(prev => {
      const value = prev[id] || 0
      if (value === 0) return prev
      return {...prev, [id]: value - 1}
    })
  }

  return (
    <div>
      <header>
        <h1>{data.restaurant_name}</h1>
        <p>My Orders</p>
        <p>{cartCount}</p>
      </header>

      <div>
        {categories.map((item, index) => (
          <button
            key={item.menu_category_id}
            type='button'
            onClick={() => setActiveTab(index)}
          >
            {item.menu_category}
          </button>
        ))}
      </div>

      <ul>
        {dishes.map(eachDish => {
          const qty = counts[eachDish.dish_id] || 0
          const showControls = eachDish.dish_Availability
          return (
            <li key={eachDish.dish_id}>
              <h1>{eachDish.dish_name}</h1>
              <p>
                {eachDish.dish_currency} {eachDish.dish_price}
              </p>
              <p>{eachDish.dish_description}</p>
              <p>{eachDish.dish_calories} calories</p>
              <img src={eachDish.dish_image} alt={eachDish.dish_name} />

              {showControls && (
                <div>
                  <button
                    type='button'
                    onClick={() => decrement(eachDish.dish_id)}
                  >
                    -
                  </button>
                  <p>{qty}</p>
                  <button
                    type='button'
                    onClick={() => increment(eachDish.dish_id)}
                  >
                    +
                  </button>
                </div>
              )}

              {eachDish.addonCat && eachDish.addonCat.length > 0 ? (
                <p>Customizations available</p>
              ) : null}

              {!eachDish.dish_Availability ? <p>Not available</p> : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
