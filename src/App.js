import { useState } from 'react';
import { Star, Play, Shield, Zap, Eye, Flame, Search, X } from 'lucide-react';
import './App.css';

function App() {
  const [selectedHero, setSelectedHero] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const heroes = [
    {
      id: 1,
      name: "Iron Man",
      realName: "Tony Stark",
      powers: ["Genius intellect", "Powered armor suit", "Flight", "Repulsors"],
      description: "Billionaire genius inventor who built a powered suit of armor to save his life and protect the world. Tony Stark is a technological mastermind.",
      image: "#",
      movies: ["Iron Man (2008)", "Iron Man 2 (2010)", "Avengers (2012)", "Iron Man 3 (2013)"],
      rating: 4.8,
      color: "#FFD700"
    },
    {
      id: 2,
      name: "Captain America",
      realName: "Steve Rogers",
      powers: ["Super strength", "Enhanced agility", "Vibranium shield", "Leadership"],
      description: "Super-soldier from WWII who was frozen in ice and awakened in the modern era to lead the Avengers team.",
      image: "#",
      movies: ["Captain America (2011)", "Avengers (2012)", "Winter Soldier (2014)", "Civil War (2016)"],
      rating: 4.7,
      color: "#4169E1"
    },
    {
      id: 3,
      name: "Thor",
      realName: "Thor Odinson",
      powers: ["God of Thunder", "Mjolnir", "Super strength", "Weather control"],
      description: "Asgardian God of Thunder and prince of Asgard, wielder of the enchanted hammer Mjolnir.",
      image: "#",
      movies: ["Thor (2011)", "Avengers (2012)", "Thor: Dark World (2013)", "Thor: Ragnarok (2017)"],
      rating: 4.6,
      color: "#FF6347"
    },
    {
      id: 4,
      name: "Black Widow",
      realName: "Natasha Romanoff",
      powers: ["Master spy", "Martial arts expert", "Weapons training", "Acrobatics"],
      description: "Former Russian spy turned S.H.I.E.L.D. agent and core member of the Avengers team.",
      image: "#",
      movies: ["Iron Man 2 (2010)", "Avengers (2012)", "Winter Soldier (2014)", "Black Widow (2021)"],
      rating: 4.5,
      color: "#8B0000"
    },
    {
      id: 5,
      name: "Hulk",
      realName: "Bruce Banner",
      powers: ["Unlimited strength", "Invulnerability", "Regeneration", "Transformation"],
      description: "Scientist who transforms into an incredibly powerful green monster when angry.",
      image: "#",
      movies: ["Incredible Hulk (2008)", "Avengers (2012)", "Thor: Ragnarok (2017)", "Endgame (2019)"],
      rating: 4.4,
      color: "#228B22"
    },
    {
      id: 6,
      name: "Spider-Man",
      realName: "Peter Parker",
      powers: ["Wall crawling", "Spider sense", "Super strength", "Web shooting"],
      description: "Teenager bitten by radioactive spider who uses his powers to protect New York City.",
      image: "#",
      movies: ["Homecoming (2017)", "Far From Home (2019)", "No Way Home (2021)", "Civil War (2016)"],
      rating: 4.9,
      color: "#DC143C"
    }
  ];

  const filteredHeroes = heroes.filter(hero =>
    hero.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hero.realName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getHeroIcon = (heroName) => {
    switch(heroName) {
      case "Iron Man": return <Zap size={24} color="#FFD700" />;
      case "Captain America": return <Shield size={24} color="#4169E1" />;
      case "Thor": return <Zap size={24} color="#FF6347" />;
      case "Black Widow": return <Eye size={24} color="#8B0000" />;
      case "Hulk": return <Flame size={24} color="#228B22" />;
      case "Spider-Man": return <Eye size={24} color="#DC143C" />;
      default: return <Star size={24} />;
    }
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="nav">
            <div className="logo">
              <Shield size={32} color="#DC2626" />
              <h1>MARVEL</h1>
            </div>
            <nav className="nav-menu">
              <a href="#heroes">Héros</a>
              <a href="#movies">Films</a>
              <a href="#about">À propos</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-title">
            MARVEL
            <span className="hero-subtitle">UNIVERSE</span>
          </h1>
          <p className="hero-description">
            Découvrez les super-héros les plus emblématiques de l'univers Marvel. 
            Explorez leurs pouvoirs, leurs histoires et leurs aventures épiques.
          </p>
          <button className="hero-button">
            <Play size={20} />
            Découvrir les Héros
          </button>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="container">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Rechercher un héros (ex: Iron Man, Spider-Man)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </section>

      {/* Heroes Section */}
      <section id="heroes" className="heroes-section">
        <div className="container">
          <h2 className="section-title">Nos Super-Héros</h2>
          <div className="heroes-grid">
            {filteredHeroes.map((hero) => (
              <div 
                key={hero.id}
                className="hero-card"
                onClick={() => setSelectedHero(hero)}
              >
                <div className="hero-card-image">
                  <img src={hero.image} alt={hero.name} />
                  <div className="hero-card-icon">
                    {getHeroIcon(hero.name)}
                  </div>
                  <div className="hero-card-rating">
                    <Star size={16} fill="#FFD700" color="#FFD700" />
                    <span>{hero.rating}</span>
                  </div>
                </div>
                <div className="hero-card-content">
                  <h3 className="hero-card-name">{hero.name}</h3>
                  <p className="hero-card-real-name">{hero.realName}</p>
                  <p className="hero-card-description">{hero.description}</p>
                  <div className="hero-card-powers">
                    {hero.powers.slice(0, 2).map((power, index) => (
                      <span 
                        key={index} 
                        className="power-badge"
                        style={{borderColor: hero.color}}
                      >
                        {power}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredHeroes.length === 0 && (
            <div className="no-results">
              <Search size={48} color="#666" />
              <p>Aucun héros trouvé pour "{searchTerm}"</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedHero && (
        <div className="modal-overlay" onClick={() => setSelectedHero(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <img src={selectedHero.image} alt={selectedHero.name} />
              <button 
                className="modal-close"
                onClick={() => setSelectedHero(null)}
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="modal-content">
              <div className="modal-hero-info">
                <div className="modal-hero-icon" style={{backgroundColor: selectedHero.color + '20'}}>
                  {getHeroIcon(selectedHero.name)}
                </div>
                <div className="modal-hero-details">
                  <h2>{selectedHero.name}</h2>
                  <p className="modal-real-name">{selectedHero.realName}</p>
                </div>
                <div className="modal-rating">
                  <Star size={24} fill="#FFD700" color="#FFD700" />
                  <span>{selectedHero.rating}</span>
                </div>
              </div>
              
              <p className="modal-description">{selectedHero.description}</p>
              
              <div className="modal-details">
                <div className="modal-section">
                  <h3><Zap size={20} /> Pouvoirs</h3>
                  <div className="powers-list">
                    {selectedHero.powers.map((power, index) => (
                      <div key={index} className="power-item">
                        <span className="power-bullet" style={{backgroundColor: selectedHero.color}}></span>
                        {power}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="modal-section">
                  <h3><Play size={20} /> Films</h3>
                  <div className="movies-list">
                    {selectedHero.movies.map((movie, index) => (
                      <div key={index} className="movie-item">
                        <span className="movie-bullet" style={{backgroundColor: selectedHero.color}}></span>
                        {movie}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <Shield size={28} color="#DC2626" />
              <span>MARVEL UNIVERSE</span>
            </div>
            <p>© 2024 Marvel Universe. Explorez le monde des super-héros.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;