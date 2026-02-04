import { FiFacebook, FiTwitter } from "react-icons/fi";
import {
  FooterWrapper,
  GooglePlayWrapper,
  SocialWrapper,
  TextWrapper,
} from "./footer.style";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";

const FooterPage = (props: any) => {
  const isHome = props.isHome;

  return (
    <div className="container">
      <FooterWrapper>
        <TextWrapper isHome={isHome}>
          <h1>Doimo siz bilan</h1>
          <span>
            Smartfoningizga "My Kokand" ilovasini o'rnating. Keling shahrni
            yaxshiroq joyga aylantiraylik.
          </span>
          <p>
            "My Kokand" mobil ilovasi yordamida siz muammolar ro'yxatiga qulay
            kirish imkoniyatiga ega bolasiz, shuningdek, o'z fikringizni
            bildirish, muammolar haqida ogohlantirish, tashabbbuslar yaratish va
            so'rovnomalarda qatnashish imkoniyatiga ega bo'lasiz.
          </p>
          <GooglePlayWrapper>
            <img src="google.png" alt="" />
            <img src="app.png" alt="" />
          </GooglePlayWrapper>
          <SocialWrapper>
            <FaFacebook color={isHome ? "#fff" : "#204d85"} size={25} />
            <FaTwitter color={isHome ? "#fff" : "#204d85"} size={25} />
            <FaInstagram color={isHome ? "#fff" : "#204d85"} size={25} />
            <FaLinkedin color={isHome ? "#fff" : "#204d85"} size={25} />
            <FaYoutube color={isHome ? "#fff" : "#204d85"} size={25} />
          </SocialWrapper>
        </TextWrapper>
        <img src="/mobile.png" alt="" />
      </FooterWrapper>
    </div>
  );
};

export default FooterPage;
