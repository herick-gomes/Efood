import { useLanguage } from '../../i18n'
import {
    Card,
    CardContent,
    CardHeader,
    Description,
    Infos,
    Rating,
    RestaurantImage,
    Tag,
    Title,
    ViewButton
} from './styles'
import { categoryLabel } from '../../utils/categoryLabel'

type Props = {
    id: number
    title: string
    description: string
    image: string
    category: string
    rating: number
    featured?: boolean
}

const RestaurantCard = ({
    id,
    title,
    description,
    image,
    category,
    rating,
    featured = false
}: Props) => {
    const { t, locale } = useLanguage()
    return (
    <Card
        to={`/perfil/${id}`}
        aria-label={t("Ver restaurante {name}", { name: title })}
    >
        <RestaurantImage src={image} alt={title} />

        <Infos>
            {featured && <Tag>{t("Destaque da semana")}</Tag>}
            <Tag>{t(categoryLabel(category))}</Tag>
        </Infos>

        <CardContent>
            <CardHeader>
                <Title>{title}</Title>

                {rating > 0 && (
                    <Rating aria-label={t("Avaliação: {rating} de 5 estrelas", { rating })}>
                        <span>{rating.toLocaleString(locale)}</span>
                        <span aria-hidden="true">★</span>
                    </Rating>
                )}
            </CardHeader>

            <Description>{description}</Description>

            <ViewButton>{t("Ver restaurante")}</ViewButton>
        </CardContent>
    </Card>
    )
}

export default RestaurantCard