import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  // Extraemos la ruta actual (pathname)
  const { pathname } = useLocation();

  useEffect(() => {
    // Cuando la ruta cambie, forzamos al navegador a ir arriba (0,0)
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
//IMPORTANTE, hace que al cambiar de página, el scroll se ponga arriba automáticamente