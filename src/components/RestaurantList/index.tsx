import { useLanguage } from '../../i18n'
import Restaurant from '../../models/Restaurant'
import RestaurantCard from '../RestaurantCard'

import {
    List,
    Section,
    SectionHeader,
    SectionTitle,
    SectionSubtitle
} from './styles'

type Props = {
    restaurants: Restaurant[]
}

const RestaurantList = ({ restaurants }: Props) => {
    const { t } = useLanguage()
    return (
    <Section>
        <div className="container">
            <SectionHeader>
                <SectionTitle>{t("Descubra restaurantes")}</SectionTitle>

                <SectionSubtitle>
                    {t("Conheça novos sabores e escolha seu próximo prato favorito.")}
                </SectionSubtitle>
            </SectionHeader>

            <List>
                {restaurants.map((restaurant) => (
                    <li key={restaurant.id}>
                        <RestaurantCard
                            id={restaurant.id}
                            title={restaurant.titulo}
                            description={restaurant.descricao}
                            image={restaurant.capa}
                            category={restaurant.tipo}
                            rating={restaurant.avaliacao}
                            featured={restaurant.destacado}
                        />
                    </li>
                ))}
            </List>
        </div>
    </Section>
    )
}

export default RestaurantList