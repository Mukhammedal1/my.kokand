import styled, { css } from "styled-components";

export const LayoutWrapper = styled.div<{ isHome: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100vh;
  ${({ isHome }) =>
    isHome
      ? css`
          background-image: url("/3386851.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        `
      : css`
          background-image: url("/blueback.jfif");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        `}
`;
