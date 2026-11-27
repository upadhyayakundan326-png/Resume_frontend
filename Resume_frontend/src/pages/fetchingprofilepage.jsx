
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./fetch.css";

const API = import.meta.env.VITE_API_URL;

function Fetching() {
  const navigate = useNavigate();

  useEffect(() => {
    const fetchprofile = async () => {
      try {
        const response = await fetch(
          `${API}/api/getprofile/profile`,
          {
            method: "GET",
            credentials: "include"
          }
        );

        const data = await response.json();

        console.log("Profile status:", response.status);
        console.log("Profile response:", data);

        if (!response.ok) {
          console.log("Profile authentication failed:", data);
          navigate("/login", { replace: true });
          return;
        }

        navigate("/analyse", { replace: true });

      } catch (error) {
        console.error("Profile fetch error:", error);
        navigate("/login", { replace: true });
      }
    };

    fetchprofile();
  }, [navigate]);

  return (
    <div className="fetching">
      <h1>Fetching your profile...</h1>
      <p>Please wait while we load your account.</p>
    </div>
  );
}

export default Fetching;
