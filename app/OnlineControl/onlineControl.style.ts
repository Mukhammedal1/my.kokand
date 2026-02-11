import styled from "styled-components";

export const OnlineControlWrapper = styled.div`
  width: 90%;
  margin: 0 auto;
  .custom-prev,
  .custom-next {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 40px; /* strelka container kengligi */
    height: 40px; /* strelka container balandligi */
    background: #fff;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    cursor: pointer;
    z-index: 10;
    transition: all 0.3s ease;
  }

  .custom-prev {
    left: 5px;
  }

  .custom-next {
    right: 5px;
  }

  /* icon kattaligi */
  .custom-prev svg,
  .custom-next svg {
    font-size: 28px; /* icon o'lchami */
    color: #204d85;
  }

  /* hover effekti */
  .custom-prev:hover,
  .custom-next:hover {
    background: #204d85;
  }

  .custom-prev:hover svg,
  .custom-next:hover svg {
    color: #fff;
  }

  /* Mobile’da yashirish */
  @media (max-width: 768px) {
    .custom-prev,
    .custom-next {
      display: none;
    }
  }
`;
export const HeaderWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media (max-width: 576px) {
    flex-direction: column;
  }
`;
export const TextWrapper = styled.div`
  width: 45%;
  display: flex;
  flex-direction: column;
  gap: 25px;
  margin: 15px 0;
  h1 {
    color: #204d85;
  }
  p {
    font-size: 22px;
    color: #204d85;
  }
  #mr {
    font-size: 45px;
    color: #d9e0fd;
    font-weight: 800;
  }
  @media (max-width: 576px) {
    width: 90%;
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
  p {
    font-size: 20px;
    font-weight: 600;
  }
`;

export const ImgWrapper = styled.div`
  .xbutton {
    float: right;
    background-color: white;
    border: 1px solid #204d85;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }
  padding: 25px;
  position: relative;
  width: 50%;

  video {
    width: 100%;
    border-radius: 16px;
  }

  .video-hide {
    display: none;
  }

  .video-overlay {
    position: relative;

    img {
      width: 100%;
      border-radius: 16px;
      display: block;
    }
    button {
      cursor: pointer;
    }
  }

  .play-btn {
    position: absolute;
    inset: 0;
    margin: auto;
    width: 72px;
    height: 72px;
    border-radius: 50%;
    border: none;
    background: rgba(0, 0, 0, 0.55);
    color: #fff;
    font-size: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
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
export const ProblemTitleWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 25px;
  border-bottom: 1px solid gray;
  padding-bottom: 20px;
  h1 {
    font-size: 50px;
  }
`;

export const SlideWrapper = styled.div<{ $active: boolean }>`
  width: 95%;
  height: 200px;
  display: flex;
  flex-direction: column;
  padding: 10px;
  gap: 10px;
  background-color: ${(props) =>
    props.$active ? "rgb(38, 73, 124)" : "#85b1e7"};
  align-items: center;
  border: none;
  cursor: pointer;
  .img {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 80%;
    height: 80%;
    background-color: white;
    border-radius: 50%;
  }
  img {
    width: 90px;
    height: 90px;
  }
  p {
    font-size: 18px;
    color: ${(props) => (props.$active ? "white" : "black")};
  }
`;
export const ReasonsWrapper = styled.div`
  width: 100%;
  height: 500px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #204d85;
  border-radius: 10px;
  margin: 15px 0px;
  background-color: white;
  img {
    width: 50%;
    height: 50%;
    object-fit: contain;
    @media (max-width: 576px) {
      display: none;
    }
  }
`;
export const ReasonTextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 10px;
  width: 60%;
  height: 100%;
  padding: 10px;
  h2 {
    padding: 10px;
  }
  @media (max-width: 576px) {
    width: 100%;
  }
`;
export const TextsWrapper = styled.div`
  width: 100%;
  p {
    font-size: 20px;
    padding: 10px;
    border-bottom: 1px solid lightgray;
    color: gray;
    cursor: pointer;
    &:hover {
      background-color: lightgray;
      color: blue;
    }
  }
  overflow-y: auto;
`;
export const ProblemImgWrapper = styled.div`
  width: 50%;
`;
export const StatistikWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 60px 20px;
  height: 400px;
  margin: 20px 0;

  background-image: url("xudoyorxon.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(32, 77, 133, 0.55);
    backdrop-filter: blur(1px);
    z-index: 1;
  }
  @media (max-width:576px){
    flex-direction: column;
    height: 800px;
  }
`;
export const NumberTextWrapper = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  color: white;
  margin: 10px 0;
  span {
    font-size: 50px;
    font-weight: bold;
    border-bottom: 5px solid blue;
  }

  p {
    font-size: 30px;
    opacity: 0.9;
    font-weight: 700;
  }

  img {
    width: 100px;
    margin-bottom: 10px;
  }
  @media (max-width: 576px) {
    gap: 10px;
    span {
      font-size: 25px;
      font-weight: bold;
      border-bottom: 2px solid blue;
    }
    img {
      width: 80px;
    }
    p {
      font-size: 20px;
      opacity: 0.9;
      font-weight: 700;
    }
  }
`;
export const OfertaWrapper = styled.div`
  position: relative;
  background-color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  gap: 15px;
  /* background-color: red; */
  border-radius: 10px;
  padding: 15px;
  z-index: 1000;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  animation: scaleIn 0.25s ease;
  span {
    font-size: 25px;
    font-weight: 600;
  }
  p.oferta {
    font-size: 20px;
    padding: 10px;
    border: 1px solid blue;
  }
  button {
    width: 100px;
    align-self: center;
    padding: 10px;
    border-radius: 10px;
    background-color: blue;
    color: white;
    border: none;
    outline: none;
    cursor: pointer;
    font-size: 18px;
    &:hover {
    }
  }
  button:disabled {
    background-color: #3bb7dd;
    cursor: not-allowed;
    opacity: 0.6;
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
export const CheckWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 15px;
  p {
    font-size: 18px;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
`;

// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
// export const OnlineControlWrapper = styled.div``;
