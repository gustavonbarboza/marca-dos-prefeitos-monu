import { ReactNode } from 'react';


import HeaderSVG from '@/assets/images/img-header.svg';
import FooterSVG from '@/assets/images/img-footer.svg';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-black flex justify-center">

      <div className="w-full max-w-[500px] bg-white flex flex-col">

        <header>
          <HeaderSVG className="w-full h-auto"/>
        </header>
        
        <main className="flex-1">
          {children}
        </main>
        
        <footer className="flex justify-end">
          <FooterSVG className="h-auto max-w-[250px]"/>
        </footer>

      </div>
      
    </div>
  );
};

export default Layout;