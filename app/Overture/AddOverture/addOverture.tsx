import { FiChevronRight, FiHome, FiX } from "react-icons/fi";
import {
  ButtonWrapper,
  CheckButtonWrapper,
  CheckInputWrapper,
  CreateApplicationWrapper,
  ImagesWrapper,
  ImgCard,
  ImgCardAndOneCardWrapper,
  ImgCardsWrapper,
  OneImgCard,
  SlideWrapper,
  TextImgWrapper,
  TextInputWrapper,
  TextWrapper,
  TitleWrapper,
  UrlAndXWrapper,
  UrlWrapper,
} from "./addOvertue.style";
import { FaAsterisk, FaHome } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/router";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FiChevronLeft } from "react-icons/fi";
import { overtures } from "../../../types/types";

const AddOverturePage = () => {
  const router = useRouter();
  const [problemName, setProblemName] = useState("");
  const [problemText, setProblemText] = useState("");
  const [images, setImages] = useState<
    ({ url: string; name: string } | undefined)[]
  >(Array(4).fill(undefined));
  const [active, setActive] = useState(false);
  const [lastImage, setLastImage] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState(0);
  const [name, setName] = useState<string>("");
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [address, setAddress] = useState<string>("");
  const [tavsif, setTavsif] = useState<string>("");
  const [isOpenAlert, setIsOpenAlert] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    const newImages = [...images];
    newImages[index] = { url: imageUrl, name: file.name };
    setImages(newImages);

    setLastImage(imageUrl);
  };

  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages[index] = undefined;
    setImages(newImages);

    if (fileInputRefs.current[index]) {
      fileInputRefs.current[index]!.value = "";
    }

    const last = newImages.filter(Boolean).slice(-1)[0];
    setLastImage(last ? last.url : null);
  };

  const handleAddress = (e: string) => {
    setAddress(e);
    setIsOpenAlert(false);
  };

  const handleTavsif = (e: string) => {
    setTavsif(e);
    setIsOpenAlert(false);
  };

  const handleClickSubmit = () => {
    if (!address) {
      setIsOpenAlert(true);
      return;
    }
    if (!tavsif) {
      setIsOpenAlert(true);
      return;
    }
    toast.success("Arizangiz muvaffaviyatli yuborildi");
  };

  const handleClickCancel = () => {
    router.push("/overture");
  };

  const handleID = (id: number) => {
    setSelectedId(id);
    setActive(!active);
    setIsOpen(true);
    setName(String(overtures.find((o) => o.id == id)?.name));
  };

  useEffect(() => {
    const saved = localStorage.getItem("ProblemNameAndText");
    if (saved) {
      const parsed = JSON.parse(saved);
      setProblemName(parsed.name);
      setProblemText(parsed.text);
    }
  }, []);
  return (
    <div className="container">
      <CreateApplicationWrapper>
        <TitleWrapper>
          <h1>Tashabbus yuborish uchun unga mos kategoriyani tanlang!</h1>
          <FiX
            onClick={handleClickCancel}
            color="black"
            size={25}
            style={{ cursor: "pointer" }}
          />
        </TitleWrapper>
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          loop={false}
          slidesPerView={5}
          style={{ width: "100%", borderRadius: "15px", marginTop: "20px" }}
        >
          <div className="custom-prev">
            <FiChevronLeft />
          </div>
          <div className="custom-next">
            <FiChevronRight />
          </div>
          {overtures.map((overture) => {
            return (
              <SwiperSlide key={overture.id}>
                <SlideWrapper
                  $active={overture.id === selectedId}
                  onClick={() => {
                    handleID(Number(overture.id));
                  }}
                >
                  <div className="img">
                    <img src={overture.image} alt="" />
                  </div>
                  <p>{overture.name}</p>
                </SlideWrapper>
              </SwiperSlide>
            );
          })}
        </Swiper>
        {isOpen ? (
          <>
            <UrlAndXWrapper>
              <UrlWrapper>
                <FiHome color="gray" size={22} />
                <FiChevronRight color="gray" size={16} />
                <p>{name}</p>
                <FiChevronRight color="gray" size={16} />
                <p>Yangi tashabbus</p>
              </UrlWrapper>
            </UrlAndXWrapper>
            <TextImgWrapper>
              <TextWrapper>
                <TextInputWrapper>
                  <p>
                    Xaritada belgilash{" "}
                    <FaAsterisk
                      color="red"
                      size={8}
                      style={{ verticalAlign: "super" }}
                    />
                  </p>
                  <input type="text" placeholder="" />
                  {isOpenAlert ? <span>Manzilni belgilang!</span> : null}
                </TextInputWrapper>
                <TextInputWrapper>
                  <p>
                    Manzil{" "}
                    <FaAsterisk
                      color="red"
                      size={8}
                      style={{ verticalAlign: "super" }}
                    />
                  </p>
                  <input
                    type="text"
                    placeholder="Manzil..."
                    onChange={(e) => {
                      handleAddress(e.target.value);
                    }}
                  />
                  {isOpenAlert ? <span>Manzilni kiriting!</span> : null}
                </TextInputWrapper>
                <TextInputWrapper>
                  <p>
                    Tashabbus tavsifi{" "}
                    <FaAsterisk
                      color="red"
                      size={8}
                      style={{ verticalAlign: "super" }}
                    />
                  </p>
                  <textarea
                    placeholder="Tavsif..."
                    onChange={(e) => {
                      handleTavsif(e.target.value);
                    }}
                  />
                  {isOpenAlert ? (
                    <span>Tashabbus tavsifini kiriting!</span>
                  ) : null}
                </TextInputWrapper>
              </TextWrapper>
              <ImagesWrapper>
                <p>
                  Surat yuklash (.jpg, .png, .jpeg){" "}
                  <FaAsterisk
                    color="red"
                    size={8}
                    style={{ verticalAlign: "super" }}
                  />
                </p>
                <ImgCardAndOneCardWrapper>
                  <ImgCardsWrapper>
                    {[0, 1, 2, 3].map((i) => (
                      <ImgCard key={i}>
                        {!images[i] ? (
                          <label
                            htmlFor={`upload-${i}`}
                            style={{ cursor: "pointer" }}
                          >
                            <img src="/plusimg.svg" alt="Upload" />
                          </label>
                        ) : (
                          <img src={images[i]!.url} alt="Upload" />
                        )}

                        {images[i] && <span>{images[i]!.name}</span>}

                        {images[i] && (
                          <FiX
                            onClick={() => removeImage(i)}
                            size={20}
                            color="red"
                            style={{ cursor: "pointer" }}
                          />
                        )}

                        <input
                          ref={(el) => {
                            fileInputRefs.current[i] = el;
                          }}
                          id={`upload-${i}`}
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={(e) => handleChange(e, i)}
                        />
                      </ImgCard>
                    ))}
                  </ImgCardsWrapper>

                  <OneImgCard>
                    {lastImage ? <img src={lastImage} alt="" /> : null}
                  </OneImgCard>
                </ImgCardAndOneCardWrapper>
              </ImagesWrapper>
            </TextImgWrapper>
            <CheckButtonWrapper>
              <CheckInputWrapper>
                <input type="checkbox" />
                <p>Foydalanish shartlari bilan tanishdim</p>
              </CheckInputWrapper>
              <button onClick={handleClickSubmit}>Yuborish</button>
            </CheckButtonWrapper>
          </>
        ) : null}
      </CreateApplicationWrapper>
    </div>
  );
};

export default AddOverturePage;
