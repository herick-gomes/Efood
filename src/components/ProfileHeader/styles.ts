import styled from 'styled-components'
import { Link } from 'react-router-dom'

import fundoHeader from '../../assets/images/fundo-header.png'
import { cores } from '../../styles'

export const HeaderBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 300;
  height: 72px;

  box-shadow: 0 4px 18px rgba(70, 35, 25, 0.06);

  background-color: ${cores.salmaoClaro};

  background-image:
    linear-gradient(
      180deg,
      rgba(255, 240, 230, 0.86),
      rgba(255, 248, 242, 0.96)
    ),
    url(${fundoHeader});

  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  border-bottom: 1px solid rgba(230, 103, 103, 0.12);

  @media (max-width: 640px) {
    height: 80px;
  }
`

export const HeaderContent = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  column-gap: 16px;
  .profile-navigation { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; min-width: 0; }
  @media(max-width: 640px) { .profile-navigation { flex-direction: column; align-items: flex-start; gap: 4px; } }
  height: 100%;

  @media (max-width: 640px) {
    column-gap: 8px;
  }
`

export const Navigation = styled(Link)`
  display: inline-flex;
  align-items: center;

  color: ${cores.salmaoEscuro};

  font-size: 15px;
  font-weight: 700;

  transition:
    color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    color: ${cores.salmao};

    transform: translateX(-3px);
  }

  justify-self: start;

  &:focus-visible {
    outline: 2px solid ${cores.salmaoEscuro};
    outline-offset: 4px;
  }

  @media (max-width: 640px) {
    font-size: 13px;
  }

  @media (max-width: 360px) {
    font-size: 12px;
  }
`

export const Logo = styled.div`
  width: 112px;
  justify-self: center;

  a {
    display: block;

    transition: transform 0.2s ease;
  }

  a:hover {
    transform: scale(1.04);
  }

  img {
    display: block;

    width: 100%;
  }

  @media (max-width: 640px) {
    width: 76px;
  }
`

export const Cart = styled.button`
  justify-self: end;
  min-height: 42px;

  padding: 0 18px;

  border: 1px solid rgba(230, 103, 103, 0.28);
  border-radius: 10px;

  background-color: rgba(255, 255, 255, 0.7);
  color: ${cores.salmaoEscuro};

  font-size: 14px;
  font-weight: 700;

  white-space: nowrap;

  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background-color: ${cores.salmao};
    border-color: ${cores.salmao};
    color: ${cores.branca};

    transform: translateY(-1px);
  }

  @media (max-width: 640px) {
    min-height: 38px;
    padding: 0 9px;
    font-size: 12px;
  }

  @media (max-width: 360px) {
    padding: 0 10px;

    font-size: 12px;
  }
`
export const DesktopText = styled.span`
  @media (max-width: 640px) {
    display: none;
  }
`

export const MobileText = styled.span`
  display: none;

  @media (max-width: 640px) {
    display: inline;
  }
`
