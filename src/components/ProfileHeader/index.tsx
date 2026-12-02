import LanguageSelector from '../LanguageSelector'
import { useLanguage } from '../../i18n'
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
    const { t } = useLanguage()
    const [cartOpen, setCartOpen] = useState(false)

    const items = useSelector((state: RootState) => state.cart.items)

    const cartLabel =
        items.length === 1
            ? t('1 item no carrinho')
            : t('{count} itens no carrinho', { count: items.length })

    return (
        <>
            <HeaderBar>
                <HeaderContent className="container">
                    <div className="profile-navigation"><Navigation to="/" aria-label={t("Voltar aos restaurantes")}>
                        <DesktopText>{t("← Restaurantes")}</DesktopText>
                        <MobileText aria-hidden="true">{t("← Voltar")}</MobileText>
                    </Navigation><LanguageSelector /></div>

                    <Logo>
                        <Link to="/" aria-label={t("Efood — página inicial")}>
                            <img src={logo} alt="efood" />
                        </Link>
                    </Logo>

                    <Cart
                        type="button"
                        aria-label={cartLabel}
                        onClick={() => setCartOpen(true)}
                    >
                        <DesktopText>{cartLabel}</DesktopText>
                        <MobileText aria-hidden="true">{t('Carrinho')} ({items.length})</MobileText>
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
