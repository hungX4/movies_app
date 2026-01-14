import { useEffect, useState } from "react";
import HeroSection from "./components/Hero";
import MovieList from "./pages/movieList";
import { account } from "./config/appwrite";
import Auth from "./components/Auth";

function App() {

  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkSection = async () => {
      try {
        const userData = await account.get();
        setUser(userData);
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }
    checkSection();
  }, []);

  const handleLogin = (userData: any) => {
    setUser(userData);
  }

  const handleLogout = async () => {
    await account.deleteSession('current');
    setUser(null);
  }

  return (
    <>
      <nav>
        {user && (
          <button className="text-red-500 border-2" onClick={handleLogout}>Log Out</button>
        )}
      </nav>

      {user ? (
        <div>
          <HeroSection />
          <MovieList />
        </div>

      ) : (
        <Auth onLoginSuccess={handleLogin} />
      )}


    </>
  )
}

export default App;