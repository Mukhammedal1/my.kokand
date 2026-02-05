import { FaAngleDown, FaLandmark } from "react-icons/fa";
import {
  FlagWrapper,
  LangWrapper,
  LoginWrapper,
  LogoWrapper,
  MenuWrapper,
  NavbarWrapper,
  ResponsiveIconWrapper,
  ResponsiveMenuWrapper,
} from "./navbar.style";
import { FiChevronDown, FiLogIn, FiMenu } from "react-icons/fi";
import ReactCountryFlag from "react-country-flag";
import { useRouter } from "next/router";
import { useState } from "react";

const NavbarPage = (props: any) => {
  const router = useRouter();
  const isHome = props.isHome;
  const [isActive, setIsActive] = useState(false);
  const [isResMenu, setIsResMenu] = useState(false);
  const [number, setIsNumber] = useState(1);
  const handleMenuIcon = () => {
    setIsResMenu(!isResMenu);
  };

  const handleMenu = (num: number) => {
    if (num == 1) {
      setIsActive(isActive);
      setIsNumber(1);
      setIsResMenu(false);
      router.push({
        pathname: "/",
        query: { message: 1 },
      });
    } else if (num == 2) {
      setIsActive(isActive);
      setIsNumber(2);
      setIsResMenu(false);

      router.push({
        pathname: "/online-control",
      });
    } else if (num == 3) {
      setIsActive(isActive);
      setIsNumber(3);
      setIsResMenu(false);

      router.push({
        pathname: "/overture",
      });
    } else if (num == 4) {
      setIsActive(isActive);
      setIsNumber(4);
      setIsResMenu(false);

      router.push({
        pathname: "/appeals",
      });
    } else if (num == 5) {
      setIsActive(isActive);
      setIsNumber(5);
      setIsResMenu(false);

      router.push({
        pathname: "/requests",
      });
    }
  };
  return (
    <NavbarWrapper $isHome={isHome}>
      <LogoWrapper isHome={isHome}>
        <FaLandmark color={isHome ? "white" : "#204d85"} size={35} />
        <p>my.Kokand</p>
      </LogoWrapper>
      <MenuWrapper $isHome={isHome} $number={number}>
        <p
          className={number == 1 ? "active" : ""}
          onClick={() => handleMenu(1)}
        >
          Bosh sahifa
        </p>
        <p
          className={number == 2 ? "active" : ""}
          onClick={() => handleMenu(2)}
        >
          Onlayn nazorat
        </p>
        <p
          className={number == 3 ? "active" : ""}
          onClick={() => handleMenu(3)}
        >
          Tashabbuslar
        </p>
        <p
          className={number == 4 ? "active" : ""}
          onClick={() => handleMenu(4)}
        >
          Murojaatlar
        </p>
        <p
          className={number == 5 ? "active" : ""}
          onClick={() => handleMenu(5)}
        >
          So'rovnomalar
        </p>
      </MenuWrapper>
      <LangWrapper>
        <LoginWrapper isHome={isHome}>
          <FiLogIn size={18} color={isHome ? "white" : "#204d85"} />
        </LoginWrapper>
        <ResponsiveIconWrapper onClick={handleMenuIcon} $isHome={isHome}>
          <FiMenu color={isHome ? "white" : "#204d85"} size={25} />
        </ResponsiveIconWrapper>
        <FlagWrapper isHome={isHome}>
          <ReactCountryFlag countryCode="UZ" svg />
          <p>UZ</p>
          <FaAngleDown color={isHome ? "white" : "#204d85"} />
        </FlagWrapper>
      </LangWrapper>
      {isResMenu ? (
        // <ModalOverLay>
        <ResponsiveMenuWrapper $isHome={isHome} $number={number}>
          <p
            className={number == 1 ? "active" : ""}
            onClick={() => handleMenu(1)}
          >
            Bosh sahifa
          </p>
          <p
            className={number == 2 ? "active" : ""}
            onClick={() => handleMenu(2)}
          >
            Onlayn nazorat
          </p>
          <p
            className={number == 3 ? "active" : ""}
            onClick={() => handleMenu(3)}
          >
            Tashabbuslar
          </p>
          <p
            className={number == 4 ? "active" : ""}
            onClick={() => handleMenu(4)}
          >
            Murojaatlar
          </p>
          <p
            className={number == 5 ? "active" : ""}
            onClick={() => handleMenu(5)}
          >
            So'rovnomalar
          </p>
        </ResponsiveMenuWrapper>
      ) : // </ModalOverLay>
      null}
    </NavbarWrapper>
  );
};

export default NavbarPage;
