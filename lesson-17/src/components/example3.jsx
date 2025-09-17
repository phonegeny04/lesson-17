import { useState } from 'react';

function PreferenceForm() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [fruit, setFruit] = useState('apple');
  const handleCheckboxChange = (e) => {
    setIsSubscribed(e.target.checked);
  };
  const handleSelectChange = (e) => {
    setFruit(e.target.value);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Підписка:', isSubscribed, 'Фрукт:', fruit);
  };
  return (
    <div className="form-wrapper">
      <form onSubmit={handleSubmit}>
        <p>Приклад 3</p>
        <label>
          <input
            type="checkbox"
            checked={isSubscribed}
            onChange={handleCheckboxChange}
          />
          Підписатися на розсилку
        </label>
        <label>
          Улюблений фрукт:
          <select value={fruit} onChange={handleSelectChange}>
            <option value="apple">Яблуко</option>
            <option value="banana">Банан</option>
            <option value="orange">Апельсин</option>
          </select>
        </label>
        <button type="submit">Надіслати</button>
      </form>
    </div>
  );
}
export default PreferenceForm;