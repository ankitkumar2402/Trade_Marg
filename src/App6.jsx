import { useState } from 'react';

const Icon = ({ size = 24, className = '', strokeWidth = 2, children }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const Award = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="8" r="5" />
    <path d="M8.5 12.5 7 22l5-3 5 3-1.5-9.5" />
  </Icon>
);

const ChevronDown = (props) => (
  <Icon {...props}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);

const ChevronRight = (props) => (
  <Icon {...props}>
    <path d="m9 18 6-6-6-6" />
  </Icon>
);

const LayoutGrid = (props) => (
  <Icon {...props}>
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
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

const X = (props) => (
  <Icon {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Icon>
);

const TradeMargLogo = ({ className = 'w-8 h-8', color = 'currentColor' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M65 30L85 30V80H65V30Z" fill={color} className="opacity-90" />
    <path d="M15 30L35 30V80H15V30Z" fill={color} />
    <path d="M35 30L50 55L65 30H50H35Z" fill={color} />
    <rect
      x="15"
      y="85"
      width="70"
      height="4"
      rx="2"
      fill={color}
      className="opacity-30"
    />
  </svg>
);

const CATEGORIES_DATA = [
  {
    id: 1,
    name: 'Fashion & Textiles',
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=300&q=80',
    items: ['Silk Sarees', 'Wholesale Yarn', 'Denim Rolls']
  },
  {
    id: 2,
    name: 'Industrial Machinery',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=300&q=80',
    items: ['CNC Machines', 'Lathe Machines', 'Packaging']
  },
  {
    id: 3,
    name: 'Healthcare',
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=80',
    items: ['Hospital Beds', 'Surgical Tools', 'MRI']
  },
  {
    id: 4,
    name: 'Construction',
    image:
      'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&w=300&q=80',
    items: ['TMT Bars', 'Ceramic Tiles', 'Structural Steel']
  },
  {
    id: 5,
    name: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=300&q=80',
    items: ['Laptops', 'Solar Panels', 'Networking']
  },
  {
    id: 6,
    name: 'Agriculture',
    image:
      'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=300&q=80',
    items: ['Spices', 'Farm Tractors', 'Cold Storage']
  }
];

const PREMIUM_SUPPLIERS = [
  {
    id: 1,
    productName: 'Premium Silk Blend Designer Sarees',
    company: 'Vanya Textiles',
    rating: 4.8,
    price: '₹1,250',
    unit: '/piece',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    productName: 'Industrial CNC Routing Machine 3 Axis',
    company: 'TechMech Heavy',
    rating: 4.6,
    price: '₹4,50,000',
    unit: '/unit',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1565439387877-cdde69de5c7c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    productName: 'Organic Arabica Coffee Beans - Wholesale',
    company: 'Coorg Heritage',
    rating: 4.9,
    price: '₹850',
    unit: '/kg',
    verified: true,
    image:
      'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    productName: 'Luxury Solid Wood Dining Sets',
    company: 'Urbanwood Crafters',
    rating: 4.7,
    price: '₹45,000',
    unit: '/set',
    verified: false,
    image:
      'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=600&q=80'
  }
];

const CategoryOverlay = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 px-4 py-10 backdrop-blur-md">
      <div className="animate-in relative w-full max-w-5xl rounded-3xl bg-white p-8 shadow-2xl lg:p-12">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 rounded-full bg-gray-100 p-2 transition-all hover:bg-rose-100 hover:text-rose-500"
        >
          <X size={24} />
        </button>
        <h2 className="mb-8 text-3xl font-black text-gray-900">
          All Industry Clusters
        </h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES_DATA.map((cat) => (
            <div key={cat.id} className="flex gap-4">
              <img
                src={cat.image}
                className="h-16 w-16 rounded-xl object-cover"
                alt={cat.name}
              />
              <div>
                <h3 className="mb-2 font-bold text-gray-900">{cat.name}</h3>
                <ul className="space-y-1 text-sm text-gray-500">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="cursor-pointer hover:text-rose-500"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Navbar = ({ onOpen }) => (
  <header className="sticky top-0 z-50 bg-white">
    <nav className="border-b border-gray-100 py-4 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4">
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            className="cursor-pointer lg:hidden"
            onClick={onOpen}
            aria-label="Open categories"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2 text-2xl font-black text-rose-500">
            <TradeMargLogo className="h-8 w-8" color="#F43F5E" />
            <span className="tracking-tight">
              Trade<span className="text-gray-900">Marg</span>
            </span>
          </div>
        </div>

        <div className="hidden h-11 max-w-3xl flex-1 items-center overflow-hidden rounded-full border border-transparent bg-gray-100 transition-all focus-within:border-rose-500 focus-within:bg-white lg:flex">
          <div className="flex h-full w-44 shrink-0 cursor-pointer items-center border-r border-gray-200 px-4 transition-colors hover:bg-gray-200">
            <MapPin size={16} className="mr-2 shrink-0 text-rose-500" />
            <input
              type="text"
              placeholder="All Locations"
              className="w-full cursor-pointer bg-transparent text-[13px] font-bold outline-none placeholder:text-gray-500"
            />
            <ChevronDown size={14} className="ml-1 shrink-0 text-gray-400" />
          </div>

          <div className="flex h-full flex-1 items-center px-4">
            <Search size={18} className="mr-2 shrink-0 text-gray-400" />
            <input
              type="text"
              placeholder="Search products, brands or manufacturers..."
              className="w-full bg-transparent text-[13px] font-medium outline-none placeholder:text-gray-400"
            />
          </div>

          <button
            type="button"
            className="h-full shrink-0 bg-rose-500 px-8 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-rose-600"
          >
            Search
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-5">
          <User
            size={20}
            className="cursor-pointer text-gray-600 hover:text-rose-500"
          />
          <div className="relative cursor-pointer hover:text-rose-500">
            <ShoppingBag size={20} className="text-gray-600" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
              0
            </span>
          </div>
        </div>
      </div>
    </nav>

    <div className="overflow-hidden border-b border-gray-100 bg-white py-2.5">
      <div className="no-scrollbar mx-auto flex max-w-7xl items-center justify-start gap-8 overflow-x-auto whitespace-nowrap px-4 text-[13px] font-bold text-gray-600">
        {CATEGORIES_DATA.map((cat) => (
          <button
            type="button"
            key={cat.id}
            className="uppercase tracking-tight transition-colors hover:text-rose-500"
          >
            {cat.name}
          </button>
        ))}
        <button
          type="button"
          className="ml-auto flex shrink-0 items-center gap-1.5 border-l border-gray-200 pl-4 font-black uppercase tracking-tight text-rose-500 hover:text-rose-600"
          onClick={onOpen}
        >
          <LayoutGrid size={16} />
          All Clusters
        </button>
      </div>
    </div>
  </header>
);

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <CategoryOverlay isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <Navbar onOpen={() => setIsOpen(true)} />

      <section className="relative flex min-h-[550px] items-center overflow-hidden bg-[#0d0d0f] lg:h-[600px]">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-12 lg:grid-cols-2">
          <div className="text-left text-white">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/20 px-4 py-2 text-xs font-black uppercase tracking-widest text-rose-400">
              <ShieldCheck size={16} /> Verified Wholesale Hub
            </div>
            <h1 className="mb-6 text-5xl font-black leading-[1.05] tracking-tight lg:text-7xl">
              Scale Your <br />
              <span className="text-rose-500 underline decoration-rose-500/30">
                Business
              </span>
              <br />
              Factory Direct.
            </h1>
            <p className="mb-10 max-w-md text-lg font-medium leading-relaxed text-gray-400">
              Source directly from verified global manufacturers. No middlemen.
              On-ground verification. Seamless logistics.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                className="rounded-xl bg-rose-500 px-10 py-4 text-sm font-bold uppercase tracking-wider shadow-xl shadow-rose-500/20 transition-all hover:bg-rose-600 active:scale-95"
              >
                Post Sourcing Request
              </button>
              <button
                type="button"
                className="rounded-xl border border-white/10 bg-white/5 px-10 py-4 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-white/10 active:scale-95"
              >
                Explore Factories
              </button>
            </div>
          </div>

          <div className="relative hidden h-[500px] w-full grid-cols-12 grid-rows-6 gap-3 lg:grid">
            <div className="relative col-span-7 row-span-4 overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
                className="h-full w-full object-cover"
                alt="Machinery"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="col-span-5 row-span-3 translate-y-6 overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=400&q=80"
                className="h-full w-full object-cover"
                alt="Collaboration"
              />
            </div>
            <div className="col-span-5 row-span-3 overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80"
                className="h-full w-full object-cover"
                alt="Tech"
              />
            </div>
            <div className="col-span-7 row-span-2 overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=500&q=80"
                className="h-full w-full object-cover"
                alt="Logistics"
              />
            </div>
            <div className="absolute -right-4 -top-4 animate-pulse rounded-2xl bg-rose-500 p-5 shadow-2xl">
              <Award className="text-white" size={32} />
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </section>

      <main className="mx-auto max-w-7xl px-4 py-20">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-black tracking-tight">
              Industrial Clusters
            </h2>
            <p className="font-medium text-gray-500">
              Browse verified manufacturing hubs by industry
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="group flex items-center gap-1 pb-1 font-bold text-rose-500"
          >
            Explore All Hubs
            <ChevronRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.id}
              className="group cursor-pointer text-center"
              onClick={() => setIsOpen(true)}
            >
              <div className="mb-4 aspect-square overflow-hidden rounded-3xl shadow-md ring-4 ring-transparent transition-all group-hover:-translate-y-1 group-hover:shadow-xl group-hover:ring-rose-500/10">
                <img
                  src={cat.image}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt={cat.name}
                />
              </div>
              <span className="text-[11px] font-black uppercase tracking-widest transition-colors group-hover:text-rose-500">
                {cat.name}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-32">
          <h2 className="mb-12 text-center text-3xl font-black tracking-tight">
            Trending Factory-Direct Deals
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PREMIUM_SUPPLIERS.map((product) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-[32px] border border-gray-100 bg-white transition-all hover:shadow-2xl"
              >
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  <img
                    src={product.image}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    alt={product.productName}
                  />
                  {product.verified && (
                    <div className="absolute left-4 top-4 rounded-full border border-green-100 bg-white/95 px-3 py-1.5 text-[10px] font-black text-green-600 shadow-lg backdrop-blur">
                      VERIFIED
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <h3 className="mb-3 line-clamp-2 h-12 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-rose-500">
                    {product.productName}
                  </h3>
                  <div className="mb-6 flex items-center gap-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, index) => (
                        <Star
                          key={index}
                          size={14}
                          className={index < 4 ? 'fill-current' : ''}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-gray-400">
                      {product.company}
                    </span>
                  </div>
                  <div className="mb-6 flex items-baseline gap-1">
                    <span className="text-2xl font-black text-gray-900">
                      {product.price}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                      {product.unit}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="w-full rounded-2xl bg-gray-900 py-4 text-[13px] font-black uppercase tracking-widest text-white shadow-lg transition-all hover:bg-rose-500 hover:shadow-rose-500/30 active:scale-95"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t border-white/5 bg-gray-950 px-4 py-16 text-gray-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 md:flex-row">
          <div className="flex items-center gap-3">
            <TradeMargLogo className="h-8 w-8" color="#F43F5E" />
            <span className="text-2xl font-black tracking-tighter text-white">
              Trade<span className="text-rose-500">Marg</span>
            </span>
          </div>
          <p className="text-sm font-medium">
            © 2026 TradeMarg Industrial Solutions.
          </p>
          <div className="flex gap-8 text-xs font-black uppercase tracking-widest">
            <a href="#" className="transition-colors hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
