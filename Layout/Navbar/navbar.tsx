import { FaAngleDown, FaLandmark } from "react-icons/fa";
import {
  FlagWrapper,
  LangWrapper,
  LoginWrapper,
  LogoWrapper,
  MenuWrapper,
  NavbarWrapper,
} from "./navbar.style";
import { FiChevronDown, FiLogIn } from "react-icons/fi";
import ReactCountryFlag from "react-country-flag";
import { useRouter } from "next/router";

const NavbarPage = (props: any) => {
  const router = useRouter();
  const isHome = props.isHome;
  const handleMenu = (num: number) => {
    if (num == 1) {
      router.push({
        pathname: "/",
        query: { message: 1 },
      });
    } else if (num == 2) {
      router.push({
        pathname: "/online-control",
      });
    } else if (num == 3) {
      router.push({
        pathname: "/overture",
      });
    } else if (num == 4) {
      router.push({
        pathname: "/appeals",
      });
    } else if (num == 5) {
      router.push({
        pathname: "/requests",
      });
    }
  };
  return (
    <div className="container">
      <NavbarWrapper $isHome={isHome}>
        <LogoWrapper isHome={isHome}>
          <FaLandmark color={isHome ? "white" : "#204d85"} size={35} />
          <p>my.Kokand</p>
        </LogoWrapper>
        <MenuWrapper isHome={isHome}>
          <p onClick={() => handleMenu(1)}>Bosh sahifa</p>
          <p onClick={() => handleMenu(2)}>Onlayn nazorat</p>
          <p onClick={() => handleMenu(3)}>Tashabbuslar</p>
          <p onClick={() => handleMenu(4)}>Murojaatlar</p>
          <p onClick={() => handleMenu(5)}>So'rovnomalar</p>
        </MenuWrapper>
        <LangWrapper>
          <LoginWrapper isHome={isHome}>
            <FiLogIn size={18} color={isHome ? "white" : "#204d85"} />
          </LoginWrapper>
          <FlagWrapper isHome={isHome}>
            <ReactCountryFlag countryCode="UZ" svg />
            <p>UZ</p>
            <FaAngleDown color={isHome ? "white" : "#204d85"} />
          </FlagWrapper>
        </LangWrapper>
      </NavbarWrapper>
    </div>
  );
};

export default NavbarPage;
