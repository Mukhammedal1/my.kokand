import { FiArrowRight, FiX } from "react-icons/fi";
import {
  ButtonWrapper,
  HeaderWrapper,
  HomePageWrapper,
  ImgWrapper,
  LeftButton,
  ModalOverLay,
  OneSectionWrapper,
  ProjectAboutWrapper,
  RightButton,
  SectionWrapper,
  TashabbusWrapper,
  TextLogoWrapper,
  TextWrapper,
  TitleLogoWrapper,
  TitleWrapper,
} from "./home.style";
import { FaCheckCircle, FaTelegram } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

const HomePage = () => {
  const router = useRouter();
  const { message } = router.query;
  const [number, setNumber] = useState(Number(message) | 1);
  const [modal, setModal] = useState(false);

  useEffect(() => {
    if (message) setNumber(Number(message));
  }, [message]);

  const handleAboutProject = () => {
    setModal(true);
  };

  const handleX = () => {
    setModal(false);
  };

  const handleTelegram = () => {
    window.open("https://t.me/Mukhammed_Ali2002");
  };

  const handleClickNumber = (num: number) => {
    setNumber(num);
    router.push("/");
  };
  return (
    <div className="container">
      <HomePageWrapper>
        {number === 1 ? (
          <HeaderWrapper key={number}>
            <TextWrapper>
              <h1>Mening Qo'qonim</h1>
              <p>
                - Farg'ona viloyati davlat idoralari hamda aholi o'rtasida
                bevosita muloqot o'rnatish uchun mahsus platforma!
              </p>
              <p>
                - Ushbu platforma davlat idoralari faoliyatini raqamlashtirish
                bilan bir qatorda, aholi uchun yagona oyna tamoilida interfaol
                xizmatlarni ko'rsatishning zamonaviy yechimi hisoblanadi!
              </p>
              <ButtonWrapper>
                <LeftButton onClick={handleAboutProject}>
                  <p>Loyiha haqida</p>
                  <FiArrowRight size={22} color="white" />
                </LeftButton>
                <RightButton onClick={handleTelegram}>
                  <p>Savol yo'llash</p>
                  <div className="icon">
                    <FaTelegram color="white" size={22} />
                  </div>
                </RightButton>
              </ButtonWrapper>
            </TextWrapper>
            <ImgWrapper>
              <img src="onepage.png" alt="" />
            </ImgWrapper>
          </HeaderWrapper>
        ) : number === 2 ? (
          <HeaderWrapper key={number}>
            <TextWrapper>
              <TitleLogoWrapper>
                <img src="nazorat.png" alt="" />
                <h1>Online Nazorat</h1>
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
              <ButtonWrapper>
                <LeftButton>
                  <p>Muammo haqida xabar bering</p>
                  <FiArrowRight size={22} color="white" />
                </LeftButton>
                <RightButton>
                  <p>Savol yo'llash</p>
                  <div className="icon">
                    <FaTelegram color="white" size={22} />
                  </div>
                </RightButton>
              </ButtonWrapper>
            </TextWrapper>
            <ImgWrapper>
              <img src="h.webp" alt="" />
            </ImgWrapper>
          </HeaderWrapper>
        ) : number == 3 ? (
          <HeaderWrapper key={number}>
            <TextWrapper>
              <TashabbusWrapper>
                <img src="tashabbus.png" alt="" />
                <h1>Tashabbus va muhokamalar</h1>
              </TashabbusWrapper>
              <p>
                Endi sizda muammolarni davlat idoralariga taklif sifatida
                kiritish va yechimi topilishi kerak bo'lgan muammolar yuzasidan
                muhokamalarda bevosita qatnashish imkoniyati mavjud! Viloyatimiz
                hayotida faol fuqaro sifatida o'z pozitsangizni bildiring!
              </p>
              <ButtonWrapper>
                <LeftButton>
                  <p>Tashabbus qo'shish</p>
                  <FiArrowRight size={22} color="white" />
                </LeftButton>
                <RightButton onClick={handleTelegram}>
                  <p>Savol yo'llash</p>
                  <div className="icon">
                    <FaTelegram color="white" size={22} />
                  </div>
                </RightButton>
              </ButtonWrapper>
            </TextWrapper>
            <ImgWrapper>
              <img src="ts.png" alt="" />
            </ImgWrapper>
          </HeaderWrapper>
        ) : number == 4 ? (
          <HeaderWrapper key={number}>
            <TextWrapper>
              <TashabbusWrapper>
                <img src="murojat.png" alt="" />
                <h1>Interfaol murojaat</h1>
              </TashabbusWrapper>
              <p>
                Sizning murojaatingiz tegishliligi bo'yicha tegishli
                tashkilotlarning mas'ul ijrochilari tomonidan nazoratga olinadi
                va ko'rib chiqiladi.
              </p>
              <ButtonWrapper>
                <LeftButton>
                  <p>Murojaat yuborish</p>
                  <FiArrowRight size={22} color="white" />
                </LeftButton>
                <RightButton>
                  <p>Savol yo'llash</p>
                  <div className="icon">
                    <FaTelegram color="white" size={22} />
                  </div>
                </RightButton>
              </ButtonWrapper>
            </TextWrapper>
            <ImgWrapper>
              <img src="mr.png" alt="" />
            </ImgWrapper>
          </HeaderWrapper>
        ) : (
          <HeaderWrapper key={number}>
            <TextWrapper>
              <TashabbusWrapper>
                <img src="murojat.png" alt="" />
                <h1>So'rovnomalar</h1>
              </TashabbusWrapper>
              <p id="mr">Sizning fikringiz muhim!</p>
              <p>
                Viloyatimiz aholisining ijtimoiy hayotini yanada yaxshilashda
                faol ishtirok eting! Davlat idoralari tomonidan e'lon qilingan
                so'rovnomalarda qatnashing !
              </p>
              <ButtonWrapper>
                <LeftButton>
                  <p>So'rovnomada qatnashing</p>
                  <FiArrowRight size={22} color="white" />
                </LeftButton>
                <RightButton>
                  <p>Savol yo'llash</p>
                  <div className="icon">
                    <FaTelegram color="white" size={22} />
                  </div>
                </RightButton>
              </ButtonWrapper>
            </TextWrapper>
            <ImgWrapper>
              <img src="sr.svg" alt="" />
            </ImgWrapper>
          </HeaderWrapper>
        )}
        <SectionWrapper>
          <OneSectionWrapper onClick={() => handleClickNumber(2)}>
            <img src="nazorat.png" alt="" />
            <p>Online nazorat</p>
          </OneSectionWrapper>
          <OneSectionWrapper onClick={() => handleClickNumber(3)}>
            <img src="tashabbus.png" alt="" />
            <p>Tashabbus va muhokamalar</p>
          </OneSectionWrapper>
          <OneSectionWrapper onClick={() => handleClickNumber(4)}>
            <img src="murojat.png" alt="" />
            <p>Interfaol murojaat</p>
          </OneSectionWrapper>
          <OneSectionWrapper onClick={() => handleClickNumber(5)}>
            <img src="sorovnoma.jpg" alt="" />
            <p>So'rovnomalar</p>
          </OneSectionWrapper>
        </SectionWrapper>
        {modal ? (
          <ModalOverLay>
            <ProjectAboutWrapper>
              <TitleWrapper>
                <h1>Loyiha haqida!</h1>
                <FiX
                  onClick={handleX}
                  size={25}
                  style={{ cursor: "pointer" }}
                />
              </TitleWrapper>
              <span>Mening Qo'qonim</span>
              <p>
                - My.Kokand platformasi Farg'ona viloyat hokimligi tashabbusi
                bilan ishlab chiqilgan bo'lib, muammolar, kamchiliklar va turli
                ommaviy bo'lgan masalalarni davlat idoralari hamda fuqarolar
                o'rtasida tezkorlik bilan hal etishga xizmat qiladi. Ushbu
                platformani yaratishda zamonaviy dasturlash tillaridan
                foydalanilgan, platformaning maqsadi yagona oyna tamoili asosida
                aholiga interfaol xizmatlarni ko'rsatish, hamda sun'iy intelekt
                yordamida tahlillar olib borish, yuzaga kelishi mumkin bo'lgan
                muammolarni atroflicha o'rganish imkoniyatini beradi.
              </p>
              <p>
                - My.Kokand dasturiy ta'minoti 8 dan ortiq turli sohalarni
                umumlashtirgan bo'lib, 4 ta asosiy modullarga bo'linadi.
              </p>
              <span>1. Onlayn nazorat</span>
              <p>
                Aholi tashabbusi bilan viloyatdagi muammolarni davlat
                idoralariga yuborish va jarayonni kuzatib, sifatli natijani
                qabul qilib olish uchun yaratilgan dasturiy ta'minot.
              </p>
              <span>2. Tashabbus va muhokamalar</span>
              <p>
                Aholi tomonidan tashabbus bildirilgan masalalarni davlat
                idoralari tomonidan ko'rib chiqish hamda omma o'rtasida ovoz
                yig'ish yo'li bilan tasdiqlash jarayonlarini avtomatlashtirish
                uchun yaratilgan maxsus dasturiy ta'minot.
              </p>
              <span>3. So'rovnomalar</span>
              <p>
                Davlat idoralari tomonidan aholi o'rtasida turli ijtimoiy
                so'rovnomalar o'tkazish va tahlil qilish, tahlil natijalariga
                ko'ra ushbu davlat idorasidagi turli faoliyatlarni xalq
                manfaatiga mos ravishda olib borishga xizmat qiluvchi dasturiy
                ta'minot.
              </p>
              <span>4. Interfaol murojaat</span>
              <p>
                Jismoniy va yuridik shaxslarning davlat idoralariga bo'lgan
                murojaatlari elektron hamda interfaol ko'rinishda joriy etish
                uchun maxsus dasturiy ta'minot
              </p>
            </ProjectAboutWrapper>
          </ModalOverLay>
        ) : null}
      </HomePageWrapper>
    </div>
  );
};

export default HomePage;
