import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <h1 style={styles.logo}>🍔 Food Delivery</h1>
        <div style={styles.navRight}>
          <span style={styles.userName}>Welcome, {user?.name}!</span>
          <button onClick={handleLogout} style={styles.logoutButton}>
            Logout
          </button>
        </div>
      </nav>
      
      <div style={styles.content}>
        <h2 style={styles.welcomeTitle}>Welcome to Food Delivery!</h2>
        <p style={styles.description}>
          You are successfully logged in. This is your dashboard.
        </p>
        
        <div style={styles.infoCard}>
          <h3 style={styles.infoTitle}>User Information</h3>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div>

        <div style={styles.foodGrid}>
          <div style={styles.foodCard}>
            <div style={styles.foodIcon}>🍕</div>
            <h3>Pizza</h3>
            <p>Delicious Italian pizza</p>
          </div>
          <div style={styles.foodCard}>
            <div style={styles.foodIcon}>🍔</div>
            <h3>Burgers</h3>
            <p>Juicy and tasty burgers</p>
          </div>
          <div style={styles.foodCard}>
            <div style={styles.foodIcon}>🍜</div>
            <h3>Noodles</h3>
            <p>Hot and spicy noodles</p>
          </div>
          <div style={styles.foodCard}>
            <div style={styles.foodIcon}>🍰</div>
            <h3>Desserts</h3>
            <p>Sweet treats for you</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
  },
  navbar: {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '20px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
  logo: {
    margin: 0,
    fontSize: '24px',
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  userName: {
    fontSize: '16px',
  },
  logoutButton: {
    padding: '8px 20px',
    backgroundColor: 'white',
    color: '#4CAF50',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
  },
  content: {
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '0 20px',
  },
  welcomeTitle: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '10px',
  },
  description: {
    textAlign: 'center',
    color: '#666',
    marginBottom: '40px',
    fontSize: '18px',
  },
  infoCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '40px',
  },
  infoTitle: {
    marginTop: 0,
    color: '#333',
    marginBottom: '15px',
  },
  foodGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  },
  foodCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center',
    transition: 'transform 0.3s',
    cursor: 'pointer',
  },
  foodIcon: {
    fontSize: '48px',
    marginBottom: '15px',
  },
};

export default Home;

