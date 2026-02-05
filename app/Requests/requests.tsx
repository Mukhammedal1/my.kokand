import Select from "react-select";
import {
  AllSelectWrapper,
  FilterButtonWrapper,
  InputsWrapper,
  RequestsWrapper,
  SelectTextWrapper,
  SorovOvozWrapper,
} from "./requests.style";
import { useRouter } from "next/router";
import { useState } from "react";

const RequestsPage = () => {
  const router = useRouter();
  const [isPush, setIsPush] = useState<"sorov" | "ovoz">("sorov");

  const options = [
    { value: "apple", label: "Barchasi" },
    { value: "banana", label: "Jarayonda" },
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

  const handlePush = (type: "sorov" | "ovoz") => {
    setIsPush(type);
  };

  return (
    <RequestsWrapper>
      <FilterButtonWrapper>
        <SorovOvozWrapper>
          <p
            className={isPush === "sorov" ? "active" : ""}
            onClick={() => handlePush("sorov")}
          >
            So'rovnomalar
          </p>
          <p
            className={isPush === "ovoz" ? "active" : ""}
            onClick={() => handlePush("ovoz")}
          >
            Ovoz berish
          </p>
        </SorovOvozWrapper>
        <Select options={options} placeholder="Filter" styles={customStyles} />
      </FilterButtonWrapper>
      <AllSelectWrapper>
        <SelectTextWrapper>
          <p>Kategoriya</p>
          <Select
            options={Oneoptions}
            placeholder="Kategoriya"
            styles={customStyles}
          />
        </SelectTextWrapper>
        <SelectTextWrapper>
          <p>Shahar (tuman)</p>
          <Select
            options={Twooptions}
            placeholder="Shahar (tuman)"
            styles={customStyles}
          />
        </SelectTextWrapper>
        <SelectTextWrapper>
          <p>M.F.Y</p>
          <Select
            options={Threeoptions}
            placeholder="M.F.Y"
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
    </RequestsWrapper>
  );
};

export default RequestsPage;
