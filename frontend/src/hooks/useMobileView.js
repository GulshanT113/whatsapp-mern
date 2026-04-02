import { useEffect, useState } from "react";

export default function useMobileView() {
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobileView(window.innerWidth < 768);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return isMobileView;
}
