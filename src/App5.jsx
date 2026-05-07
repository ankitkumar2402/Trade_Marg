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
      <div className="relative w-full max-w-5xl rounded-3xl bg-white p-8 shadow-2xl lg:p-12">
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
                alt=""
                className="h-16 w-16 rounded-xl object-cover"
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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="lg:hidden"
            onClick={onOpen}
            aria-label="Open categories"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2 text-2xl font-black text-rose-500">
            <TradeMargLogo className="h-8 w-8" color="#F43F5E" />
            <span>
              Trade<span className="text-gray-900">Marg</span>
            </span>
          </div>
        </div>

        <div className="hidden max-w-xl flex-1 items-center rounded-full border border-transparent bg-gray-100 px-4 py-2 transition-all focus-within:border-rose-500 lg:flex">
          <Search size={18} className="mr-2 text-gray-400" />
          <input
            type="text"
            placeholder="Search bulk manufacturers..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="flex items-center gap-4">
          <User
            size={20}
            className="cursor-pointer text-gray-600 hover:text-rose-500"
          />
          <div className="relative cursor-pointer hover:text-rose-500">
            <ShoppingBag size={20} className="text-gray-600" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] text-white">
              0
            </span>
          </div>
        </div>
      </div>
    </nav>

    <div className="overflow-hidden border-b border-gray-100 bg-white py-2.5">
      <div className="mx-auto flex max-w-7xl items-center px-4">
        <div className="no-scrollbar flex items-center gap-8 overflow-x-auto whitespace-nowrap text-sm font-semibold text-gray-600">
          {CATEGORIES_DATA.map((cat) => (
            <button
              type="button"
              key={cat.id}
              className="transition-colors hover:text-rose-500"
            >
              {cat.name}
            </button>
          ))}
          <button
            type="button"
            className="ml-auto flex items-center gap-1.5 font-bold text-rose-500 hover:text-rose-600"
            onClick={onOpen}
          >
            <LayoutGrid size={16} />
            View All Categories
          </button>
        </div>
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

      <header className="relative flex h-[400px] items-center overflow-hidden bg-gray-900">
        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8ed3890084?auto=format&fit=crop&w=1600&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-7xl px-4 text-white">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-rose-400">
            <ShieldCheck size={14} /> Verified Hub
          </div>
          <h1 className="mb-4 text-5xl font-black leading-tight">
            Verified <span className="text-rose-500">Wholesale</span> Hub
          </h1>
          <p className="mb-8 max-w-lg text-lg text-gray-300">
            Direct factory sourcing with on-ground quality verification and
            global logistics.
          </p>
          <button
            type="button"
            className="rounded-xl bg-rose-500 px-8 py-4 font-bold shadow-lg shadow-rose-500/20 transition-all hover:bg-rose-600"
          >
            Post Sourcing Request
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-2xl font-black">Industrial Clusters</h2>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="group flex items-center gap-1 font-bold text-rose-500"
          >
            Explore All Hubs
            <ChevronRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-6">
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.id}
              className="group cursor-pointer text-center"
              onClick={() => setIsOpen(true)}
            >
              <div className="mb-3 aspect-square overflow-hidden rounded-2xl shadow-sm ring-2 ring-transparent transition-all group-hover:shadow-md group-hover:ring-rose-500">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <span className="text-xs font-black uppercase tracking-tighter transition-colors group-hover:text-rose-500">
                {cat.name}
              </span>
            </div>
          ))}
        </div>

        <h2 className="mb-10 mt-24 text-2xl font-black">
          Trending Factory-Direct Deals
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-4">
          {PREMIUM_SUPPLIERS.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-3xl border border-gray-100 transition-all hover:shadow-xl"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img
                  src={product.image}
                  alt={product.productName}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.verified && (
                  <span className="absolute left-3 top-3 rounded bg-white/90 px-2 py-1 text-[10px] font-black text-green-600 shadow-sm backdrop-blur">
                    VERIFIED
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="mb-2 line-clamp-2 h-12 font-bold text-gray-900 transition-colors group-hover:text-rose-500">
                  {product.productName}
                </h3>
                <div className="mb-4 flex items-center gap-1">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-bold">{product.rating}</span>
                  <span className="ml-1 text-xs text-gray-400">
                    ({product.company})
                  </span>
                </div>
                <div className="text-xl font-black">
                  {product.price}
                  <span className="ml-1 text-[10px] uppercase text-gray-400">
                    {product.unit}
                  </span>
                </div>
                <button
                  type="button"
                  className="mt-4 w-full rounded-xl bg-gray-900 py-3 text-xs font-bold text-white shadow-lg transition-all hover:bg-rose-500 hover:shadow-rose-500/20 active:scale-95"
                >
                  Get Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-gray-950 px-4 py-12 text-gray-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <TradeMargLogo className="h-6 w-6" color="#F43F5E" />
            <span className="text-xl font-black text-white">
              Trade<span className="text-rose-500">Marg</span>
            </span>
          </div>
          <p className="text-xs">
            &copy; 2026 TradeMarg Global B2B Marketplace. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs font-bold uppercase tracking-widest">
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
