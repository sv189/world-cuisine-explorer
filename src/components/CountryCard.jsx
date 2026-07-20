import { useNavigate } from 'react-router-dom';
import '../styles/CountryCard.css';

function CountryCard({ country }) {
  const navigate = useNavigate();

  function handleClick() {
    navigate(`/country/${country.names.common}`);
  }

  return (
    <div className="country-card" onClick={handleClick}>
      {country.flag.url_svg && (
        <img 
          src={country.flag.url_svg} 
          alt={country.flag.description || `Flag of ${country.names.common}`}
          className="country-flag" 
        />
      )}
      <div className="country-info">
        <h3>{country.names.common}</h3>
        <p>{country.region}</p>
      </div>
    </div>
  );
}

export default CountryCard;