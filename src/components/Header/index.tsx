import LanguageSelector from '../LanguageSelector'
import { useLanguage } from '../../i18n'
import { Link } from 'react-router-dom'

import logo from '../../assets/images/logo.svg'

import {
    HeaderBar,
    Logo,
    HeroContent,
    Eyebrow,
    Title,
    Subtitle
} from './styles'

const Header = () => {
    const { t } = useLanguage()
    return (
    <HeaderBar>
        <div className="container">
            <div className="home-language"><LanguageSelector /></div>
            <Logo>
                <Link to="/">
                    <img src={logo} alt="efood" />
                </Link>
            </Logo>

            <HeroContent>
                <Eyebrow>{t("DELIVERY • RESTAURANTES • EXPERIÊNCIAS")}</Eyebrow>

                <Title>
                    {t("Seu próximo prato favorito")}{' '}
                    <br />
                    {t("está a poucos cliques")}
                </Title>

                <Subtitle>
                    {t("Conheça restaurantes, descubra novos sabores e faça seu pedido sem sair de casa.")}
                </Subtitle>
            </HeroContent>
        </div>
    </HeaderBar>
    )
}

export default Header