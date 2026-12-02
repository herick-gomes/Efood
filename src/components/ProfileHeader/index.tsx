import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

import logo from '../../assets/images/logo.svg'
import { RootState } from '../../store'
import CartComponent from '../Cart'

import {
    Cart,
    DesktopText,
    HeaderBar,
    HeaderContent,
    Logo,
    MobileText,
    Navigation
} from './styles'

const ProfileHeader = () => {
    const [cartOpen, setCartOpen] = useState(false)

    const items = useSelector((state: RootState) => state.cart.items)

    const cartLabel =
        items.length === 1
            ? '1 item no carrinho'
            : items.length + ' itens no carrinho'

    return (
        <>
            <HeaderBar>
                <HeaderContent className="container">
                    <Navigation to="/" aria-label="Voltar aos restaurantes">
                        <DesktopText>← Restaurantes</DesktopText>
                        <MobileText aria-hidden="true">← Voltar</MobileText>
                    </Navigation>

                    <Logo>
                        <Link to="/" aria-label="Efood — página inicial">
                            <img src={logo} alt="efood" />
                        </Link>
                    </Logo>

                    <Cart
                        type="button"
                        aria-label={cartLabel}
                        onClick={() => setCartOpen(true)}
                    >
                        <DesktopText>{cartLabel}</DesktopText>
                        <MobileText aria-hidden="true">Carrinho ({items.length})</MobileText>
                    </Cart>
                </HeaderContent>
            </HeaderBar>

            <CartComponent
                isOpen={cartOpen}
                onClose={() => setCartOpen(false)}
            />
        </>
    )
}

export default ProfileHeader
