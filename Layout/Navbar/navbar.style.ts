import styled, { css } from "styled-components";

export const NavbarWrapper = styled.div<{ $isHome: boolean }>`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 95%;
  margin: 0 auto;
  padding: 25px 0px;

  ${({ $isHome }) =>
    !$isHome
      ? css`
          border-bottom: 1px solid #204d85;
        `
      : css`
          border-bottom: 1px solid white;
        `}
`;

export const LogoWrapper = styled.div<{ isHome: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 13%;
  p {
    color: white;
    font-size: 25px;
  }
  ${({ isHome }) =>
    !isHome
      ? css`
          p {
            color: #204d85;
            font-weight: 600;
          }
        `
      : css``}
  @media (max-width:576px) {
    width: 30%;
  }
`;
export const MenuWrapper = styled.div<{ $isHome: boolean; $number: number }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 45%;
  p {
    color: white;
    font-size: 18px;
    border-bottom: 2px solid transparent;
    transition: border-bottom 0.3s ease;
    cursor: pointer;
    &:hover {
      padding-bottom: 5px;
      border-bottom: 1px solid white;
    }
  }
  p.active {
    padding-bottom: 5px;
    border-bottom: ${({ $number }) =>
      $number == 1 ? "2px solid white" : "2px solid #204d85"};
  }
  ${({ $isHome }) =>
    !$isHome
      ? css`
          p {
            color: #204d85;
            font-size: 18px;
            border-bottom: 2px solid transparent;
            transition: border-bottom 0.3s ease;
            cursor: pointer;
            &:hover {
              padding-bottom: 5px;
              border-bottom: 2px solid #204d85;
            }
          }
        `
      : css``}

  @media (max-width:576px) {
    display: none;
  }
`;
export const LangWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 10%;
  @media (max-width: 576px) {
    width: 20%;
  }
`;
export const FlagWrapper = styled.div<{ isHome: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 60%;
  padding: 7px;
  border-radius: 8px;
  cursor: pointer;
  ${({ isHome }) =>
    !isHome
      ? css`
          border: 1px solid #204d85;
          p {
            color: #204d85;
          }
        `
      : css`
          border: 1px solid white;
          p {
            color: white;
          }
        `}
  @media (max-width:576px) {
    display: none;
  }
`;
export const LoginWrapper = styled.div<{ isHome: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  cursor: pointer;
  ${({ isHome }) =>
    !isHome
      ? css`
          border: 1px solid #204d85;
        `
      : css`
          border: 1px solid white;
        `}
`;
export const ResponsiveIconWrapper = styled.div<{ $isHome: boolean }>`
  display: none;
  justify-content: center;
  align-items: center;
  border: ${({ $isHome }) =>
    $isHome ? "1px solid white" : "1px solid #204d85"};
  border-radius: 8px;
  padding: 5px;
  background: transparent;
  cursor: pointer;
  @media (max-width: 576px) {
    display: flex;
  }
`;
export const ResponsiveMenuWrapper = styled.div<{
  $isHome: boolean;
  $number: number;
}>`
  position: absolute;
  top: 87px;
  right: 0;
  background-color: #5f9cc4;
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 15px;
  width: 34%;
  padding: 10px 0;
  z-index: 2000;
  animation: scaleIn 0.25s ease;
  border-radius: 10px;
  p {
    color: white;
    font-size: 18px;
    border-bottom: 2px solid transparent;
    transition: border-bottom 0.3s ease;
    cursor: pointer;
    &:hover {
      padding-bottom: 5px;
      border-bottom: 1px solid white;
    }
  }
  p.active {
    padding-bottom: 5px;
    border-bottom: ${({ $number }) =>
      $number == 1 ? "2px solid white" : "2px solid #204d85"};
  }
  ${({ $isHome }) =>
    !$isHome
      ? css`
          p {
            color: #204d85;
            font-size: 18px;
            border-bottom: 2px solid transparent;
            transition: border-bottom 0.3s ease;
            cursor: pointer;
            &:hover {
              padding-bottom: 5px;
              border-bottom: 2px solid #204d85;
            }
          }
        `
      : css``}

  @keyframes scaleIn {
    from {
      transform: scale(0.9);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }

  @media (max-width: 576px) {
    display: flex;
  }
`;

// export const ModalOverLay = styled.div`
//   position: fixed;
//   inset: 0;
//   background: rgba(0, 0, 0, 0.5);
//   backdrop-filter: blur(4px);
//   display: flex;
//   align-items: flex-start;
//   justify-content: flex-end;
//   z-index: 999;
// `;
// export const LogoWrapper = styled.div``;
// export const LogoWrapper = styled.div``;
// export const LogoWrapper = styled.div``;
// export const LogoWrapper = styled.div``;
// export const LogoWrapper = styled.div``;
// export const LogoWrapper = styled.div``;
