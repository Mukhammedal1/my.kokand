import { FC } from "react";
import { MainLayoutProps } from "../types/types";
import { LayoutWrapper } from "./layout.style";
import NavbarPage from "./Navbar/navbar";
import FooterPage from "./Footer/footer";
import { useRouter } from "next/router";

const LayoutPage: FC<MainLayoutProps> = (props) => {
  const router = useRouter();

  const isHome = router.pathname === "/";
  return (
    <LayoutWrapper isHome={isHome}>
      <NavbarPage isHome={isHome} />
      <div className="container">{props.children}</div>
      <FooterPage isHome={isHome} />
    </LayoutWrapper>
  );
};

export default LayoutPage;
