import { ReactNode } from 'react';

import HeaderSVG from '@/assets/images/img-header.svg';
import FooterSVG from '@/assets/images/img-footer.svg';

interface LayoutProps {
  children: ReactNode;
  floatingButton?: ReactNode;
}

const Layout = ({ children, floatingButton }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-black flex justify-center">

      <div className="w-full max-w-[500px] bg-white flex flex-col relative">

        <header>
          <HeaderSVG className="w-full h-auto"/>
        </header>
        
        <main className="flex-1 px-8">
          {children}
        </main>
        
        {floatingButton && (
          <div className="absolute bottom-0 right-0 z-50">
            {floatingButton}
          </div>
        )}
        
        <footer className="flex justify-end relative z-30">
          <FooterSVG className="h-auto max-w-[250px]"/>
        </footer>

      </div>

    </div>
  );
};

export default Layout;