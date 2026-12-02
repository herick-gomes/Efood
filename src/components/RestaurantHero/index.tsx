import { useLanguage } from '../../i18n'
import {
    Hero,
    Overlay,
    Category,
    RestaurantName,
    RestaurantInfo
} from './styles'
import { categoryLabel } from '../../utils/categoryLabel'

type Props = {
    category: string
    name: string
    image: string
}

const RestaurantHero = ({ category, name, image }: Props) => {
    const { t } = useLanguage()
    return (
    <Hero image={image}>
        <Overlay>
            <div className="container">
                <RestaurantInfo>
                    <Category>{t(categoryLabel(category))}</Category>

                    <RestaurantName>{name}</RestaurantName>
                </RestaurantInfo>
            </div>
        </Overlay>
    </Hero>
    )
}

export default RestaurantHero