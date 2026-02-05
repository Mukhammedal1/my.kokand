import { FiCheck } from "react-icons/fi";
import {
  AppealsWrapper,
  ButtonsWrapper,
  IconTextWrapper,
  TextButtonWrapper,
  TextImgWrapper,
  TitleIconWrapper,
} from "./appeals.style";
import { FaCheck, FaCheckCircle } from "react-icons/fa";

const AppealsPage = () => {
  return (
    <AppealsWrapper>
      <TitleIconWrapper>
        <img src="/interfaol.png" alt="" />
        <h2>Interfaol murojat</h2>
      </TitleIconWrapper>
      <h1>
        Sizning murojaatingiz tegishliligi bo'yicha quyidagi tashkilotlarning
        mas'ul ijrochilari tomonidan nazoratga olinadi va ko'rib chiqiladi
      </h1>
      <TextImgWrapper>
        <TextButtonWrapper>
          <IconTextWrapper>
            <FaCheckCircle color="green" size={40} />
            <p>Viloyat va 19 ta shahar-tuman hokimliklari</p>
          </IconTextWrapper>
          <IconTextWrapper>
            <FaCheckCircle color="green" size={40} />
            <p>90 viloyat boshqarma, korxona va tashkilotlar</p>
          </IconTextWrapper>
          <IconTextWrapper>
            <FaCheckCircle color="green" size={40} />
            <p>300 ta mas'ul tashkilotlarning shahar-tuman bo'linmalari</p>
          </IconTextWrapper>
          <IconTextWrapper>
            <FaCheckCircle color="green" size={40} />
            <p>1062 MFY</p>
          </IconTextWrapper>
          <ButtonsWrapper>
            <button>Murojaat yuborish</button>
            <button>Mening murojaatlarim</button>
          </ButtonsWrapper>
        </TextButtonWrapper>
        <img src="/sr.svg" alt="" />
      </TextImgWrapper>
    </AppealsWrapper>
  );
};

export default AppealsPage;
