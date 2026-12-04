/* ============================================================
   ValueStockVault — departments and product range
   Add, remove or edit lines here; the catalogue updates itself.
   Product fields: name, cat (department id), pack (units per case),
   size, ean (barcode), stock ('in' or 'low').
   The products below are SAMPLES — replace with your real range.
   ============================================================ */
window.VSV_CATS = [
  { id: 'beauty',     name: 'Health & Beauty',      d: 'Skincare, haircare, oral care',     c: '#e86aa6' },
  { id: 'house',      name: 'Household & Cleaning', d: 'Detergents, cleaners, paper',       c: '#2bb3a3' },
  { id: 'grocery',    name: 'Food & Drink',         d: 'Snacks, drinks, cupboard staples',  c: '#f2a33a' },
  { id: 'baby',       name: 'Baby Care',            d: 'Wipes, nappies, feeding',           c: '#7aa7ff' },
  { id: 'kitchen',    name: 'Home & Kitchen',       d: 'Foils, storage, utensils',          c: '#a77bf0' },
  { id: 'stationery', name: 'Stationery',           d: 'Pens, paper, office supplies',      c: '#ef5b4c' }
];

window.VSV_PRODUCTS = [
  { id: 'P1',  name: 'Moisturising Hand Cream 75ml',  cat: 'beauty',     pack: 12, size: '75ml',       ean: '5000000000011', stock: 'in'  },
  { id: 'P2',  name: 'Anti-Dandruff Shampoo 400ml',   cat: 'beauty',     pack: 6,  size: '400ml',      ean: '5000000000028', stock: 'in'  },
  { id: 'P3',  name: 'Whitening Toothpaste 100ml',    cat: 'beauty',     pack: 12, size: '100ml',      ean: '5000000000035', stock: 'low' },
  { id: 'P4',  name: 'Shower Gel Assorted 250ml',     cat: 'beauty',     pack: 6,  size: '250ml',      ean: '5000000000042', stock: 'in'  },
  { id: 'P5',  name: 'Bio Laundry Liquid 40 Wash',    cat: 'house',      pack: 4,  size: '1.4L',       ean: '5000000000059', stock: 'in'  },
  { id: 'P6',  name: 'Multi-Surface Spray 750ml',     cat: 'house',      pack: 8,  size: '750ml',      ean: '5000000000066', stock: 'in'  },
  { id: 'P7',  name: 'Kitchen Roll 2-Pack',           cat: 'house',      pack: 12, size: '2 rolls',    ean: '5000000000073', stock: 'low' },
  { id: 'P8',  name: 'Washing-Up Liquid 900ml',       cat: 'house',      pack: 8,  size: '900ml',      ean: '5000000000080', stock: 'in'  },
  { id: 'P9',  name: 'Sea Salt Crisps 150g',          cat: 'grocery',    pack: 12, size: '150g',       ean: '5000000000097', stock: 'in'  },
  { id: 'P10', name: 'Sparkling Water 500ml',         cat: 'grocery',    pack: 24, size: '500ml',      ean: '5000000000103', stock: 'in'  },
  { id: 'P11', name: 'Basmati Rice 1kg',              cat: 'grocery',    pack: 10, size: '1kg',        ean: '5000000000110', stock: 'in'  },
  { id: 'P12', name: 'Sensitive Baby Wipes 64s',      cat: 'baby',       pack: 12, size: '64 wipes',   ean: '5000000000127', stock: 'in'  },
  { id: 'P13', name: 'Nappies Size 4 Jumbo',          cat: 'baby',       pack: 4,  size: '40 pack',    ean: '5000000000134', stock: 'low' },
  { id: 'P14', name: 'Baby Bottle 260ml',             cat: 'baby',       pack: 6,  size: '260ml',      ean: '5000000000141', stock: 'in'  },
  { id: 'P15', name: 'Aluminium Foil 30m',            cat: 'kitchen',    pack: 10, size: '30m',        ean: '5000000000158', stock: 'in'  },
  { id: 'P16', name: 'Food Storage Bags 50s',         cat: 'kitchen',    pack: 12, size: '50 bags',    ean: '5000000000165', stock: 'in'  },
  { id: 'P17', name: 'Ballpoint Pens Blue 10pk',      cat: 'stationery', pack: 20, size: '10 pens',    ean: '5000000000172', stock: 'in'  },
  { id: 'P18', name: 'A4 Copier Paper 500 Sheets',    cat: 'stationery', pack: 5,  size: '500 sheets', ean: '5000000000189', stock: 'in'  }
];
