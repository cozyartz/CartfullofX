import styled from 'styled-components';
import { responsive } from 'ui';

export const Card = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-8px);
    border-color: rgba(100, 255, 218, 0.3);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);

    .btn-primary {
      background: linear-gradient(135deg, #1de9b6 0%, #64ffda 100%);
      transform: translateY(-2px);
    }
  }

  &.featured {
    border-color: rgba(255, 193, 7, 0.5);
    background: rgba(255, 193, 7, 0.05);

    &::before {
      content: '⭐';
      position: absolute;
      top: 1rem;
      left: 1rem;
      z-index: 2;
      font-size: 1.2rem;
    }
  }

  &.good-deal {
    border-color: rgba(255, 87, 34, 0.5);
    background: rgba(255, 87, 34, 0.05);
  }
`;

export const DealBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: linear-gradient(135deg, #ff5722 0%, #ff7043 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
  z-index: 2;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 12px rgba(255, 87, 34, 0.3);
`;

export const StoreBadge = styled.div`
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  color: white;
  padding: 0.4rem 0.8rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0.3rem;

  .icon {
    font-size: 1rem;
  }

  .name {
    ${responsive.xs} {
      display: none;
    }
  }
`;

export const ProductImage = styled.div`
  width: 100%;
  height: 250px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #1a1f2b 0%, #263238 100%);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;

    ${Card}:hover & {
      transform: scale(1.05);
    }
  }

  .placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 4rem;
    color: rgba(255, 255, 255, 0.3);

    ${responsive.xs} {
      font-size: 3rem;
    }
  }
`;

export const ProductInfo = styled.div`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .title {
    font-size: 1.2rem;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.3;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .description {
    color: #b0bec5;
    font-size: 0.9rem;
    line-height: 1.5;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .disclosure {
    margin-top: auto;

    small {
      color: #78909c;
      font-size: 0.75rem;
      line-height: 1.3;
    }
  }
`;

export const CategoryTag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: ${(props) => `linear-gradient(135deg, var(--gradient))`};
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 16px;
  font-size: 0.75rem;
  font-weight: 600;
  align-self: flex-start;

  /* Dynamic gradient based on className */
  &.from-blue-600 {
    background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  }
  &.from-green-600 {
    background: linear-gradient(135deg, #059669 0%, #10b981 100%);
  }
  &.from-orange-600 {
    background: linear-gradient(135deg, #ea580c 0%, #ef4444 100%);
  }
  &.from-yellow-600 {
    background: linear-gradient(135deg, #d97706 0%, #f59e0b 100%);
  }
  &.from-pink-600 {
    background: linear-gradient(135deg, #db2777 0%, #f43f5e 100%);
  }
  &.from-indigo-600 {
    background: linear-gradient(135deg, #4f46e5 0%, #8b5cf6 100%);
  }
`;

export const PriceSection = styled.div`
  .prices {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    margin-bottom: 0.5rem;

    .current-price {
      font-size: 1.5rem;
      font-weight: 700;
      color: #64ffda;
    }

    .original-price {
      font-size: 1rem;
      color: #78909c;
      text-decoration: line-through;
    }
  }

  .expiry {
    font-size: 0.8rem;
    color: #ff7043;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.3rem;
  }
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: 0.8rem;
  margin-top: auto;

  ${responsive.xs} {
    flex-direction: column;
  }

  .btn-primary,
  .btn-secondary {
    padding: 0.8rem 1.2rem;
    border-radius: 8px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    cursor: pointer;
    border: none;
    font-size: 0.9rem;
    position: relative;
    overflow: hidden;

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
    flex: 1;

    .icon {
      transition: transform 0.3s ease;
    }

    &:hover .icon {
      transform: translateX(4px);
    }
  }

  .btn-secondary {
    background: rgba(255, 255, 255, 0.1);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.2);
    min-width: 100px;

    &:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(100, 255, 218, 0.3);
    }
  }
`;
