"use client";

import {
  CheckWrapper,
  HeaderWrapper,
  ImgWrapper,
  ModalOverlay,
  NumberTextWrapper,
  OfertaWrapper,
  OnlineControlWrapper,
  ProblemImgWrapper,
  ProblemTitleWrapper,
  ReasonsWrapper,
  ReasonTextWrapper,
  RightButton,
  SlideWrapper,
  StatistikWrapper,
  TextLogoWrapper,
  TextsWrapper,
  TextWrapper,
  TitleLogoWrapper,
} from "./onlineControl.style";
import { FaPlay, FaTelegram } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { FaX } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { problems } from "../../types/types";
import { useRouter } from "next/router";

const OnlineControlPage = () => {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);
  const [selectedId, setSelectedId] = useState(1);
  const [active, setActive] = useState(false);
  const [ofertaText, setOfertaText] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);
  const [ProblemNameAndText, setProblemNameAndText] = useState("");

  const handleID = (id: number) => {
    setSelectedId(id);
    setActive(!active);
  };

  const handleOferta = (text: string) => {
    setOfertaText(text);
    setIsOpen(!isOpen);
    setProblemNameAndText(
      problems.find((p) => p.reasons?.find((reason) => reason === text))?.name +
        "|" +
        text,
    );
  };

  const handleOfertaX = () => {
    // setOfertaText(text);
    setIsOpen(!isOpen);
  };

  const handlePlay = () => {
    setStarted(true);
    videoRef?.current?.play();
  };

  const handleClickX = () => {
    setStarted(false);
    videoRef?.current?.pause();
  };

  const handleClickNext = () => {
    localStorage.setItem(
      "ProblemNameAndText",
      JSON.stringify({
        name: ProblemNameAndText.split("|")[0],
        text: ProblemNameAndText.split("|")[1],
      }),
    );
    router.push("/online-control/create-application")
  };

  return (
    <>
      <div className="container">
        <OnlineControlWrapper>
          <HeaderWrapper>
            <TextWrapper>
              <TitleLogoWrapper>
                <h1>Online Nazorat qanday ishlaydi?</h1>
              </TitleLogoWrapper>
              <TextLogoWrapper>
                <img src="on1.png" alt="" />
                <p>
                  Viloyatimiz hayotini yaxshilashga o'z hissangizni qo'shing
                </p>
              </TextLogoWrapper>
              <TextLogoWrapper>
                <img src="on2.png" alt="" />
                <p>
                  Muammolar haqida xabar bering va ularni tuzatish jarayonini
                  kuzatib boring
                </p>
              </TextLogoWrapper>
              <TextLogoWrapper>
                <img src="on3.png" alt="" />
                <p>So'rovnomalarda va so'rovlarda qatnashing</p>
              </TextLogoWrapper>
            </TextWrapper>
            <ImgWrapper>
              {started ? (
                <button onClick={handleClickX} className="xbutton">
                  <FaX color="#204d85" />
                </button>
              ) : null}
              <video
                ref={videoRef}
                controls={started}
                className={started ? "video-show" : "video-hide"}
              >
                <source src="/video.mp4" type="video/mp4" />
              </video>

              {!started && (
                <div className="video-overlay" onClick={handlePlay}>
                  <img src="/videoRasm.png" alt="" />
                  <button className="play-btn">
                    <FaPlay />
                  </button>
                </div>
              )}
            </ImgWrapper>
          </HeaderWrapper>
          <ProblemTitleWrapper>
            <img src="soroq.png" alt="" />
            <h1>Muammoni tanlang</h1>
          </ProblemTitleWrapper>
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
            {problems.map((problem) => {
              return (
                <SwiperSlide key={problem.id}>
                  <SlideWrapper
                    $active={problem.id === selectedId}
                    onClick={() => {
                      handleID(Number(problem.id));
                    }}
                  >
                    <div className="img">
                      <img src={problem.image} alt="" />
                    </div>
                    <p>{problem.name}</p>
                  </SlideWrapper>
                </SwiperSlide>
              );
            })}
          </Swiper>
          <ReasonsWrapper>
            <ReasonTextWrapper>
              <h2>{problems.find((p) => p.id === selectedId)?.name}</h2>
              <TextsWrapper>
                {problems
                  .find((p) => p.id === selectedId)
                  ?.reasons?.map((reason, i) => (
                    <p
                      onClick={() => {
                        handleOferta(reason);
                      }}
                      key={i}
                    >
                      {reason}
                    </p>
                  ))}
              </TextsWrapper>
              {isOpen ? (
                <ModalOverlay>
                  <OfertaWrapper>
                    <FiX
                      onClick={handleOfertaX}
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        cursor: "pointer",
                      }}
                    />
                    <span>Oferta shartlari</span>
                    <p className="oferta">{ofertaText}</p>
                    <CheckWrapper>
                      <input
                        type="checkbox"
                        checked={isAccepted}
                        onChange={(e) => setIsAccepted(e.target.checked)}
                      />
                      <p>Yuqoridagilar bilan tanishib chiqdim!</p>
                    </CheckWrapper>
                    <button onClick={handleClickNext} disabled={!isAccepted}>
                      Keyingisi
                    </button>
                  </OfertaWrapper>
                </ModalOverlay>
              ) : null}
            </ReasonTextWrapper>
            <img
              src={problems.find((p) => p.id === selectedId)?.reason_image}
              alt=""
            />
          </ReasonsWrapper>
        </OnlineControlWrapper>
      </div>
      <StatistikWrapper>
        <NumberTextWrapper>
          <img src="muammo.png" alt="" />
          <span>1497</span>
          <p>Muammolar</p>
        </NumberTextWrapper>
        <NumberTextWrapper>
          <img src="yak.png" alt="" />
          <span>1430</span>
          <p>Yakunlangan</p>
        </NumberTextWrapper>
        <NumberTextWrapper>
          <img src="user.png" alt="" />
          <span>2841</span>
          <p>Foydalanuvchilar</p>
        </NumberTextWrapper>
        <NumberTextWrapper>
          <img src="jar.png" alt="" />
          <span>8</span>
          <p>Jarayondagilar</p>
        </NumberTextWrapper>
      </StatistikWrapper>
      <img src="strasm.jpg" alt="" />
    </>
  );
};

export default OnlineControlPage;
