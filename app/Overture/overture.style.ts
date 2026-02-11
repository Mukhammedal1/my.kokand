import styled from "styled-components";

export const OvertureWrapper = styled.div`
  width: 90%;
  margin: 15px auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  h1 {
    color: #204d85;
  }
`;
export const FilterButtonWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  button {
    font-size: 20px;
    color: white;
    background-color: blue;
    border: none;
    border-radius: 10px;
    padding: 20px 35px;
    cursor: pointer;
  }
  @media (max-width: 576px) {
    flex-direction: column;
    gap: 10px;
  }
`;
export const AllSelectWrapper = styled.div`
  width: 100%;
  height: 500px;
  border: none;
  border-radius: 15px;
  background-color: #455cda;
  display: flex;
  justify-content: space-around;
  align-items: center;
  @media (max-width: 576px) {
    flex-direction: column;
  }
`;
export const SelectTextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  p {
    font-size: 25px;
    font-weight: 600;
    color: white;
  }
`;
export const InputsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  input {
    width: 150px;
    height: 50px;
    font-size: 18px;
    border-radius: 10px;
    border: none;
  }
`;
export const CardsWrapper = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: 10px;
  @media (max-width: 576px) {
    display: grid;
    grid-template-columns: auto auto;
  }
`;
export const CardWrapper = styled.div`
  width: 300px;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  border: none;
  background-color: white;
  border-radius: 10px;
  img {
    width: 260px;
    height: 250px;
    object-fit: cover;
  }
  p {
    font-size: 18px;
  }
  span {
    float: right;
  }
  @media (max-width: 576px) {
    width: 250px;
    height: 350px;
    img {
      width: 210px;
      height: 200px;
      object-fit: cover;
    }
  }
`;
// export const OvertureWrapper = styled.div``;
// export const OvertureWrapper = styled.div``;
// export const OvertureWrapper = styled.div``;
// export const OvertureWrapper = styled.div``;
// export const OvertureWrapper = styled.div``;
