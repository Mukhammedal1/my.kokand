import Select from "react-select";
import {
  AllSelectWrapper,
  CardsWrapper,
  CardWrapper,
  FilterButtonWrapper,
  InputsWrapper,
  OvertureWrapper,
  SelectTextWrapper,
} from "./overture.style";
import { useRouter } from "next/router";

const OverturePage = () => {
  const router=useRouter()
  const options = [
    { value: "apple", label: "Jarayonda" },
    { value: "banana", label: "Ijroga yuborilmagan" },
    { value: "orange", label: "Ijroga yuborilgan" },
    { value: "orange", label: "Ijroda" },
    { value: "orange", label: "Yakunlangan" },
  ];
  const Oneoptions = [
    { value: "apple", label: "Fan" },
    { value: "banana", label: "Texnika" },
    { value: "orange", label: "Ta'lim" },
    { value: "orange", label: "Huquq" },
    { value: "orange", label: "Madaniya va San'at" },
    { value: "orange", label: "Tarbiya" },
    { value: "orange", label: "Ekologiya" },
    { value: "orange", label: "Sport" },
    { value: "orange", label: "Meditsina" },
    { value: "orange", label: "Oila" },
  ];
  const Twooptions = [{ value: "apple", label: "Qo'qon shahar" }];
  const Threeoptions = [
    { value: "apple", label: "Achchiqko'l" },
    { value: "banana", label: "Uzumzor" },
  ];
  const customStyles = {
    control: (provided: any) => ({
      ...provided,
      borderRadius: 8,
      borderColor: "blue",
      minHeight: 60,
      minWidth: 250,
      boxShadow: "none",
      "&:hover": { borderColor: "blue" },
    }),
    option: (provided: any, state: any) => ({
      ...provided,
      backgroundColor: state.isFocused ? "#eee" : "#fff",
      color: state.isSelected ? "black" : "#333",
      cursor: "pointer",
    }),
    placeholder: (provided: any) => ({
      ...provided,
      color: "#999",
      fontSize: "20px",
    }),
    singleValue: (provided: any) => ({
      ...provided,
      color: "#2b2c5e",
      fontWeight: "bold",
    }),
  };

  const handleAddOverture=()=>{
    router.push("/overture/add-overture")
  }
  return (
    <div className="container">
      <OvertureWrapper>
        <h1>Tashabbuslar</h1>
        <FilterButtonWrapper>
          <Select
            options={options}
            placeholder="Filter"
            styles={customStyles}
          />
          <button onClick={handleAddOverture}>Tashabbus qo'shish</button>
        </FilterButtonWrapper>
        <AllSelectWrapper>
          <SelectTextWrapper>
            <p>Kategoriya</p>
            <Select
              options={Oneoptions}
              placeholder="Filter"
              styles={customStyles}
            />
          </SelectTextWrapper>
          <SelectTextWrapper>
            <p>Shahar (tuman)</p>
            <Select
              options={Twooptions}
              placeholder="Filter"
              styles={customStyles}
            />
          </SelectTextWrapper>
          <SelectTextWrapper>
            <p>M.F.Y</p>
            <Select
              options={Threeoptions}
              placeholder="Filter"
              styles={customStyles}
            />
          </SelectTextWrapper>
          <SelectTextWrapper>
            <p>Sana</p>
            <InputsWrapper>
              <input type="date" />
              <p>-</p>
              <input type="date" />
            </InputsWrapper>
          </SelectTextWrapper>
        </AllSelectWrapper>
        <CardsWrapper>
          <CardWrapper>
            <img src="/elektr.jpg" alt="" />
            <span>18.01.2026</span>
            <p>Elektr ta'minoti</p>
            <p>Yetarlicha ovoz yig'magan</p>
          </CardWrapper>
          <CardWrapper>
            <img src="/elektr.jpg" alt="" />
            <span>18.01.2026</span>
            <p>Elektr ta'minoti</p>
            <p>Yetarlicha ovoz yig'magan</p>
          </CardWrapper>
          <CardWrapper>
            <img src="/elektr.jpg" alt="" />
            <span>18.01.2026</span>
            <p>Elektr ta'minoti</p>
            <p>Yetarlicha ovoz yig'magan</p>
          </CardWrapper>
          <CardWrapper>
            <img src="/elektr.jpg" alt="" />
            <span>18.01.2026</span>
            <p>Elektr ta'minoti</p>
            <p>Yetarlicha ovoz yig'magan</p>
          </CardWrapper>
        </CardsWrapper>
        <CardsWrapper>
          <CardWrapper>
            <img src="/elektr.jpg" alt="" />
            <span>18.01.2026</span>
            <p>Elektr ta'minoti</p>
            <p>Yetarlicha ovoz yig'magan</p>
          </CardWrapper>
          <CardWrapper>
            <img src="/elektr.jpg" alt="" />
            <span>18.01.2026</span>
            <p>Elektr ta'minoti</p>
            <p>Yetarlicha ovoz yig'magan</p>
          </CardWrapper>
          <CardWrapper>
            <img src="/elektr.jpg" alt="" />
            <span>18.01.2026</span>
            <p>Elektr ta'minoti</p>
            <p>Yetarlicha ovoz yig'magan</p>
          </CardWrapper>
          <CardWrapper>
            <img src="/elektr.jpg" alt="" />
            <span>18.01.2026</span>
            <p>Elektr ta'minoti</p>
            <p>Yetarlicha ovoz yig'magan</p>
          </CardWrapper>
        </CardsWrapper>
      </OvertureWrapper>
    </div>
  );
};

export default OverturePage;
