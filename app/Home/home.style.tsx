import styled, { css, keyframes } from "styled-components";

const fromRight = keyframes`
  from {
    transform: translateX(300px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

export const HomePageWrapper = styled.div`
  width: 90%;
  margin: 0 auto;
`;
export const HeaderWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* padding: 15px 0px; */
  animation: ${fromRight} 0.8s ease-out forwards;
`;
export const TextWrapper = styled.div`
  width: 45%;
  display: flex;
  flex-direction: column;
  /* justify-content: space-between; */
  /* min-height: 300px; */
  gap: 25px;
  h1 {
    color: white;
  }
  p {
    font-size: 22px;
    color: white;
  }
  #mr {
    font-size: 45px;
    color: #d9e0fd;
    font-weight: 800;
  }
`;
export const ButtonWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const LeftButton = styled.div`
  width: 55%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-radius: 10px;
  border: none;
  background-color: lightgreen;
  cursor: pointer;
  p {
    font-size: 20px;
    font-weight: 600;
  }
`;
export const RightButton = styled.div`
  width: 35%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-radius: 10px;
  border: none;
  background-color: #00aeff;
  cursor: pointer;
  p {
    font-size: 20px;
    font-weight: 600;
  }
`;

export const SectionWrapper = styled.div`
  width: 100%;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 25px;
`;
export const OneSectionWrapper = styled.div`
  width: 24%;
  height: 260px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  border: 1px solid white;
  border-radius: 10px;
  background-color: rgba(173, 216, 230, 0.3);
  backdrop-filter: blur(10px);
  cursor: pointer;
  transition: all 0.3s ease;
  &:hover {
    transform: scale(1.07);
    /* transform: rotate(10deg); */
    /* transform: translateY(-50%); */
  }
  p {
    color: white;
    font-size: 25px;
  }
  img {
    width: 55%;
    border-radius: 50%;
    object-fit: contain;
  }
`;
export const TitleLogoWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 15px;
  align-items: center;
  img {
    width: 15%;
  }
`;
export const TextLogoWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 15px;
  align-items: center;
  img {
    width: 10%;
  }
`;
export const ImgWrapper = styled.div`
  width: 50%;
  padding: 25px;
  img {
    width: 500px;
    height: 400px;
    object-fit: cover;
  }
  @media (max-width: 768px) {
    img {
      width: 500px;
      height: 400px;
      object-fit: cover;
    }
  }
`;
export const TashabbusWrapper = styled.div`
  width: 90%;
  display: flex;
  justify-content: flex-start;
  gap: 15px;
  align-items: center;
  img {
    width: 15%;
    border-radius: 50%;
  }
  h1 {
    font-size: 35px;
  }
`;
export const TashabbusSectionWrapper = styled.div``;

export const ModalOverLay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
`;

export const ProjectAboutWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 80%;
  height: 600px;
  background-color: white;
  padding: 15px 30px;
  overflow-y: auto;
  border-radius: 20px;
  z-index: 1000;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  animation: scaleIn 0.25s ease;
  span {
    font-size: 25px;
    color: black;
    font-weight: 600;
  }
  p {
    font-size: 18px;
  }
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
`;

export const TitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
// export const HomePageWrapper = styled.div``;
// export const HomePageWrapper = styled.div``;
// export const HomePageWrapper = styled.div``;
// export const HomePageWrapper = styled.div``;
// export const HomePageWrapper = styled.div``;
