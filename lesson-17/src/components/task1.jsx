import { useState } from 'react';

function SimpleForm() {
  const [formData, setFormData] = useState({ name: '', age: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Дані форми:', formData);
  };

  return (
    <div className="form-wrapper">
    <form onSubmit={handleSubmit}>
      <h2>Завдання 1</h2>
      <label>
        Ім'я:
        <input type="text" name="name" value={formData.name} onChange={handleChange} />
      </label>
      <label>
        Вік:
        <input type="number" name="age" value={formData.age} onChange={handleChange} />
      </label>
      <button type="submit">Надіслати</button>
    </form>
    </div>
  );
}

export default SimpleForm;