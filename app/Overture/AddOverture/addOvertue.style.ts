import styled from "styled-components";

export const CreateApplicationWrapper = styled.div`
  width: 90%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 25px;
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
export const TitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 15px 0;
  @media (max-width: 576px) {
    h1 {
      font-size: 22px;
      width: 80%;
    }
  }
`;

export const UrlAndXWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid gray;
`;
export const UrlWrapper = styled.div`
  width: 80%;
  display: flex;
  justify-content: flex-start;
  gap: 10px;
  align-items: center;
  p {
    font-size: 17px;
    color: gray;
  }
`;

export const TextImgWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media (max-width: 576px) {
    flex-direction: column;
    gap: 15px;
  }
`;

export const TextWrapper = styled.div`
  width: 40%;
  display: flex;
  flex-direction: column;
  gap: 25px;
  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const TextInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  p {
    color: black;
    font-size: 22px;
  }
  input {
    width: 90%;
    padding: 15px 15px;
    border: none;
    border-radius: 10px;
    outline: none;
    font-size: 18px;
  }
  textarea {
    width: 90%;
    height: 200px;
    padding: 15px 15px;
    border: none;
    border-radius: 10px;
    outline: none;
    font-size: 18px;
    resize: none;
  }
  span {
    color: red;
    font-size: 16px;
  }
`;

export const ImagesWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 60%;
  p {
    font-size: 22px;
  }
  @media (max-width: 576px) {
    width: 100%;
  }
`;
export const ImgCardsWrapper = styled.div`
  width: 50%;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;
export const ImgCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 90%;
  border: 1px solid gray;
  border-radius: 10px;
  padding: 8px 15px;
  img {
    width: 75px;
    height: 75px;
    border-radius: 8px;
    object-fit: contain;
  }
  span {
    max-width: 140px;
    font-size: 18px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  @media (max-width: 576px) {
    img {
      width: 60px;
      height: 60px;
    }
  }
`;
export const OneImgCard = styled.div`
  width: 45%;
  height: 415px;
  border: 1px solid gray;
  border-radius: 10px;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  @media (max-width: 576px) {
    height: 380px;
  }
`;
export const ImgCardAndOneCardWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const CheckButtonWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  button {
    width: 200px;
    padding: 15px 20px;
    background-color: blue;
    border: none;
    border-radius: 8px;
    color: white;
    font-size: 18px;
    cursor: pointer;
  }
  @media (max-width:576px){
    flex-direction: column;
    gap: 15px;
  }
`;

export const CheckInputWrapper = styled.div`
  width: 40%;
  display: flex;
  justify-content: flex-start;
  gap: 10px;
  align-items: center;
  input {
    width: 20px;
    height: 20px;
  }
  p {
    font-size: 18px;
  }
  @media (max-width:576px){
    width: 100%;
  }
`;

export const ButtonWrapper = styled.div`
  width: 35%;
  display: flex;
  align-items: center;
  justify-content: space-between;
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
    color: black;
  }
`;

// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
