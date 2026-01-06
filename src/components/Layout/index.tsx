import { ReactNode } from 'react';


import HeaderSVG from '@/assets/images/img-header.svg';
import FooterSVG from '@/assets/images/img-footer.svg';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex justify-center min-h-screen">
      <div className="w-full max-w-[800px] flex flex-col min-h-screen">

        <HeaderSVG />
        
        <main className="flex-1 flex items-center justify-center text-center">
          {children}
        </main>
        
        <div className="flex justify-end mt-auto">
          <FooterSVG className="flex justify-end" />
        </div>

      </div>
    </div>
  );
};

export default Layout;