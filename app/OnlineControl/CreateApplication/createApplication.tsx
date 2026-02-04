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
  TextImgWrapper,
  TextInputWrapper,
  TextWrapper,
  TitleWrapper,
  UrlAndXWrapper,
  UrlWrapper,
} from "./createApplication.style";
import { FaAsterisk, FaHome } from "react-icons/fa";
import { FaChevronRight, FaX } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/router";

const CreateApplicationPage = () => {
  const router = useRouter();
  const [problemName, setProblemName] = useState("");
  const [problemText, setProblemText] = useState("");
  const [images, setImages] = useState<
    ({ url: string; name: string } | undefined)[]
  >(Array(4).fill(undefined));

  const [lastImage, setLastImage] = useState<string | null>(null);

  const [fileName, setFileName] = useState<string>("");
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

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

    setLastImage(imageUrl); // oxirgi rasm
  };

  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages[index] = undefined;
    setImages(newImages);

    // inputni tozalash
    if (fileInputRefs.current[index]) {
      fileInputRefs.current[index]!.value = "";
    }

    // oxirgi rasmni yangilash
    const last = newImages.filter(Boolean).slice(-1)[0];
    setLastImage(last ? last.url : null);
  };

  const handleClickSubmit = () => {
    toast.success("Arizangiz muvaffaviyatli yuborildi");
  };

  const handleClickCancel = () => {
    router.push("/online-control");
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
          <h1>Muammo haqida xabar berish</h1>
          <FiX onClick={handleClickCancel} color="black" size={25} style={{cursor:"pointer"}} />
        </TitleWrapper>
        <UrlAndXWrapper>
          <UrlWrapper>
            <FiHome color="gray" size={22} />
            <FiChevronRight color="gray" size={16} />
            <p>{problemName}</p>
            <FiChevronRight color="gray" size={16} />
            <p>{problemText}</p>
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
              <input type="text" placeholder="Manzil..." />
            </TextInputWrapper>
            <TextInputWrapper>
              <p>
                Muammoning tavsifi{" "}
                <FaAsterisk
                  color="red"
                  size={8}
                  style={{ verticalAlign: "super" }}
                />
              </p>
              <textarea placeholder="Tavsif..." />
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
            <p>
              Men tomonimdan yuborilgan malumot saytda ko'rsatilishiga roziman
            </p>
          </CheckInputWrapper>
          <CheckInputWrapper>
            <input type="checkbox" />
            <p>Foydalanish shartlari bilan tanishdim</p>
          </CheckInputWrapper>
          <button onClick={handleClickSubmit}>Yuborish</button>
        </CheckButtonWrapper>
      </CreateApplicationWrapper>
    </div>
  );
};

export default CreateApplicationPage;
