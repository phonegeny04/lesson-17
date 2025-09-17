import { useState } from 'react';

function LoginForm() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Дані форми:', formData);
  };
  return (
    <div className="form-wrapper">
      <form onSubmit={handleSubmit}>
        <p>Приклад 2</p>
        <label>
          Email:
          <input type="email" name="email" 
          value={formData.email} 
          onChange={handleChange} />
        </label>
        <label>
          Пароль:
          <input type="password" name="password"
           value={formData.password} 
           onChange={handleChange} />
        </label>
        <button type="submit">Надіслати</button>
      </form>
    </div>
  );
}
export default LoginForm;