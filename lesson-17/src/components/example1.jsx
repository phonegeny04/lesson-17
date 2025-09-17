import { useState } from 'react';

function NameForm() {
  const [formData, setFormData] = useState({ name: '' });

  const handleChange = (event) => {
    setFormData({ name: event.target.value });
  };

  return (
    <div className="form-wrapper">
      <form>
        <p>Приклад 1</p>
        <label>
          Ім'я:
          <input type="text" value={formData.name} onChange={handleChange} />
        </label>
        <p>Ви ввели: {formData.name}</p>
      </form>
    </div>
  );
}
export default NameForm;
