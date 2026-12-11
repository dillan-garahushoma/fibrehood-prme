import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TAGLINE = "Potential Lives Everywhere";
const title = (page) => `${page} | ${TAGLINE} | Fibrehood`;

const TITLES = {
  "/": title("Home"),
  "/coverage": title("Coverage"),
  "/plans": title("Service Plans"),
  "/signup": title("Sign Up"),
  "/about": title("About"),
  "/partners": title("Partner With Us"),
  "/contact": title("Contact"),
  "/faq": title("Support"),
  "/privacy": title("Privacy Policy"),
  "/terms": title("Terms & Conditions"),
  "/login": title("Client Portal"),
  "/register": title("Register"),
  "/forgot-password": title("Forgot Password"),
  "/reset-password": title("Reset Password"),
  "/plans-preview": title("Plans Preview"),
  "/how-it-works-mockup": title("How It Works Preview"),
};

export function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] || title("Fibrehood");
  }, [pathname]);

  return null;
}

export default RouteMeta;
