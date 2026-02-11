import styled from "styled-components";

export const CreateApplicationWrapper = styled.div`
  width: 90%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 25px;
`;
export const TitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 15px 0;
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
  @media (max-width:576px){
    width: 100%;
  }
`;

export const TextImgWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media (max-width:576px){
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
    gap: 20px;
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
  @media (max-width: 576px) {
    textarea {
      height: 150px;
    }
    p{
      font-size: 18px;
    }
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
  @media (max-width:576px){
    width: 100%;
    p{
      font-size: 18px;
    }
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
  /* height: 100px; */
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
    height: 370px;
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
  @media (max-width: 576px) {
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
  @media (max-width: 576px) {
    width: 100%;
  }
`;

export const ButtonWrapper = styled.div`
  width: 35%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
// export const TitleWrapper = styled.div``;
