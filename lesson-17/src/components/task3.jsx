import { useState } from 'react';

function OrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    foodType: 'pizza',
    delivery: false,
    sauce: 'tomato',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Дані замовлення:', formData);
  };

  return (
    <div className="form-wrapper">
    <form onSubmit={handleSubmit}>
      <h2>Завдання 3</h2>
      <label>
        Ім'я:
        <input type="text" name="name" value={formData.name} onChange={handleChange} />
      </label>
      <label>
        Тип їжі:
        <select name="foodType" value={formData.foodType} onChange={handleChange}>
          <option value="pizza">Піца</option>
          <option value="sushi">Суші</option>
          <option value="burger">Бургер</option>
        </select>
      </label>
      <label>
        <input type="checkbox" name="delivery" checked={formData.delivery} onChange={handleChange} />
        Доставка
      </label>

      {formData.foodType === 'pizza' && (
        <label>
          Соус:
          <select name="sauce" value={formData.sauce} onChange={handleChange}>
            <option value="tomato">Томатний</option>
            <option value="garlic">Часниковий</option>
          </select>
        </label>
      )}

      <button type="submit">Надіслати</button>
    </form>
    </div>
  );
}

export default OrderForm;