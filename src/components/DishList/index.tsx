import { useLanguage } from '../../i18n'
import Dish from '../../models/Dish'
import DishCard from '../DishCard'

import {
    List,
    Section,
    SectionHeader,
    SectionSubtitle,
    SectionTitle
} from './styles'

type Props = {
    dishes: Dish[]
}

const DishList = ({ dishes }: Props) => {
    const { t } = useLanguage()
    return (
    <Section>
        <div className="container">
            <SectionHeader>
                <SectionTitle>{t("Explore o cardápio")}</SectionTitle>

                <SectionSubtitle>
                    {t("Confira os pratos disponíveis e escolha o seu favorito.")}
                </SectionSubtitle>
            </SectionHeader>

            <List>
                {dishes.map((dish) => (
                    <li key={dish.id}>
                        <DishCard
                            id={dish.id}
                            name={dish.nome}
                            description={dish.descricao}
                            image={dish.foto}
                            price={dish.preco}
                            portion={dish.porcao}
                        />
                    </li>
                ))}
            </List>
        </div>
    </Section>
    )
}

export default DishList