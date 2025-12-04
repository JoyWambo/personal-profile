// Import React and CSS
import React from "react";
import "./App.css";

// Import images for profiles
import ubba from "./assets/images/ubba2.jpg";
import dragon from "./assets/images/dragon.jpg";

// Class-based React component for displaying champion profiles
class App extends React.Component {
  // Constructor to initialize component state
  constructor(props) {
    super(props);
    // State contains profiles array and shows boolean
    this.state = {
      profiles: [
        {
          fullName: "Ubba Ragnarsson",
          bio: "A brave warrior from the North. Knows the value of honor and courage.",
          imgSrc: ubba, // ✅ imported image
          profession: "King in the North",
          timer: 0,
        },
        {
          fullName: "Mother of Dragon",
          bio: "Mother of Dragons, with a mission to free the oppressed.",
          imgSrc: dragon, // ✅ imported image
          profession: "Queen of Meereen",
          timer: 0,
        },
      ],
      shows: false,
    };
  }

  // Lifecycle method: Set up interval to increment timers when profiles are visible
  componentDidMount() {
    this.interval = setInterval(() => {
      if (this.state.shows) {
        this.setState((prevState) => ({
          profiles: prevState.profiles.map((p) => ({
            ...p,
            timer: p.timer + 1,
          })),
        }));
      }
    }, 1000);
  }

  // Lifecycle method: Clean up interval on component unmount
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Method to toggle profile visibility and reset timers
  toggleProfiles = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
      profiles: prevState.profiles.map((p) => ({ ...p, timer: 0 })),
    }));
  };

  // Render method to display the UI
  render() {
    // Destructure state for easier access
    const { profiles, shows } = this.state;

    return (
      <div className="app-container">
        <h1>Flame And Crown</h1>
        <button className="toggle-btn" onClick={this.toggleProfiles}>
          {shows ? "Hide Profiles" : "Show Profiles"}
        </button>

        {shows && (
          <div className="profile-grid">
            {profiles.map((person, index) => (
              <div key={index} className="profile-card">
                <h2>{person.fullName}</h2>
                <img src={person.imgSrc} alt={person.fullName} />
                <p>{person.bio}</p>
                <p>
                  <strong>Profession:</strong> {person.profession}
                </p>
                <p className="timer">
                  Visible for: {person.timer} second
                  {person.timer !== 1 ? "s" : ""}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
}

export default App;
