import { useState } from 'react';

function ValidationForm() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = { email: '', password: '' };

    if (!formData.email.includes('@')) {
      newErrors.email = 'Email має містити @';
    }
    if (formData.password.length < 6) {
      newErrors.password = 'Пароль має бути ≥ 6 символів';
    }

    setErrors(newErrors);

    if (!newErrors.email && !newErrors.password) {
      console.log('Дані форми:', formData);
    }
  };

  return (
    <div className="form-wrapper">
    <form onSubmit={handleSubmit}>
      <h2>Завдання 2</h2>
      <label>
        Email:
        <input type="email" name="email" value={formData.email} onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}
      </label>
      <label>
        Пароль:
        <input type="password" name="password" value={formData.password} onChange={handleChange} />
        {errors.password && <p className="error">{errors.password}</p>}
      </label>
      <button type="submit">Надіслати</button>
    </form>
    </div>
  );
}

export default ValidationForm;