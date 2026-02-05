import styled, { css } from "styled-components";

export const FooterWrapper = styled.div`
  width: 95%;
  margin: 20px auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  #mobilrasm {
    width: 45%;
  }
  @media (max-width: 576px) {
    #mobilrasm {
      display: none;
    }
  }
`;
export const TextWrapper = styled.div<{ isHome: boolean }>`
  width: 45%;
  display: flex;
  flex-direction: column;
  gap: 25px;
  ${({ isHome }) =>
    isHome
      ? css`
          h1 {
            color: white;
            font-size: 50px;
          }
          span {
            color: white;
            font-size: 22px;
            font-weight: 600;
          }
          p {
            color: white;
            font-size: 18px;
          }
        `
      : css`
          h1 {
            color: #204d85;
            font-size: 50px;
          }
          span {
            color: #204d85;
            font-size: 22px;
            font-weight: 600;
          }
          p {
            color: #204d85;
            font-size: 18px;
          }
        `}
  @media (max-width:576px) {
    width: 100%;
  }
`;
export const GooglePlayWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 50px;
  width: 100%;
  img {
    width: 30%;
    object-fit: contain;
  }
`;
export const SocialWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 15px;
  .socialdiv {
    background-color: "white";
    width: "40px";
    height: "40px";
    border-radius: "50%";
    display: "flex";
    align-items: "center";
    justify-content: "center";
  }
`;
// export const FooterWrapper = styled.div``;
// export const FooterWrapper = styled.div``;
// export const FooterWrapper = styled.div``;
// export const FooterWrapper = styled.div``;
// export const FooterWrapper = styled.div``;
// export const FooterWrapper = styled.div``;
// export const FooterWrapper = styled.div``;
