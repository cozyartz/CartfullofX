import styled from 'styled-components';
import { responsive } from 'ui';

export const Outer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0a0e13 0%, #151922 50%, #1a1f2b 100%);
  color: #ffffff;

  .section {
    padding: 4rem 0;

    ${responsive.xs} {
      padding: 2rem 0;
    }
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;

    ${responsive.xs} {
      padding: 0 1rem;
    }
  }

  .section-title {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 3rem;
    text-align: center;
    background: linear-gradient(135deg, #64ffda 0%, #1de9b6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;

    ${responsive.xs} {
      font-size: 2rem;
      margin-bottom: 2rem;
    }
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 3rem;

    ${responsive.xs} {
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 2rem;
    }
  }

  .view-all {
    color: #64ffda;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.2s ease;

    &:hover {
      color: #1de9b6;
      transform: translateX(4px);
    }
  }
`;

export const Hero = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 2rem 0;
  background: radial-gradient(ellipse at center, #1a1f2b 0%, #0a0e13 70%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><defs><radialGradient id="a"><stop offset="0%" stop-color="%2364ffda" stop-opacity=".05"/><stop offset="100%" stop-color="%2364ffda" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="200" r="300" fill="url(%23a)"/><circle cx="800" cy="800" r="400" fill="url(%23a)"/></svg>');
    pointer-events: none;
  }

  .hero-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    position: relative;
    z-index: 1;

    ${responsive.sm} {
      grid-template-columns: 1fr;
      gap: 2rem;
      text-align: center;
      padding: 0 1rem;
    }
  }

  .hero-text {
    h1 {
      font-size: 4rem;
      font-weight: 900;
      margin-bottom: 1.5rem;
      line-height: 1.1;

      .highlight {
        background: linear-gradient(
          135deg,
          #64ffda 0%,
          #1de9b6 50%,
          #00bcd4 100%
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-shadow: 0 0 30px rgba(100, 255, 218, 0.3);
      }

      ${responsive.sm} {
        font-size: 3rem;
      }

      ${responsive.xs} {
        font-size: 2.5rem;
      }
    }

    .tagline {
      font-size: 1.5rem;
      font-weight: 600;
      color: #b0bec5;
      margin-bottom: 1rem;

      ${responsive.xs} {
        font-size: 1.2rem;
      }
    }

    .description {
      font-size: 1.1rem;
      color: #78909c;
      line-height: 1.6;
      margin-bottom: 2.5rem;

      ${responsive.xs} {
        font-size: 1rem;
      }
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;

      ${responsive.xs} {
        flex-direction: column;
      }

      .btn-primary,
      .btn-secondary {
        padding: 1rem 2rem;
        border-radius: 12px;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.3s ease;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;

        ${responsive.xs} {
          padding: 0.8rem 1.5rem;
        }

        &::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.1),
            transparent
          );
          transition: left 0.5s;
        }

        &:hover::before {
          left: 100%;
        }
      }

      .btn-primary {
        background: linear-gradient(135deg, #64ffda 0%, #1de9b6 100%);
        color: #0a0e13;

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(100, 255, 218, 0.3);
        }
      }

      .btn-secondary {
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
        border: 1px solid rgba(100, 255, 218, 0.3);

        &:hover {
          background: rgba(100, 255, 218, 0.1);
          border-color: #64ffda;
          transform: translateY(-2px);
        }
      }
    }
  }

  .hero-visual {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;

    ${responsive.sm} {
      order: -1;
    }
  }

  .floating-emoji {
    position: relative;
    width: 300px;
    height: 300px;

    span {
      position: absolute;
      font-size: 3rem;
      animation: float 6s ease-in-out infinite;

      &:nth-child(1) {
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        animation-delay: 0s;
      }

      &:nth-child(2) {
        top: 20%;
        right: 20%;
        animation-delay: 1.2s;
      }

      &:nth-child(3) {
        bottom: 30%;
        left: 10%;
        animation-delay: 2.4s;
      }

      &:nth-child(4) {
        top: 10%;
        left: 30%;
        animation-delay: 3.6s;
      }

      &:nth-child(5) {
        bottom: 20%;
        right: 30%;
        animation-delay: 4.8s;
      }
    }
  }

  @keyframes float {
    0%,
    100% {
      transform: translateY(0px) rotate(0deg);
    }
    25% {
      transform: translateY(-10px) rotate(5deg);
    }
    50% {
      transform: translateY(0px) rotate(0deg);
    }
    75% {
      transform: translateY(10px) rotate(-5deg);
    }
  }
`;

export const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;

  ${responsive.xs} {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .category-card {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 16px;
    padding: 2rem;
    transition: all 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.1);
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(
        135deg,
        rgba(100, 255, 218, 0.1) 0%,
        rgba(29, 233, 182, 0.1) 100%
      );
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    &:hover {
      transform: translateY(-8px);
      border-color: rgba(100, 255, 218, 0.3);

      &::before {
        opacity: 1;
      }
    }

    a {
      text-decoration: none;
      color: inherit;
      display: flex;
      flex-direction: column;
      height: 100%;
      position: relative;
      z-index: 1;
    }

    .emoji {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    h3 {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      color: #ffffff;
    }

    p {
      color: #b0bec5;
      line-height: 1.5;
      flex: 1;
    }

    .arrow {
      font-size: 1.5rem;
      color: #64ffda;
      margin-top: 1rem;
      align-self: flex-end;
      transition: transform 0.3s ease;
    }

    &:hover .arrow {
      transform: translateX(8px);
    }
  }
`;

export const RecentPosts = styled.div`
  .placeholder-posts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;

    ${responsive.xs} {
      grid-template-columns: 1fr;
      gap: 1rem;
    }
  }

  .post-card {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;

    &.featured {
      border: 2px solid rgba(100, 255, 218, 0.5);
      background: rgba(100, 255, 218, 0.05);
      position: relative;

      &::before {
        content: '⭐';
        position: absolute;
        top: 1rem;
        right: 1rem;
        font-size: 1.2rem;
        z-index: 1;
      }
    }

    &:hover {
      transform: translateY(-4px);
      border-color: rgba(100, 255, 218, 0.3);
      background: rgba(255, 255, 255, 0.08);

      &.featured {
        border-color: rgba(100, 255, 218, 0.7);
        background: rgba(100, 255, 218, 0.1);
      }
    }

    .post-image {
      height: 200px;
      background: linear-gradient(135deg, #1a1f2b 0%, #263238 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 4rem;

      ${responsive.xs} {
        height: 150px;
        font-size: 3rem;
      }
    }

    .post-content {
      padding: 1.5rem;

      .category {
        display: inline-block;
        background: rgba(100, 255, 218, 0.2);
        color: #64ffda;
        padding: 0.3rem 0.8rem;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
        margin-bottom: 1rem;
      }

      h3 {
        font-size: 1.2rem;
        font-weight: 700;
        margin-bottom: 0.8rem;
        color: #ffffff;
        line-height: 1.3;
      }

      p {
        color: #b0bec5;
        line-height: 1.5;
        margin-bottom: 1rem;
      }

      .meta {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.9rem;
        color: #78909c;

        span {
          &:nth-child(even) {
            opacity: 0.5;
          }
        }
      }

      .read-more {
        margin-top: 1rem;

        .read-link {
          color: #64ffda;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
          transition: all 0.3s ease;

          &:hover {
            color: #1de9b6;
            text-decoration: underline;
          }
        }
      }
    }
  }
`;

export const Newsletter = styled.section`
  background: linear-gradient(
    135deg,
    rgba(100, 255, 218, 0.1) 0%,
    rgba(29, 233, 182, 0.1) 100%
  );
  border-top: 1px solid rgba(100, 255, 218, 0.2);
  padding: 4rem 0;

  .newsletter-content {
    text-align: center;
    max-width: 600px;
    margin: 0 auto;

    h2 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
      color: #ffffff;

      ${responsive.xs} {
        font-size: 2rem;
      }
    }

    p {
      color: #b0bec5;
      font-size: 1.1rem;
      margin-bottom: 2rem;
    }

    .newsletter-form {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;

      ${responsive.xs} {
        flex-direction: column;
      }

      input {
        flex: 1;
        padding: 1rem 1.5rem;
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
        font-size: 1rem;

        &::placeholder {
          color: #78909c;
        }

        &:focus {
          outline: none;
          border-color: #64ffda;
          background: rgba(255, 255, 255, 0.15);
        }
      }

      button {
        padding: 1rem 2rem;
        background: linear-gradient(135deg, #64ffda 0%, #1de9b6 100%);
        color: #0a0e13;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(100, 255, 218, 0.3);
        }
      }
    }

    .newsletter-note {
      font-size: 0.9rem;
      color: #78909c;
      font-style: italic;
    }
  }
`;
