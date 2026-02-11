import styled from "styled-components";

export const AppealsWrapper = styled.div`
  width: 90%;
  margin: 25px auto;
  h1 {
    width: 66%;
    color: #204d85;
    margin: 20px 0px;
    font-size: 40px;
  }
  @media (max-width:576px){
    h1{
      font-size: 35px;
      width: 100%;
    }
  }
`;
export const TitleIconWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  gap: 15px;
  align-items: center;
  h2 {
    color: #204d85;
  }
`;
export const IconTextWrapper = styled.div`
  width: 90%;
  display: flex;
  justify-content: flex-start;
  gap: 20px;
  align-items: center;

  p {
    font-size: 25px;
    color: #204d85;
  }
`;
export const ButtonsWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 25px;
  button {
    background-color: blue;
    color: white;
    border: none;
    outline: none;
    border-radius: 8px;
    padding: 12px 18px;
    font-size: 18px;
    margin-top: 25px;
    transition:
      transform 0.2s ease,
      background-color 0.2s ease,
      box-shadow 0.2s ease;
    cursor: pointer;
    &:hover {
      background-color: #1d4ed8;
      transform: scale(1.06);
      box-shadow: 0 8px 20px rgba(37, 99, 235, 0.4);
    }
    &:active {
      transform: scale(0.95);
      box-shadow: 0 4px 10px rgba(37, 99, 235, 0.3);
    }
  }
`;
export const TextImgWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  img {
    width: 45%;
    height: 45%;
    object-fit: cover;
  }
  @media (max-width:576px){
    img{
      display: none;
    }
  }
`;
export const TextButtonWrapper = styled.div`
  width: 55%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  gap: 15px;
  @media (max-width:576px){
    width: 100%;
  }
`;
// export const AppealsWrapper=styled.div``
// export const AppealsWrapper=styled.div``
// export const AppealsWrapper=styled.div``
// export const AppealsWrapper=styled.div``
// export const AppealsWrapper=styled.div``
// export const AppealsWrapper=styled.div``
// export const AppealsWrapper=styled.div``
// export const AppealsWrapper=styled.div``
// export const AppealsWrapper=styled.div``
