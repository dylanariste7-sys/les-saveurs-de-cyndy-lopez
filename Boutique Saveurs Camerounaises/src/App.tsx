import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Clock3,
  Heart,
  Home,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Truck,
  X,
} from 'lucide-react'

type Product = {
  id: number
  name: string
  category: string
  description: string
  image: string
  tag?: string
  detail: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Okok séché',
    category: 'Feuilles',
    description: 'Feuilles traditionnelles soigneusement triées et séchées.',
    image: '/products/okok-pack.jpeg',
    tag: 'Best-seller',
    detail: '100% naturel · Sachet de 1 kg',
  },
  {
    id: 2,
    name: 'Farine de niébé',
    category: 'Farines',
    description: 'Une farine fine de haricot œil noir, idéale pour le koki.',
    image: '/products/farine-niebe.jpeg',
    tag: 'Nouveau',
    detail: '100% naturel · Sachet de 500 g',
  },
  {
    id: 3,
    name: 'Pulpe de noix de palme',
    category: 'Condiments',
    description: 'La base authentique pour une sauce graine généreuse.',
    image: '/products/pulpe-noix.jpeg',
    detail: 'Goût authentique · Prêt à cuisiner',
  },
  {
    id: 4,
    name: 'Bitter kola',
    category: 'Spécialités',
    description: 'Noix de kola amère sélectionnées avec soin au Cameroun.',
    image: '/products/bitter-kola.jpeg',
    detail: 'Origine Cameroun · Sachet de 100 g',
  },
  {
    id: 5,
    name: "Pâte d'arachide",
    category: 'Condiments',
    description: 'Arachides moulues, onctueuses et sans ajout superflu.',
    image: '/products/pate-arachide.jpeg',
    detail: 'Pur arachide · Pot de 1 kg',
  },
  {
    id: 6,
    name: 'Mitumba',
    category: 'Féculents',
    description: 'Spécialité de manioc fermenté, disponible en deux variantes.',
    image: '/products/mitumba.jpeg',
    detail: 'Pimenté ou non pimenté',
  },
]

const categories = [
  { name: 'Feuilles', image: '/products/okok-sec.jpeg', tone: 'bg-[#e5f1dd]' },
  { name: 'Farines', image: '/products/farine-niebe.jpeg', tone: 'bg-[#fff1c7]' },
  { name: 'Condiments', image: '/products/pulpe-noix.jpeg', tone: 'bg-[#fae1ca]' },
  { name: 'Spécialités', image: '/products/bitter-kola.jpeg', tone: 'bg-[#f2e4d4]' },
]

const countries = [
  'France',
  'Belgique',
  'Allemagne',
  'Italie',
  'Espagne',
  'Pays-Bas',
  'Luxembourg',
  'Suisse',
  'Autre pays européen',
]

type Screen = 'home' | 'catalogue' | 'cart' | 'profile'

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`grid h-11 w-11 place-items-center rounded-full border ${
          light ? 'border-white/25 bg-white/10' : 'border-[#d6a71f]/25 bg-[#fff8df]'
        }`}
      >
        <Leaf className={light ? 'text-[#f5c431]' : 'text-[#176437]'} size={21} strokeWidth={2.4} />
      </div>
      <div className="leading-none">
        <span className={`block text-[9px] font-bold tracking-[0.24em] ${light ? 'text-white/60' : 'text-[#9a6d14]'}`}>
          LES SAVEURS DE
        </span>
        <span className={`brand-serif text-[21px] font-bold ${light ? 'text-white' : 'text-[#123d28]'}`}>
          Cyndy Lopeze
        </span>
      </div>
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [cart, setCart] = useState<Record<number, number>>({})
  const [category, setCategory] = useState('Tous')
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const [notice, setNotice] = useState('')

  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  const cartProducts = products.filter((product) => cart[product.id])
  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === 'Tous' || product.category === category) &&
          product.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [category, search],
  )

  const addToCart = (id: number) => {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }))
    setNotice('Produit ajouté à votre liste')
    window.setTimeout(() => setNotice(''), 1800)
  }

  const changeQuantity = (id: number, amount: number) => {
    setCart((current) => {
      const quantity = (current[id] || 0) + amount
      if (quantity <= 0) {
        const next = { ...current }
        delete next[id]
        return next
      }
      return { ...current, [id]: quantity }
    })
  }

  const navigate = (next: Screen) => {
    setScreen(next)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#fbfaf5] text-[#173326]">
      {notice && (
        <div className="fixed left-1/2 top-5 z-[80] flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#163f2a] px-4 py-3 text-sm font-semibold text-white shadow-xl">
          <Check size={16} />
          {notice}
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-[#183c2a]/8 bg-[#fbfaf5]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 lg:px-10">
          <button onClick={() => navigate('home')} aria-label="Accueil">
            <Logo />
          </button>
          <nav className="hidden items-center gap-8 text-sm font-semibold lg:flex">
            <button onClick={() => navigate('home')} className="nav-link">Accueil</button>
            <button onClick={() => navigate('catalogue')} className="nav-link">Nos produits</button>
            <a href="#livraison" className="nav-link">Livraison</a>
            <a href="https://wa.me/33753909711" target="_blank" rel="noreferrer" className="nav-link">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="icon-button hidden sm:grid" aria-label="Rechercher" onClick={() => navigate('catalogue')}>
              <Search size={20} />
            </button>
            <button className="icon-button relative" aria-label="Liste de commande" onClick={() => navigate('cart')}>
              <ShoppingBag size={20} />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#db3c2e] px-1 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
            <button className="icon-button lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Ouvrir le menu">
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] bg-[#113522] p-6 text-white">
          <div className="flex items-center justify-between">
            <Logo light />
            <button className="grid h-11 w-11 place-items-center rounded-full bg-white/10" onClick={() => setMenuOpen(false)}>
              <X />
            </button>
          </div>
          <div className="mt-20 flex flex-col gap-6 text-left brand-serif text-4xl">
            <button onClick={() => navigate('home')}>Accueil</button>
            <button onClick={() => navigate('catalogue')}>Nos produits</button>
            <button onClick={() => navigate('cart')}>Ma commande</button>
            <a href="https://wa.me/33753909711">Nous contacter</a>
          </div>
          <div className="absolute bottom-10 left-6 text-sm text-white/60">Du Cameroun vers toute l’Europe</div>
        </div>
      )}

      {screen === 'home' && (
        <main>
          <section className="mx-auto max-w-[1440px] p-3 sm:p-5">
            <div className="hero-grid relative min-h-[610px] overflow-hidden rounded-[28px] bg-[#103b26] text-white sm:min-h-[660px] lg:min-h-[700px] lg:rounded-[40px]">
              <img src="/products/farine-niebe.jpeg" alt="Cyndy présente une farine camerounaise" className="absolute inset-0 h-full w-full object-cover object-[50%_43%] lg:left-auto lg:w-[56%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2f1e] via-[#0b2f1e]/25 to-transparent lg:bg-gradient-to-r lg:from-[#103b26] lg:via-[#103b26] lg:to-transparent" />
              <div className="relative z-10 flex min-h-[610px] max-w-2xl flex-col justify-end p-6 sm:min-h-[660px] sm:p-12 lg:min-h-[700px] lg:justify-center lg:p-16">
                <div className="mb-6 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.15em] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#efc42e]" />
                  Du Cameroun vers l’Europe
                </div>
                <h1 className="brand-serif max-w-[650px] text-[48px] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
                  Le goût de chez nous, <span className="text-[#f2c62e]">chez vous.</span>
                </h1>
                <p className="mt-5 max-w-lg text-[15px] leading-7 text-white/78 sm:text-lg">
                  Découvrez une sélection de produits camerounais authentiques, choisis avec soin et expédiés jusqu’à votre porte.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button className="primary-button" onClick={() => navigate('catalogue')}>
                    Découvrir nos produits <ArrowRight size={18} />
                  </button>
                  <button className="secondary-button" onClick={() => navigate('cart')}>
                    Passer une commande
                  </button>
                </div>
                <div className="mt-8 flex items-center gap-4 text-xs text-white/65">
                  <div className="flex -space-x-2">
                    {['#d49b65', '#5a2f20', '#b86c3c'].map((color) => (
                      <span key={color} className="h-8 w-8 rounded-full border-2 border-[#123a28]" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                  <span><strong className="text-white">Clients satisfaits</strong><br />partout en Europe</span>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-5 py-16 lg:px-10 lg:py-24">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Explorer</span>
                <h2>Nos catégories</h2>
              </div>
              <button className="text-link" onClick={() => navigate('catalogue')}>Voir tout <ArrowRight size={16} /></button>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
              {categories.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    setCategory(item.name)
                    navigate('catalogue')
                  }}
                  className={`group relative aspect-[.84] overflow-hidden rounded-[22px] text-left ${item.tone} sm:aspect-square lg:aspect-[.86]`}
                >
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white sm:p-6">
                    <span className="brand-serif text-xl font-semibold sm:text-2xl">{item.name}</span>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#193c2b]"><ChevronRight size={16} /></span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-[#f1eadc] py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 lg:px-10">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">La sélection de Cyndy</span>
                  <h2>Les incontournables</h2>
                </div>
                <button className="text-link" onClick={() => navigate('catalogue')}>Tout le catalogue <ArrowRight size={16} /></button>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-6">
                {products.slice(0, 4).map((product) => (
                  <ProductCard product={product} onAdd={addToCart} onSelect={setSelected} key={product.id} />
                ))}
              </div>
            </div>
          </section>

          <section id="livraison" className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div className="relative min-h-[470px] overflow-hidden rounded-[28px] lg:min-h-[600px]">
              <img src="/products/livraison.jpeg" alt="Service de livraison du Cameroun vers l'Europe" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center lg:pl-14">
              <span className="eyebrow">Livraison internationale</span>
              <h2 className="brand-serif mt-3 text-4xl leading-tight sm:text-5xl">Le Cameroun voyage jusqu’à vous.</h2>
              <p className="mt-5 max-w-lg leading-7 text-[#52675b]">
                Vos produits sont préparés avec attention au Cameroun puis expédiés vers les pays européens desservis. Les frais et délais sont confirmés personnellement avec vous.
              </p>
              <div className="mt-9 grid gap-5 sm:grid-cols-2">
                {[
                  [PackageCheck, 'Produits sélectionnés', 'Une qualité vérifiée avec soin'],
                  [Truck, 'Expédition suivie', 'Du Cameroun vers l’Europe'],
                  [MessageCircle, 'Contact direct', 'Un suivi humain sur WhatsApp'],
                  [Clock3, 'Délais confirmés', 'Avant la validation finale'],
                ].map(([Icon, title, copy]) => {
                  const ItemIcon = Icon as typeof Truck
                  return (
                    <div className="flex gap-3" key={String(title)}>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e6f0e6] text-[#17643a]"><ItemIcon size={19} /></span>
                      <div><strong className="text-sm">{String(title)}</strong><p className="mt-1 text-xs leading-5 text-[#6c7d73]">{String(copy)}</p></div>
                    </div>
                  )
                })}
              </div>
              <button className="dark-button mt-10 w-fit" onClick={() => navigate('cart')}>Préparer ma commande <ArrowRight size={17} /></button>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-10 lg:pb-28">
            <div className="relative overflow-hidden rounded-[30px] bg-[#e8ba24] px-6 py-12 sm:px-12 lg:px-20 lg:py-16">
              <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[45px] border-white/13" />
              <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div>
                  <div className="flex gap-1 text-[#153c29]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={17} fill="currentColor" />)}</div>
                  <h2 className="brand-serif mt-4 max-w-2xl text-3xl leading-tight sm:text-5xl">Une question sur un produit ou une livraison ?</h2>
                  <p className="mt-3 text-[#3d4627]">Cyndy vous répond directement sur WhatsApp.</p>
                </div>
                <a href="https://wa.me/33753909711?text=Bonjour%20Cyndy%2C%20je%20souhaite%20des%20informations%20sur%20vos%20produits." target="_blank" rel="noreferrer" className="dark-button shrink-0">
                  <MessageCircle size={18} /> Écrire sur WhatsApp
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      {screen === 'catalogue' && (
        <main className="mx-auto max-w-7xl px-5 pb-24 pt-10 lg:px-10 lg:pt-16">
          <button onClick={() => navigate('home')} className="mb-7 flex items-center gap-2 text-sm font-semibold text-[#627269]"><ChevronLeft size={18} /> Retour</button>
          <div className="max-w-2xl">
            <span className="eyebrow">Le garde-manger camerounais</span>
            <h1 className="brand-serif mt-3 text-5xl leading-none sm:text-7xl">Nos produits</h1>
            <p className="mt-5 leading-7 text-[#607068]">Sélectionnez vos produits et leurs quantités. Les tarifs vous seront communiqués directement par Cyndy.</p>
          </div>
          <div className="mt-9 flex flex-col gap-4 border-y border-[#153b28]/10 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="hide-scrollbar flex gap-2 overflow-x-auto">
              {['Tous', ...categories.map((item) => item.name), 'Féculents'].map((item) => (
                <button key={item} onClick={() => setCategory(item)} className={`filter-pill ${category === item ? 'active' : ''}`}>{item}</button>
              ))}
            </div>
            <label className="flex h-11 items-center gap-3 rounded-full border border-[#183b2a]/15 bg-white px-4 lg:w-64">
              <Search size={17} className="text-[#6f7f76]" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un produit" className="w-full bg-transparent text-sm outline-none" />
            </label>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-3 lg:gap-7">
            {filteredProducts.map((product) => <ProductCard product={product} onAdd={addToCart} onSelect={setSelected} key={product.id} />)}
          </div>
          {filteredProducts.length === 0 && <div className="py-24 text-center text-[#6b7b72]">Aucun produit trouvé dans cette catégorie.</div>}
        </main>
      )}

      {screen === 'cart' && (
        <OrderScreen cartProducts={cartProducts} cart={cart} changeQuantity={changeQuantity} navigate={navigate} />
      )}

      {screen === 'profile' && (
        <main className="mx-auto max-w-xl px-5 py-20 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#e7efe8]"><CircleUserRound size={28} /></div>
          <h1 className="brand-serif mt-5 text-4xl">Votre espace</h1>
          <p className="mt-4 text-[#64746b]">Retrouvez bientôt ici vos demandes et vos coordonnées de livraison.</p>
          <button onClick={() => navigate('home')} className="dark-button mx-auto mt-8">Retour à l’accueil</button>
        </main>
      )}

      {selected && (
        <div className="fixed inset-0 z-[75] flex items-end bg-black/50 p-0 sm:items-center sm:justify-center sm:p-6" onClick={() => setSelected(null)}>
          <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-[30px] bg-[#fbfaf5] sm:max-w-3xl sm:rounded-[30px]" onClick={(event) => event.stopPropagation()}>
            <div className="grid sm:grid-cols-2">
              <div className="relative min-h-[330px] overflow-hidden rounded-t-[30px] sm:rounded-l-[30px] sm:rounded-tr-none">
                <img src={selected.image} alt={selected.name} className="absolute inset-0 h-full w-full object-cover" />
                <button className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white shadow-lg" onClick={() => setSelected(null)}><X size={18} /></button>
              </div>
              <div className="p-7 sm:flex sm:flex-col sm:justify-center sm:p-9">
                <span className="eyebrow">{selected.category}</span>
                <h2 className="brand-serif mt-2 text-4xl">{selected.name}</h2>
                <p className="mt-4 leading-7 text-[#64746b]">{selected.description}</p>
                <div className="mt-5 rounded-xl bg-[#edf2e9] p-4 text-sm font-semibold text-[#27543a]">{selected.detail}</div>
                <p className="mt-5 text-xs leading-5 text-[#7c8982]">Prix communiqué sur demande selon la quantité et le pays de livraison.</p>
                <button onClick={() => { addToCart(selected.id); setSelected(null) }} className="dark-button mt-6 justify-center">
                  <Plus size={18} /> Ajouter à ma liste
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <a href="https://wa.me/33753909711?text=Bonjour%20Cyndy%2C%20je%20souhaite%20des%20informations%20sur%20vos%20produits." target="_blank" rel="noreferrer" className="whatsapp-float" aria-label="Contacter Cyndy sur WhatsApp">
        <MessageCircle size={22} fill="currentColor" />
        <span className="hidden sm:inline">Nous écrire</span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#173728]/10 bg-[#fffefa]/95 px-5 pb-[max(9px,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-md justify-between">
          <MobileNav active={screen === 'home'} label="Accueil" icon={Home} onClick={() => navigate('home')} />
          <MobileNav active={screen === 'catalogue'} label="Produits" icon={Search} onClick={() => navigate('catalogue')} />
          <MobileNav active={screen === 'cart'} label="Commande" icon={ShoppingBag} badge={count} onClick={() => navigate('cart')} />
          <MobileNav active={screen === 'profile'} label="Compte" icon={CircleUserRound} onClick={() => navigate('profile')} />
        </div>
      </div>

      <Footer navigate={navigate} />
    </div>
  )
}

function ProductCard({ product, onAdd, onSelect }: { product: Product; onAdd: (id: number) => void; onSelect: (product: Product) => void }) {
  return (
    <article className="group">
      <button className="relative aspect-[.82] w-full overflow-hidden rounded-[20px] bg-white" onClick={() => onSelect(product)}>
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
        {product.tag && <span className="absolute left-3 top-3 rounded-full bg-[#fffdf5] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#183b29]">{product.tag}</span>}
        <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/92 text-[#173d2a]"><Heart size={17} /></span>
      </button>
      <div className="pt-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a5781c]">{product.category}</span>
        <h3 className="brand-serif mt-1 text-xl font-semibold leading-tight sm:text-2xl">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#6c7a72] sm:text-sm">{product.description}</p>
        <button onClick={() => onAdd(product.id)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#193d2b]/18 bg-white px-3 py-2.5 text-xs font-bold transition hover:border-[#173d2a] hover:bg-[#173d2a] hover:text-white">
          <Plus size={15} /> Ajouter à ma liste
        </button>
      </div>
    </article>
  )
}

function OrderScreen({
  cartProducts,
  cart,
  changeQuantity,
  navigate,
}: {
  cartProducts: Product[]
  cart: Record<number, number>
  changeQuantity: (id: number, amount: number) => void
  navigate: (screen: Screen) => void
}) {
  const [details, setDetails] = useState({ firstName: '', lastName: '', phone: '', address: '', country: 'France' })

  const sendOrder = () => {
    const items = cartProducts.map((product) => `• ${product.name} — Quantité : ${cart[product.id]}`).join('\n')
    const message = `Bonjour Cyndy,\n\nJe souhaite recevoir les tarifs et finaliser cette demande :\n\n${items}\n\nMES COORDONNÉES\nNom : ${details.firstName} ${details.lastName}\nTéléphone : ${details.phone}\nPays : ${details.country}\nAdresse : ${details.address}\n\nMerci de me confirmer les frais et délais de livraison.`
    window.open(`https://wa.me/33753909711?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-10 lg:px-10 lg:pt-16">
      <button onClick={() => navigate('catalogue')} className="mb-7 flex items-center gap-2 text-sm font-semibold text-[#627269]"><ChevronLeft size={18} /> Continuer mes achats</button>
      <div className="max-w-2xl">
        <span className="eyebrow">Votre sélection</span>
        <h1 className="brand-serif mt-3 text-5xl leading-none sm:text-7xl">Ma commande</h1>
        <p className="mt-5 leading-7 text-[#607068]">Aucun paiement en ligne. Envoyez votre demande et échangez directement avec Cyndy.</p>
      </div>
      {cartProducts.length === 0 ? (
        <div className="mt-12 rounded-[26px] border border-dashed border-[#173d2a]/20 bg-white px-6 py-16 text-center">
          <ShoppingBag className="mx-auto text-[#94a198]" size={35} />
          <h2 className="brand-serif mt-4 text-2xl">Votre liste est vide</h2>
          <p className="mt-2 text-sm text-[#6b7a72]">Découvrez nos produits et ajoutez vos préférés.</p>
          <button className="dark-button mx-auto mt-6" onClick={() => navigate('catalogue')}>Voir le catalogue</button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_.85fr]">
          <div>
            <div className="overflow-hidden rounded-[24px] border border-[#173d2a]/10 bg-white">
              {cartProducts.map((product, index) => (
                <div key={product.id} className={`flex gap-4 p-4 sm:p-5 ${index ? 'border-t border-[#173d2a]/10' : ''}`}>
                  <img src={product.image} alt="" className="h-24 w-20 rounded-xl object-cover sm:h-28 sm:w-24" />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9b7622]">{product.category}</span>
                    <h3 className="brand-serif mt-1 text-xl">{product.name}</h3>
                    <p className="mt-1 truncate text-xs text-[#6e7c74]">{product.detail}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-[#173d2a]/15">
                        <button className="grid h-8 w-8 place-items-center" onClick={() => changeQuantity(product.id, -1)}>{cart[product.id] === 1 ? <Trash2 size={13} /> : <Minus size={13} />}</button>
                        <span className="min-w-7 text-center text-xs font-bold">{cart[product.id]}</span>
                        <button className="grid h-8 w-8 place-items-center" onClick={() => changeQuantity(product.id, 1)}><Plus size={13} /></button>
                      </div>
                      <span className="text-[11px] font-semibold text-[#6e7c74]">Tarif sur demande</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-3 rounded-2xl bg-[#eef2e8] p-4 text-xs leading-5 text-[#4e6758]">
              <Sparkles className="mt-0.5 shrink-0 text-[#1e6b40]" size={17} />
              Cyndy vous communiquera le tarif des produits ainsi que les frais et délais de livraison avant toute confirmation.
            </div>
          </div>
          <div className="rounded-[24px] bg-[#173d2a] p-6 text-white sm:p-8">
            <h2 className="brand-serif text-3xl">Informations de livraison</h2>
            <p className="mt-2 text-sm leading-6 text-white/60">Ces informations seront ajoutées à votre message WhatsApp.</p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <Field label="Prénom" value={details.firstName} onChange={(value) => setDetails({ ...details, firstName: value })} />
              <Field label="Nom" value={details.lastName} onChange={(value) => setDetails({ ...details, lastName: value })} />
              <div className="col-span-2"><Field label="Téléphone" type="tel" value={details.phone} onChange={(value) => setDetails({ ...details, phone: value })} /></div>
              <label className="col-span-2">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-white/55">Pays de livraison</span>
                <select className="order-input" value={details.country} onChange={(event) => setDetails({ ...details, country: event.target.value })}>
                  {countries.map((country) => <option className="text-black" key={country}>{country}</option>)}
                </select>
              </label>
              <div className="col-span-2"><Field label="Adresse complète" value={details.address} onChange={(value) => setDetails({ ...details, address: value })} /></div>
            </div>
            <button onClick={sendOrder} className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#21bd5b]">
              <MessageCircle size={19} fill="currentColor" /> Envoyer sur WhatsApp
            </button>
            <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-white/50"><MapPin size={13} /> Livraison vers les pays européens</div>
          </div>
        </div>
      )}
    </main>
  )
}

function Field({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  return (
    <label>
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-white/55">{label}</span>
      <input className="order-input" type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  )
}

function MobileNav({ active, label, icon: Icon, badge, onClick }: { active: boolean; label: string; icon: typeof Home; badge?: number; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`relative flex min-w-16 flex-col items-center gap-1 py-1 text-[10px] font-semibold ${active ? 'text-[#17482d]' : 'text-[#819087]'}`}>
      <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
      {label}
      {!!badge && <span className="absolute right-1 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#d83a2d] px-1 text-[9px] text-white">{badge}</span>}
    </button>
  )
}

function Footer({ navigate }: { navigate: (screen: Screen) => void }) {
  return (
    <footer className="hidden bg-[#102f20] text-white lg:block">
      <div className="mx-auto grid max-w-7xl grid-cols-[1.5fr_1fr_1fr] gap-16 px-10 py-16">
        <div><Logo light /><p className="mt-5 max-w-sm text-sm leading-6 text-white/55">Les saveurs authentiques du Cameroun, soigneusement sélectionnées et livrées en Europe.</p></div>
        <div><strong className="text-xs uppercase tracking-widest text-white/45">Navigation</strong><div className="mt-5 flex flex-col items-start gap-3 text-sm"><button onClick={() => navigate('home')}>Accueil</button><button onClick={() => navigate('catalogue')}>Nos produits</button><button onClick={() => navigate('cart')}>Commander</button></div></div>
        <div><strong className="text-xs uppercase tracking-widest text-white/45">Contact</strong><p className="mt-5 text-sm">+33 7 53 90 97 11</p><p className="mt-2 text-sm text-white/60">Disponible sur WhatsApp</p></div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/35">© 2026 Les Saveurs de Cyndy Lopeze</div>
    </footer>
  )
}
