import styled from 'styled-components';
import { responsive } from 'ui';

export const ShowcaseContainer = styled.section`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;

  ${responsive.xs} {
    padding: 0 1rem;
  }
`;

export const ShowcaseHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;

  h2 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #64ffda 0%, #1de9b6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;

    ${responsive.xs} {
      font-size: 2rem;
    }
  }

  p {
    color: #b0bec5;
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto;

    ${responsive.xs} {
      font-size: 1rem;
    }
  }
`;

export const FilterTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 3rem;
  justify-content: center;

  ${responsive.xs} {
    gap: 0.5rem;
    margin-bottom: 2rem;
  }

  .filter-tab {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.8rem 1.2rem;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 24px;
    color: #b0bec5;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;

    ${responsive.xs} {
      padding: 0.6rem 1rem;
      font-size: 0.9rem;
    }

    .icon {
      font-size: 1rem;
    }

    .name {
      ${responsive.xs} {
        display: none;
      }
    }

    .count {
      background: rgba(255, 255, 255, 0.1);
      padding: 0.2rem 0.5rem;
      border-radius: 12px;
      font-size: 0.75rem;
      min-width: 1.5rem;
      text-align: center;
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
        rgba(100, 255, 218, 0.1),
        transparent
      );
      transition: left 0.5s;
    }

    &:hover {
      border-color: rgba(100, 255, 218, 0.3);
      color: #ffffff;
      transform: translateY(-2px);

      &::before {
        left: 100%;
      }
    }

    &.active {
      background: linear-gradient(
        135deg,
        rgba(100, 255, 218, 0.2) 0%,
        rgba(29, 233, 182, 0.2) 100%
      );
      border-color: #64ffda;
      color: #ffffff;

      .count {
        background: rgba(100, 255, 218, 0.3);
        color: #ffffff;
      }
    }
  }
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;

  ${responsive.md} {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  ${responsive.sm} {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  /* Dynamic column adjustments */
  &.columns-1 {
    grid-template-columns: minmax(320px, 400px);
    justify-content: center;
  }

  &.columns-2 {
    grid-template-columns: repeat(2, minmax(320px, 1fr));

    ${responsive.sm} {
      grid-template-columns: 1fr;
    }
  }

  &.columns-3 {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  }
`;

export const LoadMore = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 3rem;

  .load-more-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 2rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(100, 255, 218, 0.3);
    border-radius: 12px;
    color: #ffffff;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;

    .icon {
      transition: transform 0.3s ease;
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
        rgba(100, 255, 218, 0.1),
        transparent
      );
      transition: left 0.5s;
    }

    &:hover {
      background: rgba(100, 255, 218, 0.1);
      border-color: #64ffda;
      transform: translateY(-2px);

      .icon {
        transform: translateY(4px);
      }

      &::before {
        left: 100%;
      }
    }
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #b0bec5;

  .icon {
    font-size: 4rem;
    margin-bottom: 1rem;
    opacity: 0.6;
  }

  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #ffffff;
  }

  p {
    font-size: 1rem;
    max-width: 400px;
    margin: 0 auto;
    line-height: 1.5;
  }
`;
