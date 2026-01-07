import Layout from '@/components/Layout';

import ImgEnd from '@/assets/images/img-end.svg';

import ImgFacebook from '@/assets/images/img-qrcode-facebook.svg';
import ImgInstagram from '@/assets/images/img-qrcode-instagram.svg';
import ImgLinkedin from '@/assets/images/img-qrcode-linkedin.svg';
import ImgThread from '@/assets/images/img-qrcode-thread.svg';
import ImgTiktok from '@/assets/images/img-qrcode-tiktok.svg';

const End = () => {
  return (
    <Layout>
      <div className='flex flex-col items-center justify-center h-full gap-2'>
        
        <ImgEnd className="w-28 h-auto"/>

        <div className='flex flex-col items-center'>
          <h1 className="text-[42px] text-center text-blue font-[800] max-w-[300px]">Obrigado!</h1>
          <p className="text-[22px] text-center text-blue">Sua opinião é muito importante. Agradecemos sua participação. 
            <br /><br />Siga o Sebrae nas redes sociais e fique por dentro das novidades.
          </p>
        </div>

        <div className="grid grid-cols-2 justify-items-center gap-2">
          <ImgFacebook className='w-32 h-auto'/>
          <ImgInstagram className='w-32 h-auto'/>
          <ImgLinkedin className='w-32 h-auto'/>
          <ImgThread className='w-32 h-auto'/>
          <div className="col-span-2 flex justify-center">
            <ImgTiktok className='w-32 h-auto'/>
          </div>
        </div>

      </div>
    </Layout>
  );
};

export default End;