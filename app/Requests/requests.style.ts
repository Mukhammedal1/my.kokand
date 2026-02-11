import styled from "styled-components";

export const RequestsWrapper = styled.div`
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
  @media (max-width:576px){
    flex-direction: column;
    gap: 15px;
  }
`;
export const AllSelectWrapper = styled.div`
  width: 100%;
  height: 250px;
  border: none;
  border-radius: 15px;
  background-color: #455cda;
  display: flex;
  justify-content: space-around;
  align-items: center;
  @media (max-width:576px){
    flex-direction: column;
    height: 480px;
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

export const SorovOvozWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 30%;

  p {
    padding: 12px 18px;
    font-size: 25px;
    border-radius: 10px;
    cursor: pointer;
    background-color: transparent;
    transition: all 0.2s ease;
  }

  p.active {
    background-color: #455cda;
    color: white;
    transform: scale(1.05);
  }
  @media (max-width:576px){
    width: 80%;
  }
`;
// export const OvertureWrapper = styled.div``;
// export const OvertureWrapper = styled.div``;
// export const OvertureWrapper = styled.div``;
// export const OvertureWrapper = styled.div``;
