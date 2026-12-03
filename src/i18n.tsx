import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export type Language = 'en-US' | 'pt-BR' | 'es'
const key = 'efood-language'
const messages: Record<string, [string, string]> = {
  "DELIVERY • RESTAURANTES • EXPERIÊNCIAS": [
    "DELIVERY • RESTAURANTS • EXPERIENCES",
    "DELIVERY • RESTAURANTES • EXPERIENCIAS"
  ],
  "Seu próximo prato favorito": [
    "Your next favorite dish",
    "Tu próximo plato favorito"
  ],
  "está a poucos cliques": [
    "is just a few clicks away",
    "está a unos pocos clics"
  ],
  "Conheça restaurantes, descubra novos sabores e faça seu pedido sem sair de casa.": [
    "Explore restaurants, discover new flavors and order from home.",
    "Conoce restaurantes, descubre nuevos sabores y pide desde casa."
  ],
  "Voltar à página inicial do efood": [
    "Back to the efood homepage",
    "Volver al inicio de efood"
  ],
  "Uma experiência de delivery com React e TypeScript, com cardápios, carrinho e pedidos simulados integrados à nossa API Django.": [
    "A delivery experience with React and TypeScript, with menus, a cart and simulated orders integrated with our Django API.",
    "Una experiencia de delivery con React y TypeScript, con menús, carrito y pedidos simulados integrados con nuestra API Django."
  ],
  "Tecnologias utilizadas": [
    "Technologies used",
    "Tecnologías utilizadas"
  ],
  "Projeto de portfólio de Herick Gomes.": [
    "Portfolio project by Herick Gomes.",
    "Proyecto de portafolio de Herick Gomes."
  ],
  "Descubra restaurantes": [
    "Discover restaurants",
    "Descubre restaurantes"
  ],
  "Conheça novos sabores e escolha seu próximo prato favorito.": [
    "Discover new flavors and choose your next favorite dish.",
    "Descubre nuevos sabores y elige tu próximo plato favorito."
  ],
  "Explore o cardápio": [
    "Explore the menu",
    "Explora el menú"
  ],
  "Confira os pratos disponíveis e escolha o seu favorito.": [
    "Browse available dishes and choose your favorite.",
    "Consulta los platos disponibles y elige tu favorito."
  ],
  "Destaque da semana": [
    "Featured this week",
    "Destacado de la semana"
  ],
  "Ver restaurante": [
    "View restaurant",
    "Ver restaurante"
  ],
  "Ver restaurante {name}": [
    "View restaurant {name}",
    "Ver restaurante {name}"
  ],
  "Avaliação: {rating} de 5 estrelas": [
    "Rating: {rating} out of 5 stars",
    "Valoración: {rating} de 5 estrellas"
  ],
  "Ver detalhes": [
    "View details",
    "Ver detalles"
  ],
  "Fechar detalhes do produto": [
    "Close product details",
    "Cerrar detalles del producto"
  ],
  "Adicionar ao carrinho": [
    "Add to cart",
    "Añadir al carrito"
  ],
  "Voltar aos restaurantes": [
    "Back to restaurants",
    "Volver a restaurantes"
  ],
  "← Restaurantes": [
    "← Restaurants",
    "← Restaurantes"
  ],
  "← Voltar": [
    "← Back",
    "← Volver"
  ],
  "Efood — página inicial": [
    "Efood — homepage",
    "Efood — inicio"
  ],
  "1 item no carrinho": [
    "1 item in cart",
    "1 artículo en el carrito"
  ],
  "{count} itens no carrinho": [
    "{count} items in cart",
    "{count} artículos en el carrito"
  ],
  "Carrinho": [
    "Cart",
    "Carrito"
  ],
  "Identificação": [
    "Sign in",
    "Identificación"
  ],
  "Entrega": [
    "Delivery",
    "Entrega"
  ],
  "Revisão do pedido": [
    "Order review",
    "Revisión del pedido"
  ],
  "Pedido confirmado": [
    "Order confirmed",
    "Pedido confirmado"
  ],
  "Seu carrinho": [
    "Your cart",
    "Tu carrito"
  ],
  "Carrinho de compras": [
    "Shopping cart",
    "Carrito de compras"
  ],
  "1 item selecionado": [
    "1 item selected",
    "1 artículo seleccionado"
  ],
  "{count} itens selecionados": [
    "{count} items selected",
    "{count} artículos seleccionados"
  ],
  "Fechar carrinho": [
    "Close cart",
    "Cerrar carrito"
  ],
  "Remover {name} do carrinho": [
    "Remove {name} from cart",
    "Eliminar {name} del carrito"
  ],
  "Total do pedido": [
    "Order total",
    "Total del pedido"
  ],
  "Continuar pedido": [
    "Continue order",
    "Continuar pedido"
  ],
  "Seu carrinho está vazio": [
    "Your cart is empty",
    "Tu carrito está vacío"
  ],
  "Explore o cardápio e escolha um prato para começar.": [
    "Explore the menu and choose a dish to get started.",
    "Explora el menú y elige un plato para empezar."
  ],
  "Pedido simulado · total confirmado:": [
    "Simulated order · confirmed total:",
    "Pedido simulado · total confirmado:"
  ],
  "Sua sessão expirou. Entre novamente para continuar.": [
    "Your session has expired. Sign in again to continue.",
    "Tu sesión ha caducado. Inicia sesión de nuevo para continuar."
  ],
  "Não foi possível registrar o pedido. Tente novamente.": [
    "Could not place the order. Try again.",
    "No se pudo registrar el pedido. Inténtalo de nuevo."
  ],
  "Dados de entrega": [
    "Delivery details",
    "Datos de entrega"
  ],
  "Informe um endereço fictício para simular a entrega.": [
    "Enter a fictional Brazilian address to simulate delivery.",
    "Introduce una dirección ficticia de Brasil para simular la entrega."
  ],
  "Nome de quem recebe": [
    "Recipient name",
    "Nombre del destinatario"
  ],
  "Nome completo": [
    "Full name",
    "Nombre completo"
  ],
  "Endereço": [
    "Address",
    "Dirección"
  ],
  "Rua ou avenida": [
    "Street or avenue",
    "Calle o avenida"
  ],
  "Cidade": [
    "City",
    "Ciudad"
  ],
  "CEP": [
    "Brazilian postal code (CEP)",
    "Código postal brasileño (CEP)"
  ],
  "Número": [
    "Street number",
    "Número"
  ],
  "Complemento": [
    "Address line 2",
    "Complemento"
  ],
  "Apartamento, bloco, referência... (opcional)": [
    "Apartment, building, reference... (optional)",
    "Apartamento, bloque, referencia... (opcional)"
  ],
  "Continuar": [
    "Continue",
    "Continuar"
  ],
  "Voltar ao carrinho": [
    "Back to cart",
    "Volver al carrito"
  ],
  "Informe um nome válido": [
    "Enter a valid name",
    "Introduce un nombre válido"
  ],
  "Campo obrigatório": [
    "Required field",
    "Campo obligatorio"
  ],
  "Informe um endereço válido": [
    "Enter a valid address",
    "Introduce una dirección válida"
  ],
  "Informe uma cidade válida": [
    "Enter a valid city",
    "Introduce una ciudad válida"
  ],
  "Informe um CEP válido": [
    "Enter a valid Brazilian postal code",
    "Introduce un código postal brasileño válido"
  ],
  "Use apenas números": [
    "Use numbers only",
    "Usa solo números"
  ],
  "Identificação para pedido simulado": [
    "Sign in for simulated order",
    "Identificación para pedido simulado"
  ],
  "Criar conta de demonstração": [
    "Create demo account",
    "Crear cuenta de prueba"
  ],
  "Entrar na sua conta": [
    "Sign in to your account",
    "Inicia sesión en tu cuenta"
  ],
  "Cadastre um usuário novo neste Efood. Use uma senha exclusiva para testar o pedido.": [
    "Create a new Efood user. Use a unique test password.",
    "Registra un nuevo usuario de Efood. Usa una contraseña exclusiva de prueba."
  ],
  "Entre com um usuário já cadastrado neste Efood. Se é sua primeira visita, escolha Cadastre-se.": [
    "Sign in with an existing Efood account. If this is your first visit, create an account.",
    "Inicia sesión con una cuenta de Efood. Si es tu primera visita, crea una cuenta."
  ],
  "Não foi possível continuar": [
    "Could not continue",
    "No se pudo continuar"
  ],
  "Usuário": [
    "Username",
    "Usuario"
  ],
  "Senha": [
    "Password",
    "Contraseña"
  ],
  "Use pelo menos 10 caracteres. Evite senhas comuns e dados parecidos com seu usuário.": [
    "Use at least 10 characters. Avoid common passwords and information similar to your username.",
    "Usa al menos 10 caracteres. Evita contraseñas comunes y datos similares a tu usuario."
  ],
  "Verificando...": [
    "Checking...",
    "Verificando..."
  ],
  "Criar conta e continuar": [
    "Create account and continue",
    "Crear cuenta y continuar"
  ],
  "Entrar e continuar": [
    "Sign in and continue",
    "Entrar y continuar"
  ],
  "Já tem conta? Entrar": [
    "Already have an account? Sign in",
    "¿Ya tienes cuenta? Entra"
  ],
  "Primeira vez? Cadastre-se": [
    "First visit? Create an account",
    "¿Primera visita? Regístrate"
  ],
  "Não foi possível acessar sua conta. Tente novamente.": [
    "Could not access your account. Try again.",
    "No se pudo acceder a tu cuenta. Inténtalo de nuevo."
  ],
  "Revisão do pedido simulado": [
    "Simulated order review",
    "Revisión del pedido simulado"
  ],
  "Revise seu pedido": [
    "Review your order",
    "Revisa tu pedido"
  ],
  "Esta compra é uma demonstração. Nenhum pagamento será cobrado e nenhuma entrega real será realizada. Não informe dados de cartão.": [
    "This is a demo purchase. No payment will be charged and no real delivery will take place. Do not enter card details.",
    "Esta compra es una demostración. No se cobrará ningún pago ni se realizará una entrega real. No introduzcas datos de tarjeta."
  ],
  "Total estimado": [
    "Estimated total",
    "Total estimado"
  ],
  "A API verifica o preço e a disponibilidade antes de registrar o pedido. O valor final será exibido após a confirmação.": [
    "The API verifies prices and availability before placing your order. The final amount will be shown after confirmation.",
    "La API verifica el precio y la disponibilidad antes de registrar el pedido. El importe final se mostrará tras la confirmación."
  ],
  "Não foi possível concluir o pedido": [
    "Could not complete the order",
    "No se pudo completar el pedido"
  ],
  "Registrando pedido...": [
    "Placing order...",
    "Registrando pedido..."
  ],
  "Confirmar pedido simulado": [
    "Confirm simulated order",
    "Confirmar pedido simulado"
  ],
  "Voltar ao endereço": [
    "Back to address",
    "Volver a la dirección"
  ],
  "Saindo...": [
    "Signing out...",
    "Cerrando sesión..."
  ],
  "Trocar conta": [
    "Switch account",
    "Cambiar cuenta"
  ],
  "Pedido de demonstração confirmado!": [
    "Demo order confirmed!",
    "¡Pedido de prueba confirmado!"
  ],
  "Seu pedido foi registrado pela API Efood. Nenhum valor foi cobrado e nenhuma entrega real será realizada.": [
    "Your order was recorded by the Efood API. No payment was charged and no real delivery will take place.",
    "Tu pedido fue registrado por la API de Efood. No se cobró ningún importe ni se realizará una entrega real."
  ],
  "Número do pedido": [
    "Order number",
    "Número del pedido"
  ],
  "Esta demonstração permite testar o fluxo de compra com segurança.": [
    "This demo lets you safely test the checkout flow.",
    "Esta demostración permite probar el proceso de compra de forma segura."
  ],
  "Voltar ao restaurante": [
    "Back to restaurant",
    "Volver al restaurante"
  ],
  "Carregando restaurantes": [
    "Loading restaurants",
    "Cargando restaurantes"
  ],
  "Estamos preparando as opções disponíveis.": [
    "We're preparing the available options.",
    "Estamos preparando las opciones disponibles."
  ],
  "Algo deu errado": [
    "Something went wrong",
    "Algo salió mal"
  ],
  "Tentar novamente": [
    "Try again",
    "Intentar de nuevo"
  ],
  "Não foi possível carregar os restaurantes. Tente novamente.": [
    "Could not load restaurants. Try again.",
    "No se pudieron cargar los restaurantes. Inténtalo de nuevo."
  ],
  "Restaurante não encontrado.": [
    "Restaurant not found.",
    "Restaurante no encontrado."
  ],
  "Não foi possível carregar este restaurante. Tente novamente.": [
    "Could not load this restaurant. Try again.",
    "No se pudo cargar este restaurante. Inténtalo de nuevo."
  ],
  "Carregando restaurante": [
    "Loading restaurant",
    "Cargando restaurante"
  ],
  "Estamos preparando o cardápio.": [
    "We're preparing the menu.",
    "Estamos preparando el menú."
  ],
  "Não foi possível concluir a solicitação.": [
    "Could not complete the request.",
    "No se pudo completar la solicitud."
  ],
  "A URL da API não está configurada. Defina REACT_APP_EFOOD_API_URL e reinicie o aplicativo.": [
    "The API URL is not configured. Set REACT_APP_EFOOD_API_URL and restart the app.",
    "La URL de la API no está configurada. Define REACT_APP_EFOOD_API_URL y reinicia la aplicación."
  ],
  "Usuário ou senha inválidos. Se ainda não possui conta, escolha Cadastre-se.": [
    "Invalid username or password. If you do not have an account, create one.",
    "Usuario o contraseña incorrectos. Si no tienes cuenta, regístrate."
  ],
  "Entre na sua conta para concluir o pedido.": [
    "Sign in to complete your order.",
    "Inicia sesión para completar el pedido."
  ],
  "Brasileira": [
    "Brazilian",
    "Brasileña"
  ],
  "Pizzaria": [
    "Pizzeria",
    "Pizzería"
  ],
  "Italiana": [
    "Italian",
    "Italiana"
  ],
  "Japonesa": [
    "Japanese",
    "Japonesa"
  ],
  "Chinesa": [
    "Chinese",
    "China"
  ],
  "Portuguesa": [
    "Portuguese",
    "Portuguesa"
  ],
  "Mexicana": [
    "Mexican",
    "Mexicana"
  ],
  "Árabe": [
    "Middle Eastern",
    "Árabe"
  ],
  "Preencher com dados fictícios": [
    "Fill with sample data",
    "Rellenar con datos ficticios"
  ],
  "Delivery de demonstração": [
    "Delivery demo",
    "Delivery de demostración"
  ]
}

type Variables = Record<string, string | number>
export function translate(language: Language, text: string, variables: Variables = {}): string {
    const message = Object.prototype.hasOwnProperty.call(messages, text) ? messages[text] : undefined
    const translated = language === 'pt-BR' || !message ? text : message[language === 'en-US' ? 0 : 1]
    return translated.replace(/\{(\w+)\}/g, (match, name: string) =>
        Object.prototype.hasOwnProperty.call(variables, name) ? String(variables[name]) : match)
}
export function readLanguage(): Language {
    try {
        const saved = localStorage.getItem(key)
        if (saved === 'en-US' || saved === 'pt-BR' || saved === 'es') return saved
    } catch { /* Storage is optional. */ }
    return 'en-US'
}
type Context = { language: Language; setLanguage: (language: Language) => void }
const LanguageContext = createContext<Context>({ language: 'pt-BR', setLanguage: () => undefined })
export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>(readLanguage)
    useEffect(() => {
        document.documentElement.lang = language
        document.title = 'efood | ' + translate(language, 'Delivery de demonstração')
        try { localStorage.setItem(key, language) } catch { /* Storage is optional. */ }
    }, [language])
    return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>
}
export function useLanguage() {
    const { language, setLanguage } = useContext(LanguageContext)
    return {
        language, setLanguage,
        t: (text: string, variables?: Variables) => translate(language, text, variables),
        locale: language === 'es' ? 'es-ES' : language
    }
}
