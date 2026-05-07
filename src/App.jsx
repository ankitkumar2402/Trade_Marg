const Icon = ({ size = 24, className = '', children }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const ArrowRight = (props) => (
  <Icon {...props}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Icon>
);

const CheckCircle2 = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-5" />
  </Icon>
);

const ChevronDown = (props) => (
  <Icon {...props}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);

const Heart = (props) => (
  <Icon {...props}>
    <path d="M19.5 5.5c-1.7-1.7-4.4-1.6-6.1.1L12 7l-1.4-1.4c-1.7-1.7-4.4-1.8-6.1-.1s-1.7 4.5 0 6.2L12 19l7.5-7.3c1.7-1.7 1.7-4.5 0-6.2Z" />
  </Icon>
);

const Mail = (props) => (
  <Icon {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Icon>
);

const MapPin = (props) => (
  <Icon {...props}>
    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);

const Menu = (props) => (
  <Icon {...props}>
    <path d="M4 6h16" />
    <path d="M4 12h16" />
    <path d="M4 18h16" />
  </Icon>
);

const PhoneCall = (props) => (
  <Icon {...props}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6.5 6.5l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6A2 2 0 0 1 22 16.9Z" />
  </Icon>
);

const Search = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </Icon>
);

const ShieldCheck = (props) => (
  <Icon {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-5" />
  </Icon>
);

const ShoppingBag = (props) => (
  <Icon {...props}>
    <path d="M6 8h12l-1 13H7L6 8Z" />
    <path d="M9 8a3 3 0 0 1 6 0" />
  </Icon>
);

const Star = (props) => (
  <Icon {...props}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1L12 2Z" />
  </Icon>
);

const User = (props) => (
  <Icon {...props}>
    <path d="M20 21a8 8 0 0 0-16 0" />
    <circle cx="12" cy="7" r="4" />
  </Icon>
);

const CATEGORIES = [
  {
    id: 1,
    name: 'Fashion & Textiles',
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 2,
    name: 'Industrial Machinery',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 3,
    name: 'Electronics & IT',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 4,
    name: 'Home & Furniture',
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 5,
    name: 'Beauty & Care',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 6,
    name: 'Packaging',
    image:
      'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=300&q=80'
  }
];

const PREMIUM_SUPPLIERS = [
  {
    id: 1,
    productName: 'Premium Silk Blend Designer Sarees',
    company: 'Vanya Textiles Private Limited',
    location: 'Surat, Gujarat',
    rating: 4.8,
    reviews: 124,
    minOrder: '50 Pieces',
    price: '₹1,250',
    unit: '/piece',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&w=600&q=80',
    tags: ['Top Seller', 'Export Quality']
  },
  {
    id: 2,
    productName: 'Industrial CNC Routing Machine 3 Axis',
    company: 'TechMech Heavy Industries',
    location: 'Pune, Maharashtra',
    rating: 4.6,
    reviews: 89,
    minOrder: '1 Unit',
    price: '₹4,50,000',
    unit: '/unit',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1565439387877-cdde69de5c7c?auto=format&fit=crop&w=600&q=80',
    tags: ['ISO 9001', 'Installation Included']
  },
  {
    id: 3,
    productName: 'Organic Arabica Coffee Beans - Wholesale',
    company: 'Coorg Heritage Plantations',
    location: 'Kodagu, Karnataka',
    rating: 4.9,
    reviews: 312,
    minOrder: '100 Kg',
    price: '₹850',
    unit: '/kg',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=600&q=80',
    tags: ['Organic', 'Fair Trade']
  },
  {
    id: 4,
    productName: 'Luxury Solid Wood Dining Sets',
    company: 'Urbanwood Crafters',
    location: 'Jodhpur, Rajasthan',
    rating: 4.7,
    reviews: 56,
    minOrder: '5 Sets',
    price: '₹45,000',
    unit: '/set',
    verified: false,
    image:
      'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=600&q=80',
    tags: ['Handcrafted', 'Customizable']
  }
];

const TopBanner = () => (
  <div className="hidden items-center justify-between bg-gray-100 px-4 py-2 text-xs font-medium text-gray-600 md:flex">
    <div className="flex gap-6">
      <span className="cursor-pointer transition-colors hover:text-rose-500">
        Sell on TradeLuxe
      </span>
      <span className="cursor-pointer transition-colors hover:text-rose-500">
        Download App
      </span>
    </div>
    <div className="flex gap-4">
      <span className="flex cursor-pointer items-center gap-1 hover:text-rose-500">
        <PhoneCall size={12} /> 1800-123-4567
      </span>
      <span className="flex cursor-pointer items-center gap-1 hover:text-rose-500">
        <Mail size={12} /> support@tradeluxe.com
      </span>
    </div>
  </div>
);

const Navbar = () => (
  <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
    <div className="mx-auto max-w-7xl px-4 py-4 lg:px-8">
      <div className="flex items-center justify-between gap-4 lg:gap-8">
        <div className="flex items-center gap-4">
          <Menu className="cursor-pointer text-gray-700 lg:hidden" size={24} />
          <div className="cursor-pointer text-2xl font-black tracking-tight text-gray-900">
            TRADE<span className="text-rose-500">LUXE</span>
          </div>
        </div>

        <div className="group relative hidden max-w-3xl flex-1 items-center lg:flex">
          <div className="flex w-full overflow-hidden rounded-lg border-2 border-gray-200 transition-all duration-300 focus-within:border-rose-400 focus-within:shadow-md">
            <div className="flex cursor-pointer items-center border-r border-gray-200 bg-gray-50 px-3 hover:bg-gray-100">
              <MapPin size={16} className="mr-1 text-gray-500" />
              <span className="whitespace-nowrap text-sm font-medium text-gray-700">
                All India
              </span>
              <ChevronDown size={14} className="ml-1 text-gray-400" />
            </div>

            <input
              type="text"
              placeholder="Search for products, suppliers, or categories..."
              className="flex-1 px-4 py-2.5 text-sm focus:outline-none"
            />

            <button
              type="button"
              className="flex items-center justify-center bg-rose-500 px-6 text-white transition-colors hover:bg-rose-600"
            >
              <Search size={18} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-6 text-gray-700">
          <div className="group hidden cursor-pointer flex-col items-center transition-colors hover:text-rose-500 md:flex">
            <User size={20} className="transition-colors group-hover:fill-rose-50" />
            <span className="mt-1 text-[11px] font-semibold">Profile</span>
          </div>
          <div className="group hidden cursor-pointer flex-col items-center transition-colors hover:text-rose-500 md:flex">
            <Heart size={20} className="transition-colors group-hover:fill-rose-50" />
            <span className="mt-1 text-[11px] font-semibold">Shortlist</span>
          </div>
          <div className="group relative flex cursor-pointer flex-col items-center transition-colors hover:text-rose-500">
            <div className="relative">
              <ShoppingBag
                size={20}
                className="transition-colors group-hover:fill-rose-50"
              />
              <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                2
              </span>
            </div>
            <span className="mt-1 hidden text-[11px] font-semibold md:block">
              Inquiries
            </span>
          </div>
        </div>
      </div>

      <div className="relative mt-4 lg:hidden">
        <input
          type="text"
          placeholder="Search products, suppliers..."
          className="w-full rounded-md border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-rose-400 focus:outline-none"
        />
        <Search size={16} className="absolute left-3 top-3 text-gray-400" />
      </div>
    </div>
  </nav>
);

const CategoryMenu = () => (
  <div className="relative z-40 hidden border-b border-gray-100 bg-white shadow-sm lg:block">
    <div className="mx-auto flex max-w-7xl justify-between px-8">
      {CATEGORIES.map((category) => (
        <div
          key={category.id}
          className="cursor-pointer border-b-2 border-transparent py-4 text-sm font-semibold text-gray-700 transition-all hover:border-rose-500 hover:text-rose-500"
        >
          {category.name}
        </div>
      ))}
      <div className="cursor-pointer py-4 text-sm font-bold text-rose-500">
        View All Categories
      </div>
    </div>
  </div>
);

const HeroSection = () => (
  <div className="group relative h-[300px] w-full overflow-hidden bg-gray-900 lg:h-[480px]">
    <img
      src="https://images.unsplash.com/photo-1586528116311-ad8ed3890084?auto=format&fit=crop&w=1600&q=80"
      alt="Hero Banner"
      className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
    <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 lg:px-8">
      <div className="max-w-xl">
        <span className="mb-4 inline-block rounded-full border border-rose-500/30 bg-rose-500/20 px-3 py-1 text-xs font-bold tracking-wider text-rose-300">
          PREMIUM B2B NETWORK
        </span>
        <h1 className="mb-4 text-3xl font-black leading-tight text-white lg:text-5xl">
          Connect with India's Top Verified Suppliers.
        </h1>
        <p className="mb-8 line-clamp-2 text-sm text-gray-300 lg:text-base">
          Source high-quality products directly from manufacturers and wholesalers.
          Get the best quotes instantly.
        </p>
        <button
          type="button"
          className="flex items-center gap-2 rounded-md bg-rose-500 px-8 py-3 font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:bg-rose-600"
        >
          Post a Requirement <ArrowRight size={18} />
        </button>
      </div>
    </div>
  </div>
);

const CategoryGrid = () => (
  <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
    <div className="mb-8 flex items-end justify-between">
      <div>
        <h2 className="text-2xl font-black uppercase tracking-tight text-gray-900">
          Explore Categories
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Find suppliers across 500+ categories
        </p>
      </div>
      <button
        type="button"
        className="hidden text-sm font-semibold text-rose-500 hover:underline sm:block"
      >
        View All
      </button>
    </div>

    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {CATEGORIES.map((cat) => (
        <div key={cat.id} className="group cursor-pointer">
          <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-gray-100 shadow-sm">
            <img
              src={cat.image}
              alt={cat.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
          </div>
          <h3 className="text-center text-sm font-bold text-gray-800 transition-colors group-hover:text-rose-500">
            {cat.name}
          </h3>
        </div>
      ))}
    </div>
  </section>
);

const ProductCard = ({ product }) => (
  <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl">
    <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
      <img
        src={product.image}
        alt={product.productName}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute left-3 top-3 flex flex-col gap-2">
        {product.verified && (
          <span className="flex w-max items-center gap-1 rounded bg-green-500 px-2 py-1 text-[10px] font-bold text-white shadow-sm">
            <ShieldCheck size={12} /> VERIFIED
          </span>
        )}
        {product.tags[0] && (
          <span className="w-max rounded bg-white/90 px-2 py-1 text-[10px] font-bold text-gray-800 shadow-sm backdrop-blur-sm">
            {product.tags[0]}
          </span>
        )}
      </div>
      <button
        type="button"
        className="absolute right-3 top-3 rounded-full bg-white/80 p-1.5 text-gray-400 backdrop-blur-sm transition-colors hover:bg-white hover:text-rose-500"
      >
        <Heart size={16} />
      </button>
    </div>

    <div className="flex flex-1 flex-col p-4">
      <div className="mb-2 flex items-start justify-between">
        <h3 className="line-clamp-2 cursor-pointer pr-2 text-sm font-bold leading-tight text-gray-900 hover:text-rose-500 md:text-base">
          {product.productName}
        </h3>
      </div>

      <div className="mt-auto">
        <div className="mb-3 flex items-end gap-2">
          <span className="text-lg font-black text-gray-900">
            {product.price}
          </span>
          <span className="mb-1 text-xs text-gray-500">{product.unit}</span>
          <span className="mb-1 ml-auto text-xs text-gray-400">
            MOQ: <strong className="text-gray-700">{product.minOrder}</strong>
          </span>
        </div>

        <div className="mb-4 border-t border-gray-100 pt-3">
          <p className="truncate text-xs font-semibold text-gray-700">
            {product.company}
          </p>
          <div className="mt-1 flex items-center justify-between">
            <span className="flex max-w-[60%] items-center gap-1 truncate text-[11px] text-gray-500">
              <MapPin size={10} className="shrink-0" />
              <span className="truncate">{product.location}</span>
            </span>
            <div className="flex shrink-0 items-center gap-1 rounded bg-green-50 px-1.5 py-0.5">
              <Star size={10} className="fill-green-600 text-green-600" />
              <span className="text-[10px] font-bold text-green-700">
                {product.rating}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            className="flex-1 rounded border-2 border-gray-200 bg-white py-2 text-xs font-bold text-gray-900 transition-colors hover:border-gray-900"
          >
            View Details
          </button>
          <button
            type="button"
            className="flex-1 rounded bg-rose-500 py-2 text-xs font-bold text-white shadow-md shadow-rose-500/20 transition-colors hover:bg-rose-600"
          >
            Get Quote
          </button>
        </div>
      </div>
    </div>
  </div>
);

const TrendingSuppliers = () => (
  <section className="border-t border-gray-100 bg-gray-50 py-12">
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight text-gray-900">
            Premium Suppliers
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Top-rated manufacturers and wholesalers
          </p>
        </div>
        <button
          type="button"
          className="hidden text-sm font-semibold text-rose-500 hover:underline sm:block"
        >
          Explore All
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PREMIUM_SUPPLIERS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  </section>
);

const FeaturesSection = () => (
  <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      <div className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-500">
          <ShieldCheck size={32} />
        </div>
        <h3 className="mb-2 text-lg font-bold text-gray-900">Verified Suppliers</h3>
        <p className="text-sm text-gray-500">
          Every supplier undergoes a strict background check and verification
          process to ensure credibility.
        </p>
      </div>
      <div className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-500">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="mb-2 text-lg font-bold text-gray-900">Quality Assurance</h3>
        <p className="text-sm text-gray-500">
          Products meet high industry standards with transparent ratings and
          reviews from verified buyers.
        </p>
      </div>
      <div className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-500">
          <PhoneCall size={32} />
        </div>
        <h3 className="mb-2 text-lg font-bold text-gray-900">
          24/7 Dedicated Support
        </h3>
        <p className="text-sm text-gray-500">
          Our sourcing experts are available round the clock to help you find the
          perfect match for your needs.
        </p>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-900 pb-8 pt-16 text-gray-300">
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="mb-4 text-2xl font-black tracking-tight text-white">
            TRADE<span className="text-rose-500">LUXE</span>
          </div>
          <p className="mb-6 max-w-sm text-sm text-gray-400">
            India's most premium B2B marketplace. Connecting discerning buyers
            with top-tier verified suppliers and manufacturers.
          </p>
          <div className="flex gap-4">
            <div className="h-10 w-10 cursor-pointer rounded-full bg-gray-800 transition-colors hover:bg-rose-500" />
            <div className="h-10 w-10 cursor-pointer rounded-full bg-gray-800 transition-colors hover:bg-rose-500" />
            <div className="h-10 w-10 cursor-pointer rounded-full bg-gray-800 transition-colors hover:bg-rose-500" />
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            For Buyers
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Search Suppliers
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Post a Requirement
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Verified Program
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Buyer Protection
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            For Suppliers
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Sell on TradeLuxe
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Membership Plans
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Success Stories
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Partner Network
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
            Company
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Press & Media
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 text-xs text-gray-500 md:flex-row">
        <p>&copy; 2026 TradeLuxe Technologies. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="transition-colors hover:text-white">
            Terms of Use
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Privacy Policy
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-rose-500 selection:text-white">
      <TopBanner />
      <Navbar />
      <CategoryMenu />

      <main>
        <HeroSection />
        <CategoryGrid />
        <TrendingSuppliers />
        <FeaturesSection />
      </main>

      <Footer />
    </div>
  );
}
