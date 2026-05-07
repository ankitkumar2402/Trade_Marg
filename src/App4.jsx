import { useEffect, useState } from 'react';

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

const ArrowRight = (props) => (
  <Icon {...props}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </Icon>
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

const Globe = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 0 20" />
    <path d="M12 2a15.3 15.3 0 0 0 0 20" />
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

const TrendingUp = (props) => (
  <Icon {...props}>
    <path d="m22 7-8.5 8.5-5-5L2 17" />
    <path d="M16 7h6v6" />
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

const CATEGORIES_DATA = [
  {
    id: 1,
    name: 'Fashion & Textiles',
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=300&q=80',
    items: [
      'Silk Sarees',
      'Cotton Fabrics',
      'Designer Suits',
      'Wholesale Yarn',
      'Uniforms',
      'Denim Rolls',
      'Ethnic Wear',
      'Textile Machinery'
    ]
  },
  {
    id: 2,
    name: 'Industrial Machinery',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=300&q=80',
    items: [
      'CNC Machines',
      'Lathe Machines',
      'Hydraulic Press',
      'Packaging Machines',
      'Laser Cutters',
      'Industrial Pumps',
      'Air Compressors',
      'Generators'
    ]
  },
  {
    id: 3,
    name: 'Medical & Healthcare',
    image:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=80',
    items: [
      'Hospital Beds',
      'Surgical Tools',
      'Diagnostic Kits',
      'MRI Machines',
      'Dental Chairs',
      'Medical Consumables',
      'Wheelchairs',
      'Laboratory Glassware'
    ]
  },
  {
    id: 4,
    name: 'Building & Construction',
    image:
      'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&w=300&q=80',
    items: [
      'TMT Bars',
      'Ready Mix Concrete',
      'Ceramic Tiles',
      'Paints & Coatings',
      'Sanitaryware',
      'Plywood',
      'Glass Blocks',
      'Structural Steel'
    ]
  },
  {
    id: 5,
    name: 'Electronics & IT',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=300&q=80',
    items: [
      'Laptops',
      'CCTV Cameras',
      'Solar Panels',
      'Networking Gear',
      'LED Displays',
      'PCB Assembly',
      'Lithium Batteries',
      'Smart Switches'
    ]
  },
  {
    id: 6,
    name: 'Food & Agriculture',
    image:
      'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=300&q=80',
    items: [
      'Organic Grains',
      'Spices & Herbs',
      'Cold Storage',
      'Farm Tractors',
      'Drip Irrigation',
      'Fertilizers',
      'Pulses',
      'Dried Fruits'
    ]
  },
  {
    id: 7,
    name: 'Home & Furniture',
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=80',
    items: [
      'Office Desks',
      'Luxury Sofas',
      'Dining Tables',
      'Mattresses',
      'Modular Kitchens',
      'Wall Decor',
      'Lighting Fixtures',
      'Carpets'
    ]
  },
  {
    id: 8,
    name: 'Beauty & Personal Care',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=300&q=80',
    items: [
      'Cosmetics',
      'Skin Care',
      'Hair Tools',
      'Saloon Furniture',
      'Organic Oils',
      'Perfumes',
      'Bath Products',
      'Spa Kits'
    ]
  },
  {
    id: 9,
    name: 'Packaging & Supplies',
    image:
      'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=300&q=80',
    items: [
      'Corrugated Boxes',
      'Stretch Film',
      'Glass Bottles',
      'Eco-friendly Bags',
      'Bubble Wrap',
      'Labels',
      'Paper Tubes',
      'Plastic Crates'
    ]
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

const CategoryOverlay = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm transition-opacity">
      <div className="absolute left-0 top-0 max-h-screen h-screen w-full overflow-y-auto bg-white shadow-2xl lg:h-auto">
        <div className="relative mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-8 top-6 z-10 rounded-full p-3 transition-colors hover:bg-gray-100"
          >
            <X size={24} className="text-gray-500" />
          </button>

          <div className="mb-10 flex items-center gap-4 border-b pb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-rose-500 text-xl font-black text-white shadow-lg">
              M
            </div>
            <div>
              <h2 className="text-2xl font-black leading-none text-gray-900">
                Industry Directory
              </h2>
              <p className="mt-1 text-sm font-bold uppercase tracking-widest text-gray-500">
                TradeMarg Premium Sourcing
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES_DATA.map((category) => (
              <div key={category.id} className="group">
                <div className="flex gap-5">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-gray-100 shadow-lg transition-colors group-hover:border-rose-200">
                    <img
                      src={category.image}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-4 flex cursor-pointer items-center gap-2 text-sm font-black uppercase tracking-tight text-gray-900 transition-colors group-hover:text-rose-500">
                      {category.name} <ChevronRight size={14} />
                    </h3>
                    <ul className="grid grid-cols-1 gap-2.5">
                      {category.items.map((item) => (
                        <li
                          key={item}
                          className="flex cursor-pointer items-center gap-2 text-[13px] font-medium text-gray-500 transition-colors hover:text-rose-500"
                        >
                          <div className="h-1 w-1 shrink-0 rounded-full bg-gray-300 group-hover:bg-rose-300" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="mt-5 rounded px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 transition-all hover:bg-rose-50"
                    >
                      Browse All Sub-Categories
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-gray-100 bg-gray-50 p-8 md:flex-row">
            <div className="flex items-center gap-4">
              <Globe className="text-rose-500" size={32} />
              <div>
                <h4 className="font-bold text-gray-900">Custom Global Sourcing</h4>
                <p className="text-sm text-gray-500">
                  Can't find a specific industry? Our experts will source it for
                  you.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="rounded-full bg-gray-900 px-8 py-3 text-xs font-black uppercase tracking-widest text-white transition-colors hover:bg-black"
            >
              Talk to Expert
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const TopBanner = () => (
  <div className="hidden items-center justify-between bg-gray-950 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 md:flex">
    <div className="flex gap-8">
      <span className="flex cursor-pointer items-center gap-1.5 transition-colors hover:text-rose-500">
        <TrendingUp size={12} /> Markets Today
      </span>
      <span className="cursor-pointer transition-colors hover:text-rose-500">
        Sell on TradeMarg
      </span>
      <span className="cursor-pointer transition-colors hover:text-rose-500">
        Download App
      </span>
    </div>
    <div className="flex gap-6">
      <span className="flex cursor-pointer items-center gap-1.5 hover:text-white">
        <PhoneCall size={12} /> 1800-MARG-99
      </span>
      <span className="flex cursor-pointer items-center gap-1.5 hover:text-white">
        <Mail size={12} /> help@trademarg.com
      </span>
      <span className="text-gray-600">|</span>
      <span className="cursor-pointer text-white hover:text-rose-500">
        Login / Register
      </span>
    </div>
  </div>
);

const Navbar = () => (
  <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
    <div className="mx-auto max-w-7xl px-4 py-4 lg:px-8">
      <div className="flex items-center justify-between gap-4 lg:gap-12">
        <div className="flex items-center gap-4">
          <Menu className="cursor-pointer text-gray-700 lg:hidden" size={24} />
          <div className="flex cursor-pointer items-center gap-1.5 text-2xl font-black tracking-tight text-gray-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500 text-xl text-white shadow-lg shadow-rose-500/20">
              M
            </span>
            <div className="flex flex-col leading-none">
              <span className="tracking-tighter">
                TRADE<span className="text-rose-500">MARG</span>
              </span>
              <span className="mt-1 text-[9px] font-black uppercase tracking-[0.3em] text-gray-400">
                Wholesale Premium
              </span>
            </div>
          </div>
        </div>

        <div className="group relative hidden max-w-4xl flex-1 items-center lg:flex">
          <div className="flex w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50 transition-all duration-300 focus-within:border-rose-400 focus-within:bg-white focus-within:shadow-2xl">
            <div className="group/loc flex cursor-pointer items-center border-r border-gray-200 px-4 hover:bg-gray-100">
              <MapPin size={16} className="mr-2 text-rose-500" />
              <div className="flex flex-col">
                <span className="text-[9px] font-black uppercase leading-none text-gray-400">
                  Location
                </span>
                <span className="whitespace-nowrap text-xs font-bold text-gray-800">
                  All India
                </span>
              </div>
              <ChevronDown
                size={14}
                className="ml-3 text-gray-400 group-hover/loc:text-rose-500"
              />
            </div>

            <div className="flex flex-1 items-center px-4">
              <Search size={18} className="mr-3 text-gray-400" />
              <input
                type="text"
                placeholder="Find bulk machines, fabrics, medical kits..."
                className="w-full bg-transparent py-3.5 text-sm font-medium focus:outline-none"
              />
            </div>

            <button
              type="button"
              className="flex items-center justify-center border-l border-gray-800 bg-gray-900 px-8 text-xs font-black uppercase tracking-widest text-white transition-all hover:bg-rose-600"
            >
              Search
            </button>
          </div>
        </div>

        <div className="flex items-center gap-8 text-gray-700">
          <div className="group hidden cursor-pointer flex-col items-center transition-colors hover:text-rose-500 md:flex">
            <User size={22} className="transition-transform group-hover:-translate-y-0.5" />
            <span className="mt-1.5 text-[10px] font-black uppercase tracking-tighter">
              Profile
            </span>
          </div>
          <div className="group hidden cursor-pointer flex-col items-center transition-colors hover:text-rose-500 md:flex">
            <Heart
              size={22}
              className="transition-transform group-hover:-translate-y-0.5"
            />
            <span className="mt-1.5 text-[10px] font-black uppercase tracking-tighter">
              Shortlist
            </span>
          </div>
          <div className="group relative flex cursor-pointer flex-col items-center transition-colors hover:text-rose-500">
            <div className="relative transition-transform group-hover:-translate-y-0.5">
              <ShoppingBag size={22} />
              <span className="absolute -right-2 -top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-white bg-rose-500 text-[9px] font-black text-white">
                2
              </span>
            </div>
            <span className="mt-1.5 hidden text-[10px] font-black uppercase tracking-tighter md:block">
              Quotes
            </span>
          </div>
        </div>
      </div>

      <div className="relative mt-4 lg:hidden">
        <input
          type="text"
          placeholder="Search items..."
          className="w-full rounded-xl border-2 border-gray-100 bg-gray-50 py-3 pl-11 pr-4 text-sm font-medium focus:border-rose-400 focus:outline-none"
        />
        <Search size={18} className="absolute left-4 top-3.5 text-gray-400" />
      </div>
    </div>
  </nav>
);

const CategoryMenu = ({ onOpenCategories }) => (
  <div className="relative z-40 hidden border-b border-gray-100 bg-white shadow-sm lg:block">
    <div className="mx-auto flex max-w-7xl justify-between px-8">
      {CATEGORIES_DATA.slice(0, 6).map((category) => (
        <div
          key={category.id}
          onClick={onOpenCategories}
          className="cursor-pointer border-b-2 border-transparent py-4 text-[11px] font-black uppercase tracking-[0.15em] text-gray-600 transition-all hover:border-rose-500 hover:text-rose-500"
        >
          {category.name}
        </div>
      ))}
      <button
        type="button"
        onClick={onOpenCategories}
        className="group flex cursor-pointer items-center gap-1.5 py-4 text-[11px] font-black uppercase tracking-[0.15em] text-rose-500"
      >
        View Directory
        <div className="rounded bg-rose-500 p-0.5 text-white transition-transform group-hover:translate-x-1">
          <ChevronRight size={12} strokeWidth={3} />
        </div>
      </button>
    </div>
  </div>
);

const HeroSection = () => (
  <div className="group relative h-[380px] w-full overflow-hidden bg-gray-900 lg:h-[580px]">
    <img
      src="https://images.unsplash.com/photo-1586528116311-ad8ed3890084?auto=format&fit=crop&w=1600&q=80"
      alt="Hero Banner"
      className="absolute inset-0 h-full w-full scale-105 object-cover opacity-60 transition-transform duration-[4s] group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/40 to-transparent" />
    <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 lg:px-8">
      <div className="max-w-2xl">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-0.5 w-10 rounded-full bg-rose-500" />
          <span className="text-[11px] font-black uppercase tracking-[0.4em] text-white">
            Marg-Verified Excellence
          </span>
        </div>
        <h1 className="mb-8 text-5xl font-black leading-tight tracking-tighter text-white lg:text-7xl">
          Global Sourcing,
          <br />
          Made <span className="italic text-rose-500">Seamless.</span>
        </h1>
        <p className="mb-12 max-w-lg text-base font-medium leading-relaxed text-gray-300 lg:text-xl">
          The ultimate B2B platform for premium wholesale trading. Connect with
          5,000+ verified factories across India.
        </p>
        <div className="flex flex-wrap gap-5">
          <button
            type="button"
            className="flex transform items-center gap-3 rounded-xl bg-rose-500 px-12 py-4 text-xs font-black uppercase tracking-[0.2em] text-white shadow-2xl shadow-rose-500/40 transition-all hover:bg-rose-600 active:scale-95"
          >
            Post Requirement <ArrowRight size={18} />
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-12 py-4 text-xs font-black uppercase tracking-[0.2em] text-white backdrop-blur-xl transition-all hover:bg-white/20"
          >
            <Award size={18} className="text-rose-400" /> Join as Supplier
          </button>
        </div>
      </div>
    </div>
  </div>
);

const CategoryGrid = ({ onOpenCategories }) => (
  <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
    <div className="mb-12 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
      <div>
        <h2 className="text-4xl font-black uppercase tracking-tighter text-gray-900">
          Industry Clusters
        </h2>
        <p className="mt-2 flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-500 md:justify-start">
          <TrendingUp size={16} className="text-green-500" /> High demand
          categories this month
        </p>
      </div>
      <button
        type="button"
        onClick={onOpenCategories}
        className="rounded-full border-2 border-rose-100 px-8 py-3 text-xs font-black uppercase tracking-[0.2em] text-rose-500 transition-all hover:bg-rose-50"
      >
        Explore Entire Directory
      </button>
    </div>

    <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
      {CATEGORIES_DATA.slice(0, 6).map((cat) => (
        <div
          key={cat.id}
          className="group cursor-pointer"
          onClick={onOpenCategories}
        >
          <div className="relative mb-5 aspect-square overflow-hidden rounded-[2rem] bg-gray-100 shadow-xl ring-1 ring-black/5">
            <img
              src={cat.image}
              alt={cat.name}
              className="h-full w-full object-cover transition-transform duration-[1s] group-hover:scale-110"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="mb-1 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                Explore
              </span>
              <p className="text-xs font-medium leading-none text-white">
                {cat.items.length} Industries
              </p>
            </div>
          </div>
          <h3 className="text-center text-[11px] font-black uppercase leading-relaxed tracking-[0.15em] text-gray-900 transition-colors group-hover:text-rose-500">
            {cat.name}
          </h3>
        </div>
      ))}
    </div>
  </section>
);

const ProductCard = ({ product }) => (
  <div className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-gray-100 bg-white transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)]">
    <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
      <img
        src={product.image}
        alt={product.productName}
        className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
      />
      <div className="absolute left-5 top-5 flex flex-col gap-2">
        {product.verified && (
          <span className="flex w-max items-center gap-1.5 rounded-full border border-white/20 bg-black/90 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-white shadow-lg backdrop-blur-md">
            <ShieldCheck size={12} className="text-green-400" /> Verified
          </span>
        )}
      </div>
      <button
        type="button"
        className="absolute right-5 top-5 rounded-full bg-white/95 p-2.5 text-gray-400 shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-white hover:text-rose-500 active:scale-90"
      >
        <Heart size={18} />
      </button>
    </div>

    <div className="flex flex-1 flex-col p-8">
      <h3 className="mb-4 line-clamp-2 h-12 cursor-pointer text-base font-black leading-tight tracking-tight text-gray-900 transition-colors group-hover:text-rose-500">
        {product.productName}
      </h3>

      <div className="mt-auto">
        <div className="mb-6 flex items-center gap-2">
          <div className="flex flex-col">
            <span className="mb-1 text-[10px] font-black uppercase leading-none tracking-widest text-gray-400">
              Starting from
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-gray-900">
                {product.price}
              </span>
              <span className="text-xs font-bold uppercase text-gray-400">
                {product.unit}
              </span>
            </div>
          </div>
          <span className="ml-auto rounded-full border border-gray-100 bg-gray-50 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-gray-400">
            Min: {product.minOrder}
          </span>
        </div>

        <div className="mb-6 rounded-2xl bg-gray-50/80 p-4 transition-colors duration-500 group-hover:bg-rose-50">
          <p className="mb-2 truncate text-[11px] font-black uppercase tracking-tight text-gray-800">
            {product.company}
          </p>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-gray-500">
              <MapPin size={12} className="text-rose-400" /> {product.location}
            </span>
            <div className="flex items-center gap-1.5 rounded-lg border border-gray-100 bg-white px-2 py-1 shadow-sm">
              <Star size={10} className="fill-yellow-500 text-yellow-500" />
              <span className="text-[10px] font-black text-gray-900">
                {product.rating}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            className="flex-1 rounded-xl border-2 border-gray-900 bg-white py-4 text-[10px] font-black uppercase tracking-widest text-gray-900 transition-all hover:bg-gray-900 hover:text-white"
          >
            Details
          </button>
          <button
            type="button"
            className="flex-1 rounded-xl bg-rose-500 py-4 text-[10px] font-black uppercase tracking-widest text-white shadow-xl shadow-rose-500/20 transition-all hover:bg-rose-600 active:scale-95"
          >
            Get Quote
          </button>
        </div>
      </div>
    </div>
  </div>
);

const TrendingSuppliers = () => (
  <section className="border-y border-gray-100 bg-gray-100/50 py-28">
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-xl">
          <h2 className="mb-4 text-5xl font-black uppercase leading-none tracking-tighter text-gray-900">
            Elite Manufacturers
          </h2>
          <p className="text-lg font-medium leading-relaxed text-gray-500">
            Sourced directly from ISO-certified factories. Quality assured, price
            protected.
          </p>
        </div>
        <button
          type="button"
          className="rounded-xl bg-gray-950 px-10 py-4 text-xs font-black uppercase tracking-[0.2em] text-white shadow-xl shadow-black/10 transition-all hover:bg-black"
        >
          Browse Global Suppliers
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {PREMIUM_SUPPLIERS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  </section>
);

const FeaturesSection = () => (
  <section className="mx-auto max-w-7xl px-4 py-32 lg:px-8">
    <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
      <div className="group flex flex-col items-center text-center">
        <div className="mb-8 flex h-24 w-24 rotate-6 items-center justify-center rounded-[2.5rem] bg-rose-50 text-rose-500 shadow-2xl shadow-rose-500/10 transition-all duration-700 group-hover:rotate-0 group-hover:bg-rose-500 group-hover:text-white">
          <ShieldCheck size={48} strokeWidth={1.5} />
        </div>
        <h3 className="mb-4 text-xl font-black uppercase tracking-tight text-gray-900">
          Verified Verification
        </h3>
        <p className="px-4 text-sm font-medium leading-relaxed text-gray-500">
          Our 'Ground-Check' team visits factories to verify manufacturing
          capabilities and export licenses.
        </p>
      </div>
      <div className="group flex flex-col items-center text-center">
        <div className="mb-8 flex h-24 w-24 -rotate-6 items-center justify-center rounded-[2.5rem] bg-blue-50 text-blue-500 shadow-2xl shadow-blue-500/10 transition-all duration-700 group-hover:rotate-0 group-hover:bg-blue-500 group-hover:text-white">
          <Globe size={48} strokeWidth={1.5} />
        </div>
        <h3 className="mb-4 text-xl font-black uppercase tracking-tight text-gray-900">
          Export-Ready
        </h3>
        <p className="px-4 text-sm font-medium leading-relaxed text-gray-500">
          Focused on bulk orders with full logistics support for domestic and
          international freight.
        </p>
      </div>
      <div className="group flex flex-col items-center text-center">
        <div className="mb-8 flex h-24 w-24 rotate-12 items-center justify-center rounded-[2.5rem] bg-green-50 text-green-500 shadow-2xl shadow-green-500/10 transition-all duration-700 group-hover:rotate-0 group-hover:bg-green-500 group-hover:text-white">
          <PhoneCall size={48} strokeWidth={1.5} />
        </div>
        <h3 className="mb-4 text-xl font-black uppercase tracking-tight text-gray-900">
          Sourcing Concierge
        </h3>
        <p className="px-4 text-sm font-medium leading-relaxed text-gray-500">
          White-glove sourcing service for complex custom manufacturing
          requirements. 24/7 priority support.
        </p>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-950 pb-16 pt-32 text-gray-300">
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <div className="mb-24 grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="mb-8 flex items-center gap-2 text-3xl font-black tracking-tighter text-white">
            <span className="mr-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500 text-2xl text-white shadow-xl">
              M
            </span>
            TRADE<span className="text-rose-500">MARG</span>
          </div>
          <p className="mb-10 max-w-sm text-sm font-medium leading-loose text-gray-400">
            The standard for premium B2B wholesale. We bridge the gap between
            global demand and high-quality Indian manufacturing through rigorous
            verification.
          </p>
          <div className="flex gap-5">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="group flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-all duration-500 hover:border-rose-500 hover:bg-rose-500"
              >
                <div className="h-6 w-6 rounded-sm bg-gray-600 transition-colors group-hover:bg-white" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-8 text-[11px] font-black uppercase tracking-[0.4em] text-white">
            Sourcing
          </h4>
          <ul className="space-y-5 text-xs font-black uppercase tracking-widest text-gray-500">
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Elite Brands
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Post RFQ
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Verification
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Escrow Protection
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-8 text-[11px] font-black uppercase tracking-[0.4em] text-white">
            Supplying
          </h4>
          <ul className="space-y-5 text-xs font-black uppercase tracking-widest text-gray-500">
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Apply as Factory
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Wholesale Portal
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Marg-Ads
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                CRM Tools
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-8 text-[11px] font-black uppercase tracking-[0.4em] text-white">
            Governance
          </h4>
          <ul className="space-y-5 text-xs font-black uppercase tracking-widest text-gray-500">
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                ISO Compliance
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Privacy Ops
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Trade Terms
              </a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-rose-400">
                Ethics Code
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-10 border-t border-white/5 pt-16 text-[11px] font-black uppercase tracking-[0.3em] text-gray-600 md:flex-row">
        <div className="flex flex-col items-center gap-4 md:flex-row">
          <p>&copy; 2026 TRADEMARG TECHNOLOGIES PVT LTD.</p>
          <span className="hidden text-gray-800 md:inline">•</span>
          <span className="text-rose-900/50">HQ: Bengaluru, India</span>
        </div>
        <div className="flex gap-10">
          <a href="#" className="transition-colors hover:text-white">
            Sitemap
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Accessibility
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Support
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        setIsCategoriesOpen(false);
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans text-gray-900 antialiased selection:bg-rose-500 selection:text-white">
      <CategoryOverlay
        isOpen={isCategoriesOpen}
        onClose={() => setIsCategoriesOpen(false)}
      />

      <TopBanner />
      <Navbar />
      <CategoryMenu onOpenCategories={() => setIsCategoriesOpen(true)} />

      <main>
        <HeroSection />
        <CategoryGrid onOpenCategories={() => setIsCategoriesOpen(true)} />
        <TrendingSuppliers />
        <FeaturesSection />
      </main>

      <Footer />
    </div>
  );
}
