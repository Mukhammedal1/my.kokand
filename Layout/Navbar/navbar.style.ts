import styled, { css } from "styled-components";

export const NavbarWrapper = styled.div<{ $isHome: boolean }>`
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
`;
export const MenuWrapper = styled.div<{ isHome: boolean }>`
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
  ${({ isHome }) =>
    !isHome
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

  @media (max-width:768px) {
    width: 55%;
    P{
      font-size:14px
    }
  }
`;
export const LangWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 10%;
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
// export const LogoWrapper = styled.div``;
// export const LogoWrapper = styled.div``;
// export const LogoWrapper = styled.div``;
