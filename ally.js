/* ==========================================================================
   SUPERMARKET — Complete Interactive E-Commerce & Bilingual Application
   Supports: 5 Pages, Cart & Checkout, Order Tracking, Seller Portal + Image Upload,
   Customer Auth, Search & Filters, WhatsApp Integration, English & Somali Translation
   ========================================================================== */

(function () {
  "use strict";

  const CONTACT_PHONE = "0112468343";
  const WHATSAPP_NUMBER = "254707077121"; // Displays as 0707077121

  /* ==================== CATEGORIES ==================== */
  const CATEGORIES = [
    { id: "all", icon: "🏪", theme: "green", label: { en: "All Products", so: "Dhammaan Alaabta" } },
    { id: "groceries", icon: "🌾", theme: "yellow", label: { en: "Groceries & Food", so: "Raashinka & Cuntada" } },
    { id: "fruits", icon: "🍎", theme: "green", label: { en: "Fruits & Vegetables", so: "Miraha & Khudaarta" } },
    { id: "drinks", icon: "🥤", theme: "blue", label: { en: "Drinks & Beverages", so: "Cabitaanka & Sharaabka" } },
    { id: "electronics", icon: "🎧", theme: "blue", label: { en: "Electronics", so: "Qalabka Korontada" } },
    { id: "clothes", icon: "👕", theme: "yellow", label: { en: "Clothes & Fashion", so: "Dharka & Moodada" } },
    { id: "household", icon: "🧴", theme: "green", label: { en: "Household Products", so: "Alaabta Guriga" } }
  ];

  /* ==================== BILINGUAL DICTIONARY ==================== */
  const I18N = {
    en: {
      "top.phoneLabel": "Phone:",
      "top.whatsappLabel": "WhatsApp:",
      "top.promo": "✨ Free delivery on orders over $35 • Use code FRESH10 for 10% off!",
      "brand.tagline": "Fresh • Smart • Everyday",
      "search.placeholder": "Search groceries, fruits, electronics, clothes...",
      "search.button": "Search",
      "nav.home": "Home",
      "nav.products": "Products",
      "nav.shopping": "Online Shopping",
      "nav.sell": "Sell Products",
      "nav.about": "About & Contact",
      "auth.signIn": "Sign In",
      "auth.loginTab": "Customer Login",
      "auth.registerTab": "Create Account",
      "auth.password": "Password",
      "auth.loginBtn": "Sign In",
      "auth.demoBtn": "Quick Demo Customer Sign In",
      "auth.registerBtn": "Create Account",
      "auth.myOrders": "📦 View My Orders",
      "auth.logout": "Sign Out",
      "cart.label": "Cart",
      "cart.drawerTitle": "Your Cart",
      "cart.proceedCheckout": "Proceed to Checkout →",
      "home.heroPill": "Welcome to SUPERMARKET • Online & Fresh Daily",
      "home.heroTitle": "Fresh Groceries & Everyday Essentials Delivered Fast",
      "home.heroSubtitle": "Shop organic fruits, pantry staples, chilled beverages, smart electronics, stylish fashion, and household essentials—or register as a seller and grow your store with us.",
      "home.shopNow": "Shop Now",
      "home.sellWithUs": "Sell Products",
      "home.whatsappOrder": "WhatsApp Order",
      "home.trustDelivery": "Express 1-Hr Delivery",
      "home.trustFresh": "100% Farm Fresh",
      "home.trustSecure": "Secure Checkout",
      "home.flashBadgeTitle": "Today's Deal",
      "home.flashBadgeSub": "Up to 30% Off Fresh Picks",
      "home.happyCustomers": "12,500+ Happy Shoppers",
      "home.specialOfferTag": "SPECIAL OFFERS",
      "home.specialOfferTitle": "Weekly Super Saver Deals — Extra 10% Off!",
      "home.specialOfferDesc": "Apply promo code FRESH10 at checkout on groceries, fruits, drinks & home essentials.",
      "home.hrs": "Hrs",
      "home.mins": "Min",
      "home.secs": "Sec",
      "home.copyPromo": "Copy FRESH10",
      "home.catEyebrow": "BROWSE AISLES",
      "home.catTitle": "Popular Product Categories",
      "home.viewAll": "View All Products",
      "home.featEyebrow": "HANDPICKED FOR YOU",
      "home.featTitle": "Featured Products & Special Deals",
      "home.exploreCatalog": "Explore Full Catalog",
      "home.promoBuyTitle": "Shop Everything in One Place",
      "home.promoBuyDesc": "From farm-fresh produce and cold drinks to smart gadgets and wardrobe staples—add to cart and track delivery live.",
      "home.goToCart": "Go to Online Shopping",
      "home.promoSellTitle": "Sell Your Products on SUPERMARKET",
      "home.promoSellDesc": "Are you a farmer, merchant, or brand? Register your seller store in seconds, upload product photos, and reach thousands of buyers.",
      "home.startSelling": "Start Selling Today",
      "products.badge": "ALL SUPERMARKET AISLES",
      "products.title": "Fresh & Quality Products",
      "products.subtitle": "Browse groceries, fruits & vegetables, beverages, electronics, fashion, and household products.",
      "products.searchPlaceholder": "Filter products by name or description...",
      "products.sortBy": "Sort by:",
      "products.resetFilters": "Reset Filters",
      "sort.featured": "Featured",
      "sort.priceAsc": "Price: Low to High",
      "sort.priceDesc": "Price: High to Low",
      "sort.rating": "Top Rated",
      "shopping.badge": "CART • CHECKOUT • TRACKING",
      "shopping.title": "Online Shopping & Checkout",
      "shopping.subtitle": "Review your cart, choose delivery & secure payment, and track your orders in real time.",
      "shopping.tabCart": "Shopping Cart & Checkout",
      "shopping.tabTracking": "Order Tracking",
      "shopping.yourCart": "Your Shopping Cart",
      "shopping.clearCart": "Clear Cart",
      "shopping.orderSummary": "Order Summary",
      "shopping.promoPlaceholder": "Promo code (e.g. FRESH10)",
      "shopping.apply": "Apply",
      "shopping.subtotal": "Subtotal",
      "shopping.deliveryFee": "Delivery Fee",
      "shopping.discount": "Discount (FRESH10)",
      "shopping.total": "Total",
      "shopping.deliveryDetails": "Delivery Address & Payment",
      "shopping.deliveryOption": "Delivery Option",
      "shopping.stdDelivery": "Standard Delivery",
      "shopping.stdTime": "2–4 Hours ($2.99, Free >$35)",
      "shopping.expDelivery": "Express Delivery",
      "shopping.expTime": "Under 60 Mins ($5.99)",
      "shopping.pickup": "Store Pickup",
      "shopping.pickupTime": "Ready in 30 Mins (Free)",
      "shopping.paymentMethod": "Secure Payment Option",
      "shopping.payMobile": "Mobile Money (EVC / Zaad / M-Pesa)",
      "shopping.payCard": "Debit / Credit Card",
      "shopping.payCod": "Cash on Delivery",
      "shopping.mobilePayNum": "Mobile Money Number",
      "shopping.cardNum": "Card Number (Encrypted SSL)",
      "shopping.sslNote": "256-bit SSL Secure Payment • Protected Buyer Guarantee",
      "shopping.placeOrder": "Place Order Securely",
      "tracking.title": "Track Your Order",
      "tracking.subtitle": "Enter your Order ID below to check live preparation and delivery status.",
      "tracking.trackBtn": "Track Order",
      "tracking.recentOrders": "Your Recent Orders",
      "sell.badge": "SELLER MARKETPLACE PORTAL",
      "sell.title": "Sell Your Products on SUPERMARKET",
      "sell.subtitle": "Register your store, upload product images, set prices, and manage inventory effortlessly.",
      "sell.whyBadge": "GROW YOUR BUSINESS",
      "sell.whyTitle": "Why Sell on SUPERMARKET?",
      "sell.ben1Title": "Instant Storefront",
      "sell.ben1Desc": "Go live immediately—your products appear directly in the main SUPERMARKET catalog.",
      "sell.ben2Title": "Easy Photo Upload",
      "sell.ben2Desc": "Upload crisp product photos from your phone or computer with live preview.",
      "sell.ben3Title": "Fast & Secure Payouts",
      "sell.ben3Desc": "Receive earnings via Mobile Money or bank transfer with transparent tracking.",
      "sell.ben4Title": "Dedicated Seller Support",
      "sell.ben4Desc": "24/7 assistance via WhatsApp on 0707077121.",
      "sell.regTitle": "Seller Store Registration",
      "sell.regSubtitle": "Create your seller profile to unlock the Seller Dashboard.",
      "sell.storeName": "Store / Business Name",
      "sell.ownerName": "Owner Full Name",
      "sell.specialty": "Main Category",
      "sell.regSubmit": "Register & Open Seller Dashboard",
      "sell.verifiedSeller": "Verified Seller",
      "sell.switchStore": "Switch / Edit Store",
      "sell.kpiProducts": "Listed Products",
      "sell.kpiActive": "Active Listings",
      "sell.kpiStock": "Total Units in Stock",
      "sell.kpiValue": "Inventory Value",
      "sell.addProductTitle": "Add New Product",
      "sell.editProductTitle": "Edit Product",
      "sell.cancelEdit": "Cancel Edit",
      "sell.uploadImage": "Product Image",
      "sell.uploadHint": "Click or drag & drop product photo here",
      "sell.uploadFormats": "PNG, JPG, WEBP supported",
      "sell.orSampleImg": "Or quick sample:",
      "sell.prodName": "Product Name",
      "sell.prodCategory": "Category",
      "sell.prodPrice": "Price ($ USD)",
      "sell.prodOldPrice": "Compare Price ($ Optional)",
      "sell.prodStock": "Stock Quantity",
      "sell.prodDesc": "Product Description",
      "sell.publishBtn": "Publish Product to Store",
      "sell.updateBtn": "Save Product Changes",
      "sell.manageTitle": "Manage Your Products",
      "about.badge": "OUR STORY & SUPPORT",
      "about.title": "About SUPERMARKET & Contact Us",
      "about.subtitle": "Connecting local farmers, trusted brands, and families with fresh food and everyday essentials.",
      "about.missionEyebrow": "OUR MISSION",
      "about.missionTitle": "Making Fresh, Affordable Quality Accessible to Every Home",
      "about.missionText1": "At SUPERMARKET, we believe grocery and household shopping should be joyful, fast, and fair. We partner directly with local growers, verified food producers, and electronics & fashion merchants to bring unbeatable value straight to your doorstep.",
      "about.missionText2": "Whether you are ordering weekly family groceries or launching your own online storefront, our bilingual platform empowers buyers and sellers across the community.",
      "about.statQuality": "Quality Checked",
      "about.statAisles": "Product Aisles",
      "about.statSupport": "WhatsApp Care",
      "about.callUs": "Direct Customer Care Line",
      "about.callHours": "Available Daily: 7:00 AM – 10:00 PM",
      "about.callNowBtn": "Call 0112468343 Now",
      "about.whatsappUs": "Instant WhatsApp Support & Orders",
      "about.whatsappHours": "Fast replies for orders, tracking & seller help",
      "about.chatWhatsappBtn": "Chat on WhatsApp",
      "about.visitUs": "Flagship Supermarket & Pickup Hub",
      "about.addressTitle": "SUPERMARKET Central Plaza",
      "about.addressDesc": "Main Market Avenue, Ground Floor • Open Mon–Sun, 7:00 AM – 10:30 PM",
      "about.formTitle": "Send Us a Message",
      "about.formSub": "Have a question about a product, bulk order, or selling? Write to us below.",
      "about.subject": "Subject",
      "about.message": "Message",
      "about.sendMessage": "Send Message",
      "about.sendViaWa": "Send via WhatsApp",
      "about.locationTitle": "Our Store Location & Delivery Zones",
      "about.zone1": "Express Zone (15–30m)",
      "about.zone2": "Citywide Delivery (1–3h)",
      "about.monSat": "Mon – Sat",
      "about.sunday": "Sunday",
      "about.hotline": "Hotline",
      "footer.about": "Your trusted neighborhood & online supermarket for fresh food, drinks, electronics, fashion, and home care.",
      "footer.quickLinks": "Quick Links",
      "footer.categories": "Categories",
      "footer.paymentTitle": "Accepted Payments",
      "footer.copyright": "© 2026 SUPERMARKET. All rights reserved.",
      "footer.bilingual": "Available in English 🇬🇧 & Somali 🇸🇴",
      "wa.float": "WhatsApp Support",
      "form.fullName": "Full Name",
      "form.phone": "Phone Number",
      "form.city": "City / District",
      "form.streetAddress": "Street Address & Landmark",
      "form.email": "Email Address",
      "form.emailOrPhone": "Email or Phone",
      "cat.groceries": "Groceries & Food",
      "cat.fruits": "Fruits & Vegetables",
      "cat.drinks": "Drinks & Beverages",
      "cat.electronics": "Electronics",
      "cat.clothes": "Clothes & Fashion",
      "cat.household": "Household Products",
      "btn.addToCart": "Add to Cart",
      "btn.buyNow": "Buy Now",
      "btn.remove": "Remove",
      "btn.edit": "Edit",
      "btn.delete": "Delete",
      "btn.pause": "Pause",
      "btn.activate": "Activate",
      "btn.shopProducts": "Browse Products",
      "msg.showingCount": "Showing {n} products",
      "msg.emptyCart": "Your shopping cart is empty.",
      "msg.emptyCartSub": "Discover fresh groceries, fruits, electronics, and more!",
      "msg.addedToCart": "Added \"{name}\" to your cart!",
      "msg.promoApplied": "Promo code FRESH10 applied (10% off)!",
      "msg.promoInvalid": "Invalid promo code. Try FRESH10.",
      "msg.promoCopied": "Promo code FRESH10 copied!",
      "msg.cartCleared": "Shopping cart cleared.",
      "msg.orderEmpty": "Please add at least one item before placing an order.",
      "msg.orderPlaced": "Order {id} placed successfully! Track your delivery below.",
      "msg.loggedIn": "Welcome back, {name}!",
      "msg.registered": "Account created! Welcome to SUPERMARKET, {name}.",
      "msg.loggedOut": "Signed out successfully.",
      "msg.sellerRegistered": "Store \"{store}\" is now live! Start adding products.",
      "msg.productPublished": "Product \"{name}\" published to SUPERMARKET!",
      "msg.productUpdated": "Product \"{name}\" updated!",
      "msg.productDeleted": "Product deleted from your store.",
      "msg.contactSent": "Thank you! Your message has been received. We will reply shortly.",
      "msg.noProductsMatch": "No products match your search or category filter.",
      "msg.noSellerProducts": "You have not listed any products yet. Add your first product on the left!",
      "msg.itemsCount": "{n} items",
      "msg.sellerBadge": "Seller",
      "msg.freshBadge": "Fresh",
      "msg.saleBadge": "Sale",
      "msg.free": "FREE",
      "msg.inStock": "In Stock ({n})",
      "msg.soldBy": "Sold by:",
      "msg.orderNotFound": "No order found with ID \"{id}\". Try SM-10482 or place an order first.",
      "msg.advanceStatus": "Simulate Next Delivery Step →",
      "track.step0": "Order Placed",
      "track.step1": "Packed Fresh",
      "track.step2": "Out for Delivery",
      "track.step3": "Delivered"
    },
    so: {
      "top.phoneLabel": "Telefoon:",
      "top.whatsappLabel": "WhatsApp:",
      "top.promo": "✨ Keenis bilaash ah dalabyada ka badan $35 • Isticmaal koodka FRESH10 si aad u hesho 10% dhimis!",
      "brand.tagline": "Cusub • Casri • Maalinle",
      "search.placeholder": "Raadi raashin, miro, elektaroonig, dhar...",
      "search.button": "Raadi",
      "nav.home": "Bogga Hore",
      "nav.products": "Alaabta",
      "nav.shopping": "Dukaameysiga Online",
      "nav.sell": "Iibi Alaabta",
      "nav.about": "Nagu Saabsan & Xiriir",
      "auth.signIn": "Gal Akoonka",
      "auth.loginTab": "Gelitaanka Macmiilka",
      "auth.registerTab": "Samee Akoon",
      "auth.password": "Furaha Sirta",
      "auth.loginBtn": "Gal",
      "auth.demoBtn": "Galitaan Tijaabo oo Degdeg ah",
      "auth.registerBtn": "Samee Akoon Cusub",
      "auth.myOrders": "📦 Eeg Dalabyadayda",
      "auth.logout": "Ka Bax",
      "cart.label": "Gaariga",
      "cart.drawerTitle": "Gaarigaaga Adeegga",
      "cart.proceedCheckout": "U Gudub Bixinta →",
      "home.heroPill": "Ku soo dhawoow SUPERMARKET • Online & Cusub Maalin Kasta",
      "home.heroTitle": "Raashin Cusub & Baahiyaha Maalinlaha ah oo Degdeg Laguugu Keenayo",
      "home.heroSubtitle": "Ka iibso miro cusub, raashinka guriga, cabitaanno qabow, qalabka korontada, dhar qurux badan, iyo alaabta nadaafadda—ama iska diiwaangeli iibiye si aad ganacsigaaga u kobciso.",
      "home.shopNow": "Hadda Dukaameyso",
      "home.sellWithUs": "Iibi Alaabta",
      "home.whatsappOrder": "Ku Dalbo WhatsApp",
      "home.trustDelivery": "Keenis Degdeg ah 1-Saac",
      "home.trustFresh": "100% Beeraha Cusub",
      "home.trustSecure": "Lacag Bixin Ammaan ah",
      "home.flashBadgeTitle": "Qiimo Dhimista Maanta",
      "home.flashBadgeSub": "Ilaa 30% Dhimis Alaabta Cusub",
      "home.happyCustomers": "12,500+ Macaamiil Faraxsan",
      "home.specialOfferTag": "QIIMO DHIMIS GAAR AH",
      "home.specialOfferTitle": "Qiimo Dhimista Toddobaadka — 10% Dheeraad ah!",
      "home.specialOfferDesc": "Ku qor koodka FRESH10 marka aad lacagta bixinayso si aad u hesho dhimis raashinka, miraha, cabitaanka iyo alaabta guriga.",
      "home.hrs": "Saac",
      "home.mins": "Daq",
      "home.secs": "Ilb",
      "home.copyPromo": "Koobiyee FRESH10",
      "home.catEyebrow": "EEG QAYBAHA",
      "home.catTitle": "Qaybaha Alaabta Ugu Caansan",
      "home.viewAll": "Eeg Dhammaan Alaabta",
      "home.featEyebrow": "XULASHADAADA GAARKA AH",
      "home.featTitle": "Alaabta La Soo Xulay & Qiimo Dhimista",
      "home.exploreCatalog": "Eeg Liiska Oo Dhan",
      "home.promoBuyTitle": "Wax Walba Hal Meel Ka Iibso",
      "home.promoBuyDesc": "Laga bilaabo khudaarta cusub iyo cabitaannada ilaa qalabka casriga ah iyo dharka—ku dar gaariga oo la soco keenista.",
      "home.goToCart": "Tag Dukaameysiga Online",
      "home.promoSellTitle": "Ku Iibi Alaabtaada SUPERMARKET",
      "home.promoSellDesc": "Ma tahay beeraley, ganacsade, ama shirkad? Fur dukaankaaga daqiiqado gudahood, soo geli sawirrada alaabta, oo gaar kumanaan iibsato.",
      "home.startSelling": "Bilow Iibinta Maanta",
      "products.badge": "DHAMMAAN QAYBAHA SUPERMARKET",
      "products.title": "Alaab Cusub oo Tayo Sare Leh",
      "products.subtitle": "Ka baar raashinka, miraha & khudaarta, cabitaanka, elektarooniga, dharka, iyo alaabta guriga.",
      "products.searchPlaceholder": "Ku shaandhee magaca ama faahfaahinta...",
      "products.sortBy": "U kala saar:",
      "products.resetFilters": "Nadiifi Shaandhada",
      "sort.featured": "Ugu Caansan",
      "sort.priceAsc": "Qiimaha: Yar ilaa Weyn",
      "sort.priceDesc": "Qiimaha: Weyn ilaa Yar",
      "sort.rating": "Qiimeynta Sare",
      "shopping.badge": "GAARIGA • BIXINTA • DABAGALKA",
      "shopping.title": "Dukaameysiga Online & Bixinta",
      "shopping.subtitle": "Hubi gaarigaaga, dooro cinwaanka keenista iyo habka lacag bixinta, oo la soco dalabkaaga.",
      "shopping.tabCart": "Gaariga & Lacag Bixinta",
      "shopping.tabTracking": "Dabagalka Dalabka",
      "shopping.yourCart": "Gaarigaaga Adeegga",
      "shopping.clearCart": "Faaruqi Gaariga",
      "shopping.orderSummary": "Soo Koobista Dalabka",
      "shopping.promoPlaceholder": "Koodka dhimista (tusaale FRESH10)",
      "shopping.apply": "Adeegso",
      "shopping.subtotal": "Wadarta Hore",
      "shopping.deliveryFee": "Khidmadda Keenista",
      "shopping.discount": "Dhimis (FRESH10)",
      "shopping.total": "Wadarta Guud",
      "shopping.deliveryDetails": "Cinwaanka Keenista & Lacag Bixinta",
      "shopping.deliveryOption": "Habka Keenista",
      "shopping.stdDelivery": "Keenista Caadiga ah",
      "shopping.stdTime": "2–4 Saacadood ($2.99, Bilaash >$35)",
      "shopping.expDelivery": "Keenis Degdeg ah",
      "shopping.expTime": "Ka yar 60 Daqiiqo ($5.99)",
      "shopping.pickup": "Ka Qaadashada Dukaanka",
      "shopping.pickupTime": "Diyaar 30 Daqiiqo (Bilaash)",
      "shopping.paymentMethod": "Habka Lacag Bixinta Ammaanka ah",
      "shopping.payMobile": "Lacagta Moobilka (EVC / Zaad / M-Pesa)",
      "shopping.payCard": "Kaar Bangi (Visa / Mastercard)",
      "shopping.payCod": "Lacag Bixinta Marka La Keeno",
      "shopping.mobilePayNum": "Lambarka Lacagta Moobilka",
      "shopping.cardNum": "Lambarka Kaarka (SSL Ammaan ah)",
      "shopping.sslNote": "Lacag Bixin Ammaan ah 256-bit SSL • Dammaanadda Iibsadaha",
      "shopping.placeOrder": "Xaqiiji & Dir Dalabka",
      "tracking.title": "La Soco Dalabkaaga",
      "tracking.subtitle": "Geli lambarka dalabkaaga si aad u aragto halka uu marayo diyaarinta iyo keenista.",
      "tracking.trackBtn": "Raadi Dalabka",
      "tracking.recentOrders": "Dalabyadii Ugu Dambeeyay",
      "sell.badge": "MARINKA IIBIYEYAASHA",
      "sell.title": "Ku Iibi Alaabtaada SUPERMARKET",
      "sell.subtitle": "Diiwaangeli dukaankaaga, soo geli sawirrada alaabta, geli qiimaha, oo maamul kaydka si fudud.",
      "sell.whyBadge": "KOBCI GANACSIGAAGA",
      "sell.whyTitle": "Maxaad Ugu Iibisaa SUPERMARKET?",
      "sell.ben1Title": "Dukaan Online ah oo Degdeg ah",
      "sell.ben1Desc": "Isla markiiba shaqee—alaabtaadu waxay ka soo muuqanaysaa liiska weyn ee SUPERMARKET.",
      "sell.ben2Title": "Soo Gelin Sawir oo Fudud",
      "sell.ben2Desc": "Ka soo geli sawirro cadcad taleefankaaga ama kombiyuutarkaaga adigoo si toos ah u arkaya.",
      "sell.ben3Title": "Lacag Helid Degdeg ah",
      "sell.ben3Desc": "Ku hel dakhligaaga Moobilka ama bangiga iyadoo leh dabagal hufan.",
      "sell.ben4Title": "Taageero Gaar ah oo Iibiyaha",
      "sell.ben4Desc": "Caawinaad 24/7 ah oo WhatsApp ah: 0707077121.",
      "sell.regTitle": "Diiwaangelinta Dukaanka Iibiyaha",
      "sell.regSubtitle": "Samee akoonka iibiyaha si aad u furto Dashboard-ka Iibiyaha.",
      "sell.storeName": "Magaca Dukaanka / Ganacsiga",
      "sell.ownerName": "Magaca Buuxa ee Milkiilaha",
      "sell.specialty": "Qaybta Ugu Weyn",
      "sell.regSubmit": "Is Diiwaangeli & Fur Dashboard-ka",
      "sell.verifiedSeller": "Iibiye La Xaqiijiyay",
      "sell.switchStore": "Beddel / Wax Ka Beddel Dukaanka",
      "sell.kpiProducts": "Alaabta Ku Jirta",
      "sell.kpiActive": "Alaabta Shaqeynaysa",
      "sell.kpiStock": "Tirada Kaydka Guud",
      "sell.kpiValue": "Qiimaha Kaydka",
      "sell.addProductTitle": "Ku Dar Alaab Cusub",
      "sell.editProductTitle": "Wax Ka Beddel Alaabta",
      "sell.cancelEdit": "Jooji Wax Ka Beddelka",
      "sell.uploadImage": "Sawirka Alaabta",
      "sell.uploadHint": "Guji ama ku tuur sawirka alaabta halkan",
      "sell.uploadFormats": "PNG, JPG, WEBP waa la taageeray",
      "sell.orSampleImg": "Ama sawir tijaabo:",
      "sell.prodName": "Magaca Alaabta",
      "sell.prodCategory": "Qaybta",
      "sell.prodPrice": "Qiimaha ($ USD)",
      "sell.prodOldPrice": "Qiimihii Hore ($ Ikhtiyaari)",
      "sell.prodStock": "Tirada Kaydka",
      "sell.prodDesc": "Faahfaahinta Alaabta",
      "sell.publishBtn": "Ku Daabac Alaabta Dukaanka",
      "sell.updateBtn": "Kaydi Isbeddelka",
      "sell.manageTitle": "Maamul Alaabtaada",
      "about.badge": "SHEEKADEENNA & TAAGEERADA",
      "about.title": "Ku Saabsan SUPERMARKET & Nala Soo Xiriir",
      "about.subtitle": "Isku xirka beeraleyda maxalliga ah, shirkadaha la aamini karo, iyo qoysaska si loo helo cunto cusub iyo baahiyo maalinle ah.",
      "about.missionEyebrow": "HADAKEENNA",
      "about.missionTitle": "Inaan Gaarsiino Tayo Sare iyo Qiimo Jaban Guri Kasta",
      "about.missionText1": "SUPERMARKET waxaan aaminsanahay in dukaameysigu noqdo mid farxad leh, degdeg ah, oo cadaalad ah. Waxaan si toos ah ula shaqeynaa beeraleyda iyo ganacsatada si aan albaabkaaga kuugu keeno alaab tayo leh.",
      "about.missionText2": "Haddii aad dalbanayso raashinka qoyska ama aad furayso dukaankaaga online-ka ah, madashayada laba-luqadlaha ah waxay awood siisaa iibsadaha iyo iibiyaha labadaba.",
      "about.statQuality": "Tayo La Hubiyay",
      "about.statAisles": "Qaybood oo Alaab ah",
      "about.statSupport": "Taageero WhatsApp",
      "about.callUs": "Khadka Tooska ah ee Macaamiisha",
      "about.callHours": "Furan Maalin Kasta: 7:00 Subax – 10:00 Habeen",
      "about.callNowBtn": "Wac 0112468343 Hadda",
      "about.whatsappUs": "Taageero & Dalabyo WhatsApp ah",
      "about.whatsappHours": "Jawaab degdeg ah oo dalabyada, dabagalka & iibiyeyaasha",
      "about.chatWhatsappBtn": "Kala Hadal WhatsApp",
      "about.visitUs": "Xarunta Weyn ee SUPERMARKET",
      "about.addressTitle": "SUPERMARKET Central Plaza",
      "about.addressDesc": "Waddada Suuqa Weyn, Dabaqa Hoose • Furan Isniin–Axad, 7:00 AM – 10:30 PM",
      "about.formTitle": "Noo Soo Dir Farriin",
      "about.formSub": "Ma qabtaa su'aal ku saabsan alaab, dalab jumlo ah, ama iibin? Hoosta ku qor.",
      "about.subject": "Mawduuca",
      "about.message": "Farriinta",
      "about.sendMessage": "Dir Farriinta",
      "about.sendViaWa": "Ku Dir WhatsApp",
      "about.locationTitle": "Goobta Dukaanka & Aagga Keenista",
      "about.zone1": "Aagga Degdegga ah (15–30d)",
      "about.zone2": "Keenista Magaalada Oo Dhan (1–3s)",
      "about.monSat": "Isniin – Sabti",
      "about.sunday": "Axad",
      "about.hotline": "Khadka Degdegga",
      "footer.about": "Dukaankaaga online-ka iyo xaafadda ee lagu kalsoon yahay ee cuntada cusub, cabitaanka, elektarooniga, dharka, iyo alaabta guriga.",
      "footer.quickLinks": "Xiriiriyeyaal Degdeg ah",
      "footer.categories": "Qaybaha Alaabta",
      "footer.paymentTitle": "Hababka Lacag Bixinta",
      "footer.copyright": "© 2026 SUPERMARKET. Xuquuqda oo dhan way dhowran tahay.",
      "footer.bilingual": "Waxaa lagu heli karaa English 🇬🇧 & Soomaali 🇸🇴",
      "wa.float": "Taageerada WhatsApp",
      "form.fullName": "Magaca Oo Buuxa",
      "form.phone": "Lambarka Telefoonka",
      "form.city": "Magaalada / Degmada",
      "form.streetAddress": "Cinwaanka Waddada & Calaamadda",
      "form.email": "Cinwaanka Email-ka",
      "form.emailOrPhone": "Email ama Telefoon",
      "cat.groceries": "Raashinka & Cuntada",
      "cat.fruits": "Miraha & Khudaarta",
      "cat.drinks": "Cabitaanka & Sharaabka",
      "cat.electronics": "Qalabka Korontada",
      "cat.clothes": "Dharka & Moodada",
      "cat.household": "Alaabta Guriga",
      "btn.addToCart": "Ku Dar Gaariga",
      "btn.buyNow": "Iibso Hadda",
      "btn.remove": "Ka Saar",
      "btn.edit": "Wax Ka Beddel",
      "btn.delete": "Tirtir",
      "btn.pause": "Jooji",
      "btn.activate": "Shaqeysii",
      "btn.shopProducts": "Eeg Alaabta",
      "msg.showingCount": "Waxaa muuqda {n} alaab ah",
      "msg.emptyCart": "Gaarigaaga adeeggu wuu maran yahay.",
      "msg.emptyCartSub": "Soo hel raashin cusub, miro, qalab koronto, iyo wax ka badan!",
      "msg.addedToCart": "Waxaa gaariga lagu daray \"{name}\"!",
      "msg.promoApplied": "Koodka FRESH10 waa la adeegsaday (10% dhimis)!",
      "msg.promoInvalid": "Koodka ma shaqeynayo. Isku day FRESH10.",
      "msg.promoCopied": "Koodka FRESH10 waa la koobiyeeyay!",
      "msg.cartCleared": "Gaariga adeegga waa la faaruqiyay.",
      "msg.orderEmpty": "Fadlan ku dar ugu yaraan hal shay ka hor intaadan dalban.",
      "msg.orderPlaced": "Dalabka {id} waa la diray! Hoosta kala soco.",
      "msg.loggedIn": "Ku soo dhawoow mar kale, {name}!",
      "msg.registered": "Akoonka waa la sameeyay! Ku soo dhawoow SUPERMARKET, {name}.",
      "msg.loggedOut": "Si guul leh ayaad uga baxday.",
      "msg.sellerRegistered": "Dukaanka \"{store}\" hadda wuu shaqeynayaa! Ku dar alaabtaada.",
      "msg.productPublished": "Alaabta \"{name}\" waxaa lagu daray SUPERMARKET!",
      "msg.productUpdated": "Alaabta \"{name}\" waa la cusbooneysiiyay!",
      "msg.productDeleted": "Alaabta waa laga tirtiray dukaankaaga.",
      "msg.contactSent": "Mahadsanid! Farriintaada waa la helay. Dhawaan ayaan kaa jawaabi doonaa.",
      "msg.noProductsMatch": "Ma jirto alaab u dhiganta raadintaada.",
      "msg.noSellerProducts": "Weli wax alaab ah ma aadan gelin. Ku dar alaabtaada ugu horreysa dhinaca bidix!",
      "msg.itemsCount": "{n} xabo",
      "msg.sellerBadge": "Iibiye",
      "msg.freshBadge": "Cusub",
      "msg.saleBadge": "Dhimis",
      "msg.free": "BILAASH",
      "msg.inStock": "Kaydka ({n})",
      "msg.soldBy": "Waxaa iibinaya:",
      "msg.orderNotFound": "Dalab leh lambarka \"{id}\" lama helin. Isku day SM-10482.",
      "msg.advanceStatus": "Tijaabi Marxaladda Xigta ee Keenista →",
      "track.step0": "Dalabka La Diray",
      "track.step1": "Waa La Xirxiray",
      "track.step2": "Waa Soo Socdaa",
      "track.step3": "Waa La Gaarsiiyay"
    }
  };

  /* ==================== DEFAULT REALISTIC SUPERMARKET CATALOG ==================== */
  const DEFAULT_PRODUCTS = [
    {
      id: "p-groc-1",
      category: "groceries",
      price: 14.99,
      oldPrice: 18.50,
      rating: 4.9,
      stock: 48,
      badge: "sale",
      featured: true,
      seller: "SUPERMARKET Direct",
      img: "image/groceries-staples.jpg",
      name: { en: "Premium Basmati Rice & Olive Oil Pack", so: "Bariis Basmati ah & Saliid Saytuun Tayaysan" },
      desc: {
        en: "5kg long-grain aromatic basmati rice paired with cold-pressed extra virgin olive oil for daily family cooking.",
        so: "5kg oo bariis Basmati caraf leh iyo saliid saytuun saafi ah oo ku habboon karinta maalinlaha ah ee qoyska."
      }
    },
    {
      id: "p-groc-2",
      category: "groceries",
      price: 9.50,
      oldPrice: 11.99,
      rating: 4.8,
      stock: 60,
      badge: "fresh",
      featured: false,
      seller: "SUPERMARKET Direct",
      img: "image/groceries-staples.jpg",
      name: { en: "Pure Organic Blossom Honey (750g)", so: "Malab Saafi ah oo Dabiici ah (750g)" },
      desc: {
        en: "Unfiltered golden raw honey harvested from natural wildflower farms—rich in nutrients and flavor.",
        so: "Malab dabiici ah oo aan la sifeyn oo laga soo guray beeraha ubaxa, leh dhadhan iyo nafaqo sare."
      }
    },
    {
      id: "p-groc-3",
      category: "groceries",
      price: 6.25,
      oldPrice: null,
      rating: 4.7,
      stock: 90,
      badge: "fresh",
      featured: false,
      seller: "SUPERMARKET Direct",
      img: "image/groceries-staples.jpg",
      name: { en: "Artisan Whole-Grain Pasta & Sauce Bundle", so: "Baasto Qamadi Buuxa ah & Maraq Yaanyo" },
      desc: {
        en: "High-fiber durum wheat pasta with slow-simmered sun-ripened tomato basil sauce.",
        so: "Baasto qamadi tayo sare leh iyo maraq yaanyo macaan oo diyaar u ah karin degdeg ah."
      }
    },
    {
      id: "p-fruit-1",
      category: "fruits",
      price: 11.99,
      oldPrice: 14.99,
      rating: 4.9,
      stock: 35,
      badge: "fresh",
      featured: true,
      seller: "Green Valley Farms",
      img: "image/fruits-veg.jpg",
      name: { en: "Farm-Fresh Organic Fruit & Veggie Basket", so: "Dambiil Miro & Khudaar Cusub oo Beerta ah" },
      desc: {
        en: "Crisp red apples, sweet bananas, Hass avocados, broccoli, oranges, and vine tomatoes picked this morning.",
        so: "Tufaax cas, moos bisil, afakaadho, brokoli, liin macaan, iyo yaanyo cusub oo saaka la soo guray."
      }
    },
    {
      id: "p-fruit-2",
      category: "fruits",
      price: 4.99,
      oldPrice: 6.50,
      rating: 4.8,
      stock: 72,
      badge: "sale",
      featured: true,
      seller: "Green Valley Farms",
      img: "image/fruits-veg.jpg",
      name: { en: "Sweet Red Apples & Valencia Oranges (2kg)", so: "Tufaax Cas & Liin Macaan (2kg)" },
      desc: {
        en: "Juicy, vitamin-C packed orchard apples and sweet citrus oranges perfect for snacking and juicing.",
        so: "Tufaax macaan iyo liin macaan oo qani ku ah fitamiin C, ku habboon cunista iyo cabitaanka."
      }
    },
    {
      id: "p-fruit-3",
      category: "fruits",
      price: 5.49,
      oldPrice: null,
      rating: 4.7,
      stock: 55,
      badge: "fresh",
      featured: false,
      seller: "Green Valley Farms",
      img: "image/fruits-veg.jpg",
      name: { en: "Avocado, Broccoli & Vine Tomato Trio", so: "Afakaadho, Brokoli & Yaanyo Cusub" },
      desc: {
        en: "Creamy ripe avocados, crisp green broccoli florets, and sweet red tomatoes for healthy salads.",
        so: "Afakaadho bisil, brokoli cagaaran, iyo yaanyo cas oo u wanaagsan saladhka caafimaadka leh."
      }
    },
    {
      id: "p-drink-1",
      category: "drinks",
      price: 8.99,
      oldPrice: 10.99,
      rating: 4.9,
      stock: 64,
      badge: "fresh",
      featured: true,
      seller: "PureSip Beverages",
      img: "image/drinks-beverages.jpg",
      name: { en: "Cold-Pressed Orange & Green Detox Pack", so: "Xirmo Cabitaan Liin & Cagaar Dabiici ah" },
      desc: {
        en: "100% pure cold-pressed citrus orange juice and green vitality smoothie with zero added sugar.",
        so: "100% cabitaan liin dabiici ah iyo ismuudi cagaar nafaqo leh oo aan sonkor lagu darin."
      }
    },
    {
      id: "p-drink-2",
      category: "drinks",
      price: 6.49,
      oldPrice: 7.99,
      rating: 4.8,
      stock: 80,
      badge: "sale",
      featured: false,
      seller: "PureSip Beverages",
      img: "image/drinks-beverages.jpg",
      name: { en: "Artisan Iced Coffee & Sparkling Water", so: "Qaxwo Qabow & Biyo Dhalaalaya" },
      desc: {
        en: "Smooth cold-brew coffee bottle paired with crisp natural spring sparkling mineral water.",
        so: "Qaxwo qabow oo dhadhan macaan leh iyo biyo macdan ah oo nadiif ah."
      }
    },
    {
      id: "p-drink-3",
      category: "drinks",
      price: 12.50,
      oldPrice: null,
      rating: 4.7,
      stock: 40,
      badge: "fresh",
      featured: false,
      seller: "PureSip Beverages",
      img: "image/drinks-beverages.jpg",
      name: { en: "Family Chilled Beverage Variety Crate (6x)", so: "Sanduuq Cabitaanno Kala Duwan (6 Xabo)" },
      desc: {
        en: "Six chilled glass bottles featuring fresh fruit juices, sparkling water, and iced brew.",
        so: "Lix dhalo oo cabitaanno qabow ah oo isugu jira casiir miro, biyo macdan ah iyo qaxwo qabow."
      }
    },
    {
      id: "p-elec-1",
      category: "electronics",
      price: 49.99,
      oldPrice: 64.99,
      rating: 4.9,
      stock: 22,
      badge: "sale",
      featured: true,
      seller: "TechMart Electronics",
      img: "image/electronics-tech.jpg",
      name: { en: "Wireless Noise-Canceling Headphones", so: "Sameecado Wireless ah oo Codka Hagaajiya" },
      desc: {
        en: "35-hour battery life, deep studio bass, and active noise cancellation with fast USB-C charging.",
        so: "Baytari haya 35 saacadood, cod nadiif ah, iyo xakamaynta buuqa deegaanka oo leh dallacad degdeg ah."
      }
    },
    {
      id: "p-elec-2",
      category: "electronics",
      price: 39.00,
      oldPrice: 49.00,
      rating: 4.8,
      stock: 30,
      badge: "sale",
      featured: true,
      seller: "TechMart Electronics",
      img: "image/electronics-tech.jpg",
      name: { en: "Smart Fitness Watch Pro", so: "Saacadda Casriga ah ee Caafimaadka" },
      desc: {
        en: "Tracks heart rate, steps, sleep, and call alerts with a bright AMOLED display and water resistance.",
        so: "Cabirta garaaca wadnaha, tallaabooyinka, hurdada iyo fariimaha taleefanka, kana celisa biyaha."
      }
    },
    {
      id: "p-elec-3",
      category: "electronics",
      price: 27.50,
      oldPrice: null,
      rating: 4.7,
      stock: 26,
      badge: "fresh",
      featured: false,
      seller: "TechMart Electronics",
      img: "image/electronics-tech.jpg",
      name: { en: "Stainless Steel Fast-Boil Electric Kettle", so: "Kildhi Koronto oo Bir Adag ah" },
      desc: {
        en: "1.7L rapid-boil cordless kettle with auto shut-off safety and ergonomic cool-touch handle.",
        so: "Kildhi 1.7L ah oo biyaha degdeg u karkariya, iskiis u damo marka uu karkaro."
      }
    },
    {
      id: "p-cloth-1",
      category: "clothes",
      price: 24.99,
      oldPrice: 32.00,
      rating: 4.8,
      stock: 42,
      badge: "sale",
      featured: true,
      seller: "Urban Style Boutique",
      img: "image/clothes-fashion.jpg",
      name: { en: "Organic Cotton T-Shirt Trio Pack", so: "3 Funaanadood oo Suuf Dabiici ah" },
      desc: {
        en: "Breathable, ultra-soft combed cotton tees in emerald green and crisp white for everyday comfort.",
        so: "Funaanado suuf jilicsan ah oo neefsanaya oo midab cagaar iyo caddaan ah leh."
      }
    },
    {
      id: "p-cloth-2",
      category: "clothes",
      price: 44.00,
      oldPrice: 55.00,
      rating: 4.9,
      stock: 19,
      badge: "sale",
      featured: false,
      seller: "Urban Style Boutique",
      img: "image/clothes-fashion.jpg",
      name: { en: "Classic Indigo Denim Jacket", so: "Jaakad Jiinis Casri ah" },
      desc: {
        en: "Tailored heavyweight cotton denim jacket with reinforced stitching and timeless street style.",
        so: "Jaakad jiinis tayo leh oo tolmo adag leh iyo nashqad casri ah oo ku habboon xilli kasta."
      }
    },
    {
      id: "p-cloth-3",
      category: "clothes",
      price: 38.50,
      oldPrice: null,
      rating: 4.8,
      stock: 28,
      badge: "fresh",
      featured: false,
      seller: "Urban Style Boutique",
      img: "image/clothes-fashion.jpg",
      name: { en: "Minimalist White Court Sneakers", so: "Kabo Isboorti oo Cad oo Casri ah" },
      desc: {
        en: "Lightweight cushioned soles and breathable upper lining built for all-day walking comfort.",
        so: "Kabo fudud oo raaxo leh lehna suul jilicsan oo ku habboon socodka maalinlaha ah."
      }
    },
    {
      id: "p-house-1",
      category: "household",
      price: 13.99,
      oldPrice: 17.50,
      rating: 4.9,
      stock: 54,
      badge: "sale",
      featured: true,
      seller: "EcoHome Care",
      img: "image/household-essentials.svg",
      name: { en: "Eco-Friendly Laundry & Dish Care Kit", so: "Qalabka Dhaqista Dharka & Weelka Deegaanka" },
      desc: {
        en: "Plant-based concentrated laundry detergent paired with fresh citrus dish soap—gentle on skin.",
        so: "Saabuun dhir laga sameeyay oo dharka iyo weelka lagu dhaqo, u naxariisata maqaarka."
      }
    },
    {
      id: "p-house-2",
      category: "household",
      price: 18.99,
      oldPrice: 22.99,
      rating: 4.8,
      stock: 36,
      badge: "fresh",
      featured: false,
      seller: "EcoHome Care",
      img: "image/household-essentials.svg",
      name: { en: "Plush 100% Cotton Bath Towels (Set of 4)", so: "Tuwaallo Suuf Saafi ah (4 Xabo)" },
      desc: {
        en: "Hotel-grade ultra-absorbent white cotton towels with soft loops and double-stitched hems.",
        so: "Tuwaallo caddaan ah oo biyaha si degdeg ah u nuuga lehna tayo hoteel."
      }
    },
    {
      id: "p-house-3",
      category: "household",
      price: 9.75,
      oldPrice: null,
      rating: 4.7,
      stock: 65,
      badge: "fresh",
      featured: false,
      seller: "EcoHome Care",
      img: "image/household-essentials.svg",
      name: { en: "Natural Bamboo Kitchen Brush & Soap Set", so: "Burush Alwaax Bambuu ah & Saabuun" },
      desc: {
        en: "Durable wooden scrub brush and biodegradable cleaning formula for sparkling clean kitchens.",
        so: "Burush adag oo alwaax ah iyo saabuun nadiifisa jikada si fudud."
      }
    }
  ];

  /* ==================== SAMPLE INITIAL ORDER ==================== */
  const SAMPLE_ORDERS = [
    {
      id: "SM-10482",
      createdAt: "2026-12-08 10:15",
      customerName: "Amina Hassan",
      phone: "0707077121",
      address: "Central Plaza Street, Apt 4B",
      paymentMethod: "mobile",
      deliveryMethod: "express",
      subtotal: 26.98,
      deliveryFee: 5.99,
      discount: 2.70,
      total: 30.27,
      statusStep: 2,
      items: [
        { name: "Premium Basmati Rice & Olive Oil Pack", qty: 1, price: 14.99 },
        { name: "Farm-Fresh Organic Fruit & Veggie Basket", qty: 1, price: 11.99 }
      ]
    }
  ];

  /* ==================== APPLICATION STATE ==================== */
  const state = {
    lang: loadStorage("sm_lang", "en"),
    currentPage: "home",
    selectedCategory: "all",
    searchQuery: "",
    sortBy: "featured",
    cart: loadStorage("sm_cart", [
      { id: "p-fruit-1", qty: 1 },
      { id: "p-drink-1", qty: 1 }
    ]),
    wishlist: loadStorage("sm_wishlist", []),
    customer: loadStorage("sm_customer", null),
    seller: loadStorage("sm_seller", null),
    sellerProducts: loadStorage("sm_seller_products", []),
    orders: loadStorage("sm_orders", SAMPLE_ORDERS),
    promoCode: loadStorage("sm_promo", ""),
    pendingUploadImage: ""
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota issues
    }
  }

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.en;
    let str = dict[key] || I18N.en[key] || key;
    Object.entries(vars).forEach(([k, v]) => {
      str = str.replace(new RegExp(`\\{${k}\\}`, "g"), v);
    });
    return str;
  }

  function getLocalizedField(field) {
    if (typeof field === "string") return field;
    if (!field) return "";
    return field[state.lang] || field.en || field.so || "";
  }

  function getAllProducts() {
    const activeSellerProducts = state.sellerProducts.filter((p) => p.active !== false);
    return [...activeSellerProducts, ...DEFAULT_PRODUCTS];
  }

  function findProduct(id) {
    return (
      state.sellerProducts.find((p) => p.id === id) ||
      DEFAULT_PRODUCTS.find((p) => p.id === id)
    );
  }

  function formatMoney(num) {
    return "$" + Number(num || 0).toFixed(2);
  }

  /* ==================== TOAST NOTIFICATIONS ==================== */
  function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      setTimeout(() => toast.remove(), 250);
    }, 3200);
  }

  /* ==================== LANGUAGE TRANSLATION ENGINE ==================== */
  function applyLanguage(lang) {
    state.lang = lang === "so" ? "so" : "en";
    saveStorage("sm_lang", state.lang);
    document.documentElement.lang = state.lang;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    updateAccountHeader();
    renderHomeCategories();
    renderFeaturedProducts();
    renderCatalogPills();
    renderCatalogProducts();
    renderCartAndCheckout();
    renderSellerSection();
    renderOrderTracking();
  }

  /* ==================== NAVIGATION & ROUTING ==================== */
  function navigateTo(pageId, options = {}) {
    const validPages = ["home", "products", "shopping", "sell", "about"];
    const target = validPages.includes(pageId) ? pageId : "home";
    state.currentPage = target;

    document.querySelectorAll(".page-view").forEach((view) => {
      view.classList.toggle("active", view.id === `page-${target}`);
    });

    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.classList.contains("nav-link") || link.classList.contains("mobile-nav-link")) {
        link.classList.toggle("active", link.dataset.nav === target);
      }
    });

    // Close mobile nav if open
    const mobilePanel = document.getElementById("mobile-nav-panel");
    if (mobilePanel) mobilePanel.classList.remove("open");

    if (options.category) {
      state.selectedCategory = options.category;
      renderCatalogPills();
      renderCatalogProducts();
    }

    if (options.shoppingTab) {
      switchShoppingTab(options.shoppingTab);
    }

    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ==================== RENDER HOME CATEGORIES & FEATURED ==================== */
  function renderHomeCategories() {
    const grid = document.getElementById("home-categories-grid");
    if (!grid) return;

    const allProducts = getAllProducts();
    const cats = CATEGORIES.filter((c) => c.id !== "all");

    grid.innerHTML = cats
      .map((cat) => {
        const count = allProducts.filter((p) => p.category === cat.id).length;
        return `
          <button type="button" class="category-card" data-jump-category="${cat.id}">
            <div class="cat-icon-box cat-theme-${cat.theme}">${cat.icon}</div>
            <h3>${cat.label[state.lang]}</h3>
            <small>${t("msg.itemsCount", { n: count })}</small>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-jump-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo("products", { category: btn.dataset.jumpCategory });
      });
    });
  }

  function createProductCardHTML(p) {
    const title = getLocalizedField(p.name);
    const desc = getLocalizedField(p.desc);
    const catObj = CATEGORIES.find((c) => c.id === p.category) || CATEGORIES[1];
    const catLabel = catObj.label[state.lang];
    const isWished = state.wishlist.includes(p.id);

    let badgeHTML = "";
    if (p.isSellerProduct) {
      badgeHTML = `<span class="product-badge badge-seller">${t("msg.sellerBadge")}</span>`;
    } else if (p.badge === "sale" || p.oldPrice) {
      badgeHTML = `<span class="product-badge badge-sale">${t("msg.saleBadge")}</span>`;
    } else {
      badgeHTML = `<span class="product-badge badge-fresh">${t("msg.freshBadge")}</span>`;
    }

    const imgSrc = p.img || "image/groceries-staples.jpg";

    return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-img-wrap" data-quick-view="${p.id}">
          <img src="${imgSrc}" alt="${escapeHtml(title)}" loading="lazy" onerror="this.src='image/fruits-veg.jpg'" />
          ${badgeHTML}
          <button type="button" class="wishlist-btn" data-wishlist="${p.id}" aria-label="Toggle wishlist">
            ${isWished ? "❤️" : "🤍"}
          </button>
        </div>
        <div class="product-body">
          <div class="product-cat-row">
            <span>${catObj.icon} ${catLabel}</span>
            <span class="product-rating">★ ${Number(p.rating || 4.8).toFixed(1)}</span>
          </div>
          <h3 class="product-title" data-quick-view="${p.id}">${escapeHtml(title)}</h3>
          <p class="product-desc">${escapeHtml(desc)}</p>
          <div class="product-price-row">
            <span class="price-current">${formatMoney(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatMoney(p.oldPrice)}</span>` : ""}
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-primary btn-sm" data-add-cart="${p.id}">
              🛒 ${t("btn.addToCart")}
            </button>
            <button type="button" class="btn btn-yellow btn-sm" data-buy-now="${p.id}">
              ⚡ ${t("btn.buyNow")}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductGridEvents(container) {
    if (!container) return;

    container.querySelectorAll("[data-add-cart]").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.dataset.addCart, 1));
    });

    container.querySelectorAll("[data-buy-now]").forEach((btn) => {
      btn.addEventListener("click", () => {
        addToCart(btn.dataset.buyNow, 1, { silent: true });
        navigateTo("shopping", { shoppingTab: "cart-checkout" });
      });
    });

    container.querySelectorAll("[data-wishlist]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.wishlist);
      });
    });

    container.querySelectorAll("[data-quick-view]").forEach((el) => {
      el.addEventListener("click", () => openProductModal(el.dataset.quickView));
    });
  }

  function renderFeaturedProducts() {
    const grid = document.getElementById("home-featured-grid");
    if (!grid) return;

    const all = getAllProducts();
    const featured = all.filter((p) => p.featured || p.isSellerProduct).slice(0, 8);
    grid.innerHTML = featured.map(createProductCardHTML).join("");
    bindProductGridEvents(grid);
  }

  /* ==================== PAGE 2: CATALOG FILTERS & GRID ==================== */
  function renderCatalogPills() {
    const container = document.getElementById("catalog-category-pills");
    if (!container) return;

    container.innerHTML = CATEGORIES.map((cat) => {
      const active = state.selectedCategory === cat.id ? "active" : "";
      return `
        <button type="button" class="cat-pill ${active}" data-cat-pill="${cat.id}">
          <span>${cat.icon}</span>
          <span>${cat.label[state.lang]}</span>
        </button>
      `;
    }).join("");

    container.querySelectorAll("[data-cat-pill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCategory = btn.dataset.catPill;
        renderCatalogPills();
        renderCatalogProducts();
      });
    });
  }

  function renderCatalogProducts() {
    const grid = document.getElementById("catalog-products-grid");
    const countLabel = document.getElementById("catalog-count-label");
    const resetBtn = document.getElementById("reset-filters-btn");
    if (!grid) return;

    let items = getAllProducts();

    if (state.selectedCategory !== "all") {
      items = items.filter((p) => p.category === state.selectedCategory);
    }

    const q = state.searchQuery.trim().toLowerCase();
    if (q) {
      items = items.filter((p) => {
        const nameEn = getLocalizedField(p.name).toLowerCase();
        const descEn = getLocalizedField(p.desc).toLowerCase();
        const enName = (p.name && p.name.en ? p.name.en : "").toLowerCase();
        const soName = (p.name && p.name.so ? p.name.so : "").toLowerCase();
        return (
          nameEn.includes(q) ||
          descEn.includes(q) ||
          enName.includes(q) ||
          soName.includes(q) ||
          p.category.includes(q)
        );
      });
    }

    if (state.sortBy === "price-asc") {
      items.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      items.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "rating") {
      items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    if (countLabel) {
      countLabel.textContent = t("msg.showingCount", { n: items.length });
    }
    if (resetBtn) {
      resetBtn.style.display = state.selectedCategory !== "all" || q ? "inline-block" : "none";
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <span class="empty-emoji">🔍</span>
          <p>${t("msg.noProductsMatch")}</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = items.map(createProductCardHTML).join("");
    bindProductGridEvents(grid);
  }

  /* ==================== CART, WISHLIST & CHECKOUT ==================== */
  function addToCart(productId, qty = 1, opts = {}) {
    const product = findProduct(productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }

    saveStorage("sm_cart", state.cart);
    renderCartAndCheckout();

    const badge = document.getElementById("header-cart-count");
    if (badge) {
      badge.classList.remove("bump");
      void badge.offsetWidth;
      badge.classList.add("bump");
    }

    if (!opts.silent) {
      showToast(t("msg.addedToCart", { name: getLocalizedField(product.name) }));
    }
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((c) => c.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((c) => c.id !== productId);
    }
    saveStorage("sm_cart", state.cart);
    renderCartAndCheckout();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((c) => c.id !== productId);
    saveStorage("sm_cart", state.cart);
    renderCartAndCheckout();
  }

  function toggleWishlist(productId) {
    if (state.wishlist.includes(productId)) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
    } else {
      state.wishlist.push(productId);
    }
    saveStorage("sm_wishlist", state.wishlist);
    renderFeaturedProducts();
    renderCatalogProducts();
  }

  function calculateTotals() {
    let subtotal = 0;
    let totalItems = 0;

    state.cart.forEach((entry) => {
      const p = findProduct(entry.id);
      if (p) {
        subtotal += p.price * entry.qty;
        totalItems += entry.qty;
      }
    });

    const deliveryMethodEl = document.querySelector('input[name="deliveryMethod"]:checked');
    const deliveryMethod = deliveryMethodEl ? deliveryMethodEl.value : "standard";

    let deliveryFee = 0;
    if (subtotal > 0) {
      if (deliveryMethod === "standard") {
        deliveryFee = subtotal >= 35 ? 0 : 2.99;
      } else if (deliveryMethod === "express") {
        deliveryFee = 5.99;
      } else {
        deliveryFee = 0;
      }
    }

    const discount = state.promoCode === "FRESH10" ? subtotal * 0.1 : 0;
    const total = Math.max(0, subtotal + deliveryFee - discount);

    return { subtotal, deliveryFee, discount, total, totalItems, deliveryMethod };
  }

  function renderCartAndCheckout() {
    const totals = calculateTotals();

    const headerBadge = document.getElementById("header-cart-count");
    const tabBadge = document.getElementById("shopping-tab-count");
    if (headerBadge) headerBadge.textContent = totals.totalItems;
    if (tabBadge) tabBadge.textContent = totals.totalItems;

    // Render Page Cart List
    const pageList = document.getElementById("page-cart-items-list");
    const drawerList = document.getElementById("drawer-cart-items");

    const validItems = state.cart
      .map((entry) => ({ ...entry, product: findProduct(entry.id) }))
      .filter((entry) => Boolean(entry.product));

    const emptyHTML = `
      <div class="empty-state">
        <span class="empty-emoji">🛒</span>
        <h4>${t("msg.emptyCart")}</h4>
        <p style="margin:6px 0 14px;">${t("msg.emptyCartSub")}</p>
        <button type="button" class="btn btn-primary btn-sm" data-empty-shop>${t("btn.shopProducts")}</button>
      </div>
    `;

    const buildRowsHTML = (compact) =>
      validItems
        .map(({ product, qty }) => {
          const title = getLocalizedField(product.name);
          const lineTotal = product.price * qty;
          return `
            <div class="cart-item-row">
              <img src="${product.img || "image/groceries-staples.jpg"}" alt="${escapeHtml(title)}" class="cart-item-img" onerror="this.src='image/fruits-veg.jpg'" />
              <div class="cart-item-info">
                <h4>${escapeHtml(title)}</h4>
                <small>${formatMoney(product.price)} ${compact ? "" : "• " + escapeHtml(product.seller || "SUPERMARKET")}</small>
                <div class="qty-stepper">
                  <button type="button" data-qty-dec="${product.id}" aria-label="Decrease">−</button>
                  <span>${qty}</span>
                  <button type="button" data-qty-inc="${product.id}" aria-label="Increase">+</button>
                </div>
              </div>
              <div class="cart-item-right">
                <span class="cart-item-total">${formatMoney(lineTotal)}</span>
                <button type="button" class="text-danger-btn" data-remove-cart="${product.id}">${t("btn.remove")}</button>
              </div>
            </div>
          `;
        })
        .join("");

    if (pageList) {
      pageList.innerHTML = validItems.length ? buildRowsHTML(false) : emptyHTML;
      bindCartListEvents(pageList);
    }
    if (drawerList) {
      drawerList.innerHTML = validItems.length ? buildRowsHTML(true) : emptyHTML;
      bindCartListEvents(drawerList);
    }

    // Update Summary Numbers
    const subEl = document.getElementById("summary-subtotal");
    const delEl = document.getElementById("summary-delivery");
    const discRow = document.getElementById("summary-discount-row");
    const discEl = document.getElementById("summary-discount");
    const totEl = document.getElementById("summary-total");
    const drawerSubEl = document.getElementById("drawer-subtotal");

    if (subEl) subEl.textContent = formatMoney(totals.subtotal);
    if (drawerSubEl) drawerSubEl.textContent = formatMoney(totals.subtotal);
    if (delEl) delEl.textContent = totals.deliveryFee === 0 && totals.subtotal > 0 ? t("msg.free") : formatMoney(totals.deliveryFee);

    if (discRow && discEl) {
      if (totals.discount > 0) {
        discRow.style.display = "flex";
        discEl.textContent = "-" + formatMoney(totals.discount);
      } else {
        discRow.style.display = "none";
      }
    }
    if (totEl) totEl.textContent = formatMoney(totals.total);
  }

  function bindCartListEvents(container) {
    container.querySelectorAll("[data-qty-inc]").forEach((btn) => {
      btn.addEventListener("click", () => updateCartQty(btn.dataset.qtyInc, 1));
    });
    container.querySelectorAll("[data-qty-dec]").forEach((btn) => {
      btn.addEventListener("click", () => updateCartQty(btn.dataset.qtyDec, -1));
    });
    container.querySelectorAll("[data-remove-cart]").forEach((btn) => {
      btn.addEventListener("click", () => removeFromCart(btn.dataset.removeCart));
    });
    container.querySelectorAll("[data-empty-shop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeCartDrawer();
        navigateTo("products");
      });
    });
  }

  /* ==================== CART DRAWER ==================== */
  function openCartDrawer() {
    document.getElementById("cart-drawer")?.classList.add("open");
    document.getElementById("cart-drawer-overlay")?.classList.add("open");
  }

  function closeCartDrawer() {
    document.getElementById("cart-drawer")?.classList.remove("open");
    document.getElementById("cart-drawer-overlay")?.classList.remove("open");
  }

  /* ==================== ONLINE SHOPPING SUB-TABS & ORDER TRACKING ==================== */
  function switchShoppingTab(tabName) {
    document.querySelectorAll("[data-shopping-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.shoppingTab === tabName);
    });
    document.getElementById("shopping-panel-cart")?.classList.toggle("active", tabName === "cart-checkout");
    document.getElementById("shopping-panel-tracking")?.classList.toggle("active", tabName === "order-tracking");
  }

  function renderOrderTracking(orderIdToShow) {
    const displayEl = document.getElementById("tracked-order-display");
    const recentEl = document.getElementById("recent-orders-list");
    if (!displayEl || !recentEl) return;

    const targetId = (orderIdToShow || (state.orders[0] && state.orders[0].id) || "").trim().toUpperCase();
    const order = state.orders.find((o) => o.id.toUpperCase() === targetId);

    if (!order) {
      displayEl.innerHTML = `<p class="muted-text">${t("msg.orderNotFound", { id: escapeHtml(targetId) })}</p>`;
    } else {
      const steps = [
        { icon: "📝", label: t("track.step0") },
        { icon: "📦", label: t("track.step1") },
        { icon: "🚚", label: t("track.step2") },
        { icon: "✅", label: t("track.step3") }
      ];

      displayEl.innerHTML = `
        <div style="border-top:1px solid var(--slate-200); padding-top:16px;">
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
            <div>
              <strong style="font-size:1.1rem;">#${escapeHtml(order.id)}</strong>
              <p class="muted-text">${escapeHtml(order.customerName)} • ${escapeHtml(order.phone)}</p>
              <p class="muted-text">${escapeHtml(order.address)}</p>
            </div>
            <div style="text-align:right;">
              <strong style="font-size:1.15rem; color:var(--green-700);">${formatMoney(order.total)}</strong>
              <p class="muted-text">${escapeHtml(order.createdAt)}</p>
            </div>
          </div>

          <div class="track-steps">
            ${steps
              .map(
                (st, idx) => `
              <div class="track-step ${idx <= order.statusStep ? "done" : ""}">
                <span class="track-step-icon">${st.icon}</span>
                <span>${st.label}</span>
              </div>
            `
              )
              .join("")}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <small class="muted-text">
              ${order.items.map((it) => `${it.qty}× ${escapeHtml(it.name)}`).join(", ")}
            </small>
            ${
              order.statusStep < 3
                ? `<button type="button" class="btn btn-outline-primary btn-sm" id="advance-track-btn" data-advance-id="${order.id}">${t("msg.advanceStatus")}</button>`
                : ""
            }
          </div>
        </div>
      `;

      const advBtn = document.getElementById("advance-track-btn");
      if (advBtn) {
        advBtn.addEventListener("click", () => {
          order.statusStep = Math.min(3, order.statusStep + 1);
          saveStorage("sm_orders", state.orders);
          renderOrderTracking(order.id);
        });
      }
    }

    // Recent orders list
    recentEl.innerHTML = state.orders
      .map(
        (o) => `
        <div class="recent-order-item" data-pick-order="${o.id}">
          <div style="display:flex; justify-content:space-between; font-weight:700;">
            <span>#${escapeHtml(o.id)}</span>
            <span style="color:var(--green-700);">${formatMoney(o.total)}</span>
          </div>
          <small class="muted-text">${escapeHtml(o.createdAt)} • ${t(`track.step${o.statusStep}`)}</small>
        </div>
      `
      )
      .join("");

    recentEl.querySelectorAll("[data-pick-order]").forEach((el) => {
      el.addEventListener("click", () => {
        const input = document.getElementById("track-order-input");
        if (input) input.value = el.dataset.pickOrder;
        renderOrderTracking(el.dataset.pickOrder);
      });
    });
  }

  /* ==================== SELLER PORTAL ==================== */
  function renderSellerSection() {
    const onboarding = document.getElementById("seller-onboarding-view");
    const dashboard = document.getElementById("seller-dashboard-view");
    if (!onboarding || !dashboard) return;

    if (!state.seller) {
      onboarding.style.display = "grid";
      dashboard.style.display = "none";
      return;
    }

    onboarding.style.display = "none";
    dashboard.style.display = "block";

    document.getElementById("dash-store-name").textContent = state.seller.storeName;
    document.getElementById("dash-store-meta").textContent = `${state.seller.ownerName} • ${state.seller.phone} • ${state.seller.email}`;

    const products = state.sellerProducts;
    const activeCount = products.filter((p) => p.active !== false).length;
    const totalStock = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);
    const invValue = products.reduce((sum, p) => sum + Number(p.price || 0) * Number(p.stock || 0), 0);

    document.getElementById("kpi-total-products").textContent = products.length;
    document.getElementById("kpi-active-products").textContent = activeCount;
    document.getElementById("kpi-total-stock").textContent = totalStock;
    document.getElementById("kpi-inventory-value").textContent = formatMoney(invValue);
    document.getElementById("seller-list-count").textContent = products.length;

    const listEl = document.getElementById("seller-products-list");
    if (!products.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          <span class="empty-emoji">🏪</span>
          <p>${t("msg.noSellerProducts")}</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = products
      .map((p) => {
        const title = getLocalizedField(p.name);
        const catObj = CATEGORIES.find((c) => c.id === p.category) || CATEGORIES[1];
        const isActive = p.active !== false;
        return `
          <div class="seller-item-row" style="opacity:${isActive ? "1" : "0.6"};">
            <img src="${p.img || "image/groceries-staples.jpg"}" alt="${escapeHtml(title)}" onerror="this.src='image/fruits-veg.jpg'" />
            <div>
              <strong>${escapeHtml(title)}</strong>
              <div class="muted-text">${catObj.icon} ${catObj.label[state.lang]} • ${formatMoney(p.price)} • ${t("msg.inStock", { n: p.stock || 0 })}</div>
            </div>
            <div class="seller-item-actions">
              <button type="button" class="btn btn-outline-primary btn-sm" data-sp-edit="${p.id}">${t("btn.edit")}</button>
              <button type="button" class="btn btn-yellow btn-sm" data-sp-toggle="${p.id}">${isActive ? t("btn.pause") : t("btn.activate")}</button>
              <button type="button" class="btn btn-dark btn-sm" data-sp-del="${p.id}">${t("btn.delete")}</button>
            </div>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-sp-edit]").forEach((btn) => {
      btn.addEventListener("click", () => startEditSellerProduct(btn.dataset.spEdit));
    });

    listEl.querySelectorAll("[data-sp-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.sellerProducts.find((x) => x.id === btn.dataset.spToggle);
        if (item) {
          item.active = item.active === false;
          saveStorage("sm_seller_products", state.sellerProducts);
          renderSellerSection();
          renderHomeCategories();
          renderFeaturedProducts();
          renderCatalogProducts();
        }
      });
    });

    listEl.querySelectorAll("[data-sp-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sellerProducts = state.sellerProducts.filter((x) => x.id !== btn.dataset.spDel);
        saveStorage("sm_seller_products", state.sellerProducts);
        renderSellerSection();
        renderHomeCategories();
        renderFeaturedProducts();
        renderCatalogProducts();
        showToast(t("msg.productDeleted"));
      });
    });
  }

  function startEditSellerProduct(id) {
    const p = state.sellerProducts.find((x) => x.id === id);
    if (!p) return;

    document.getElementById("sp-edit-id").value = p.id;
    document.getElementById("sp-name").value = getLocalizedField(p.name);
    document.getElementById("sp-category").value = p.category;
    document.getElementById("sp-price").value = p.price;
    document.getElementById("sp-old-price").value = p.oldPrice || "";
    document.getElementById("sp-stock").value = p.stock || 1;
    document.getElementById("sp-desc").value = getLocalizedField(p.desc);
    setSellerImagePreview(p.img);

    document.getElementById("seller-form-heading").textContent = t("sell.editProductTitle");
    document.getElementById("sp-submit-btn").textContent = t("sell.updateBtn");
    document.getElementById("cancel-edit-product-btn").style.display = "inline-block";
  }

  function resetSellerProductForm() {
    document.getElementById("seller-product-form")?.reset();
    document.getElementById("sp-edit-id").value = "";
    state.pendingUploadImage = "";
    const preview = document.getElementById("sp-image-preview");
    const placeholder = document.getElementById("image-upload-placeholder");
    if (preview) {
      preview.src = "";
      preview.style.display = "none";
    }
    if (placeholder) placeholder.style.display = "block";
    document.getElementById("seller-form-heading").textContent = t("sell.addProductTitle");
    document.getElementById("sp-submit-btn").textContent = t("sell.publishBtn");
    document.getElementById("cancel-edit-product-btn").style.display = "none";
  }

  function setSellerImagePreview(src) {
    state.pendingUploadImage = src;
    const preview = document.getElementById("sp-image-preview");
    const placeholder = document.getElementById("image-upload-placeholder");
    if (src && preview && placeholder) {
      preview.src = src;
      preview.style.display = "block";
      placeholder.style.display = "none";
    }
  }

  /* ==================== PRODUCT QUICK VIEW MODAL ==================== */
  function openProductModal(id) {
    const p = findProduct(id);
    if (!p) return;

    const modal = document.getElementById("product-modal");
    const body = document.getElementById("product-modal-body");
    const catObj = CATEGORIES.find((c) => c.id === p.category) || CATEGORIES[1];
    const title = getLocalizedField(p.name);
    const desc = getLocalizedField(p.desc);

    body.innerHTML = `
      <div>
        <img src="${p.img || "image/groceries-staples.jpg"}" alt="${escapeHtml(title)}" onerror="this.src='image/fruits-veg.jpg'" />
      </div>
      <div>
        <span class="section-eyebrow">${catObj.icon} ${catObj.label[state.lang]}</span>
        <h2 style="font-size:1.5rem; margin-bottom:8px;">${escapeHtml(title)}</h2>
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:12px;">
          <span class="price-current" style="font-size:1.6rem;">${formatMoney(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${formatMoney(p.oldPrice)}</span>` : ""}
          <span class="product-rating">★ ${Number(p.rating || 4.8).toFixed(1)}</span>
        </div>
        <p class="muted-text" style="margin-bottom:14px;">${escapeHtml(desc)}</p>
        <p style="font-size:0.86rem; margin-bottom:18px;">
          <strong>${t("msg.soldBy")}</strong> ${escapeHtml(p.seller || "SUPERMARKET")} •
          <span style="color:var(--green-700); font-weight:700;">${t("msg.inStock", { n: p.stock || 25 })}</span>
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="modal-add-cart">${t("btn.addToCart")}</button>
          <button type="button" class="btn btn-yellow" id="modal-buy-now">${t("btn.buyNow")}</button>
        </div>
      </div>
    `;

    document.getElementById("modal-add-cart").addEventListener("click", () => {
      addToCart(p.id, 1);
      closeProductModal();
    });
    document.getElementById("modal-buy-now").addEventListener("click", () => {
      addToCart(p.id, 1, { silent: true });
      closeProductModal();
      navigateTo("shopping", { shoppingTab: "cart-checkout" });
    });

    modal.classList.add("open");
  }

  function closeProductModal() {
    document.getElementById("product-modal")?.classList.remove("open");
  }

  /* ==================== CUSTOMER AUTH MODAL ==================== */
  function updateAccountHeader() {
    const label = document.getElementById("account-btn-label");
    const loggedOutView = document.getElementById("auth-logged-out-view");
    const loggedInView = document.getElementById("auth-logged-in-view");

    if (state.customer) {
      if (label) label.textContent = state.customer.name.split(" ")[0];
      if (loggedOutView) loggedOutView.style.display = "none";
      if (loggedInView) {
        loggedInView.style.display = "block";
        document.getElementById("profile-avatar-letter").textContent = state.customer.name.charAt(0).toUpperCase();
        document.getElementById("profile-name").textContent = state.customer.name;
        document.getElementById("profile-contact").textContent = `${state.customer.phone || ""} • ${state.customer.email || ""}`;
      }

      // Pre-fill checkout fields if empty
      const chkName = document.getElementById("chk-name");
      const chkPhone = document.getElementById("chk-phone");
      if (chkName && !chkName.value) chkName.value = state.customer.name;
      if (chkPhone && !chkPhone.value && state.customer.phone) chkPhone.value = state.customer.phone;
    } else {
      if (label) label.textContent = t("auth.signIn");
      if (loggedOutView) loggedOutView.style.display = "block";
      if (loggedInView) loggedInView.style.display = "none";
    }
  }

  function openAuthModal() {
    updateAccountHeader();
    document.getElementById("auth-modal")?.classList.add("open");
  }

  function closeAuthModal() {
    document.getElementById("auth-modal")?.classList.remove("open");
  }

  /* ==================== COUNTDOWN TIMER ==================== */
  function startCountdown() {
    let remaining = 8 * 3600 + 42 * 60 + 19;
    setInterval(() => {
      remaining = remaining > 0 ? remaining - 1 : 8 * 3600;
      const hrs = String(Math.floor(remaining / 3600)).padStart(2, "0");
      const mins = String(Math.floor((remaining % 3600) / 60)).padStart(2, "0");
      const secs = String(remaining % 60).padStart(2, "0");
      const hEl = document.getElementById("cd-hours");
      const mEl = document.getElementById("cd-mins");
      const sEl = document.getElementById("cd-secs");
      if (hEl) hEl.textContent = hrs;
      if (mEl) mEl.textContent = mins;
      if (sEl) sEl.textContent = secs;
    }, 1000);
  }

  /* ==================== HELPERS ==================== */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ==================== INITIALIZATION & EVENT BINDINGS ==================== */
  function init() {
    // Language Switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    // Navigation Links
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (el.tagName === "A") e.preventDefault();
        navigateTo(el.dataset.nav);
      });
    });

    // Footer category jumps
    document.querySelectorAll("[data-cat-jump]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo("products", { category: el.dataset.catJump });
      });
    });

    // Mobile Menu Toggle
    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      document.getElementById("mobile-nav-panel")?.classList.toggle("open");
    });

    // Header Global Search
    document.getElementById("header-search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("header-search-input");
      state.searchQuery = input ? input.value : "";
      const catSearch = document.getElementById("catalog-search-input");
      if (catSearch) catSearch.value = state.searchQuery;
      navigateTo("products");
      renderCatalogProducts();
    });

    // Catalog Search & Sort
    document.getElementById("catalog-search-input")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalogProducts();
    });

    document.getElementById("catalog-sort-select")?.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderCatalogProducts();
    });

    document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
      state.selectedCategory = "all";
      state.searchQuery = "";
      state.sortBy = "featured";
      const catSearch = document.getElementById("catalog-search-input");
      const headSearch = document.getElementById("header-search-input");
      if (catSearch) catSearch.value = "";
      if (headSearch) headSearch.value = "";
      document.getElementById("catalog-sort-select").value = "featured";
      renderCatalogPills();
      renderCatalogProducts();
    });

    // Promo copy button
    document.getElementById("copy-promo-btn")?.addEventListener("click", () => {
      state.promoCode = "FRESH10";
      saveStorage("sm_promo", "FRESH10");
      if (navigator.clipboard) navigator.clipboard.writeText("FRESH10").catch(() => {});
      const promoInput = document.getElementById("promo-code-input");
      if (promoInput) promoInput.value = "FRESH10";
      renderCartAndCheckout();
      showToast(t("msg.promoCopied"));
    });

    // Cart Drawer
    document.getElementById("open-cart-drawer-btn")?.addEventListener("click", openCartDrawer);
    document.getElementById("close-cart-drawer-btn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("cart-drawer-overlay")?.addEventListener("click", closeCartDrawer);
    document.getElementById("drawer-checkout-btn")?.addEventListener("click", () => {
      closeCartDrawer();
      navigateTo("shopping", { shoppingTab: "cart-checkout" });
    });

    // Online Shopping Sub-tabs
    document.querySelectorAll("[data-shopping-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchShoppingTab(btn.dataset.shoppingTab));
    });

    // Clear Cart & Apply Promo
    document.getElementById("clear-cart-btn")?.addEventListener("click", () => {
      state.cart = [];
      saveStorage("sm_cart", []);
      renderCartAndCheckout();
      showToast(t("msg.cartCleared"));
    });

    document.getElementById("apply-promo-btn")?.addEventListener("click", () => {
      const code = (document.getElementById("promo-code-input")?.value || "").trim().toUpperCase();
      if (code === "FRESH10") {
        state.promoCode = "FRESH10";
        saveStorage("sm_promo", "FRESH10");
        renderCartAndCheckout();
        showToast(t("msg.promoApplied"));
      } else {
        showToast(t("msg.promoInvalid"));
      }
    });

    // Delivery & Payment Radio UI
    document.querySelectorAll('input[name="deliveryMethod"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        document.querySelectorAll(".radio-card").forEach((c) => c.classList.remove("active"));
        radio.closest(".radio-card")?.classList.add("active");
        renderCartAndCheckout();
      });
    });

    document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        document.querySelectorAll(".pay-option").forEach((c) => c.classList.remove("active"));
        radio.closest(".pay-option")?.classList.add("active");
        const val = radio.value;
        document.getElementById("payment-extra-mobile").style.display = val === "mobile" ? "block" : "none";
        document.getElementById("payment-extra-card").style.display = val === "card" ? "block" : "none";
      });
    });

    // Checkout Form Submit
    document.getElementById("checkout-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.cart.length) {
        showToast(t("msg.orderEmpty"));
        return;
      }

      const totals = calculateTotals();
      const orderId = "SM-" + Math.floor(10000 + Math.random() * 90000);
      const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "mobile";

      const orderItems = state.cart
        .map((entry) => {
          const p = findProduct(entry.id);
          return p ? { name: getLocalizedField(p.name), qty: entry.qty, price: p.price } : null;
        })
        .filter(Boolean);

      const newOrder = {
        id: orderId,
        createdAt: new Date().toLocaleString(),
        customerName: document.getElementById("chk-name").value.trim(),
        phone: document.getElementById("chk-phone").value.trim(),
        address: `${document.getElementById("chk-address").value.trim()}, ${document.getElementById("chk-city").value.trim()}`,
        paymentMethod,
        deliveryMethod: totals.deliveryMethod,
        subtotal: totals.subtotal,
        deliveryFee: totals.deliveryFee,
        discount: totals.discount,
        total: totals.total,
        statusStep: 0,
        items: orderItems
      };

      state.orders.unshift(newOrder);
      saveStorage("sm_orders", state.orders);

      state.cart = [];
      saveStorage("sm_cart", []);
      renderCartAndCheckout();

      const trackInput = document.getElementById("track-order-input");
      if (trackInput) trackInput.value = orderId;

      switchShoppingTab("order-tracking");
      renderOrderTracking(orderId);
      showToast(t("msg.orderPlaced", { id: orderId }));
    });

    // Order Tracking Search
    document.getElementById("track-order-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("track-order-input")?.value || "";
      renderOrderTracking(val);
    });

    // Seller Registration
    document.getElementById("seller-register-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.seller = {
        storeName: document.getElementById("seller-store-name").value.trim(),
        ownerName: document.getElementById("seller-owner-name").value.trim(),
        phone: document.getElementById("seller-phone").value.trim(),
        email: document.getElementById("seller-email").value.trim(),
        specialty: document.getElementById("seller-specialty").value
      };
      saveStorage("sm_seller", state.seller);
      renderSellerSection();
      showToast(t("msg.sellerRegistered", { store: state.seller.storeName }));
    });

    document.getElementById("seller-logout-btn")?.addEventListener("click", () => {
      state.seller = null;
      saveStorage("sm_seller", null);
      renderSellerSection();
    });

    // Seller Image Upload via FileReader
    document.getElementById("sp-image-file")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => setSellerImagePreview(ev.target.result);
      reader.readAsDataURL(file);
    });

    document.querySelectorAll(".sample-img-btn").forEach((btn) => {
      btn.addEventListener("click", () => setSellerImagePreview(btn.dataset.sample));
    });

    document.getElementById("cancel-edit-product-btn")?.addEventListener("click", resetSellerProductForm);

    // Seller Add / Update Product
    document.getElementById("seller-product-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("sp-edit-id").value;
      const nameVal = document.getElementById("sp-name").value.trim();
      const category = document.getElementById("sp-category").value;
      const price = parseFloat(document.getElementById("sp-price").value);
      const oldPriceRaw = document.getElementById("sp-old-price").value;
      const oldPrice = oldPriceRaw ? parseFloat(oldPriceRaw) : null;
      const stock = parseInt(document.getElementById("sp-stock").value, 10) || 1;
      const descVal = document.getElementById("sp-desc").value.trim();
      const defaultImgByCat = {
        groceries: "image/groceries-staples.jpg",
        fruits: "image/fruits-veg.jpg",
        drinks: "image/drinks-beverages.jpg",
        electronics: "image/electronics-tech.jpg",
        clothes: "image/clothes-fashion.jpg",
        household: "image/household-essentials.svg"
      };
      const img = state.pendingUploadImage || defaultImgByCat[category] || "image/groceries-staples.jpg";

      if (editId) {
        const idx = state.sellerProducts.findIndex((p) => p.id === editId);
        if (idx !== -1) {
          state.sellerProducts[idx] = {
            ...state.sellerProducts[idx],
            category,
            price,
            oldPrice,
            stock,
            img,
            name: { en: nameVal, so: nameVal },
            desc: { en: descVal, so: descVal }
          };
          showToast(t("msg.productUpdated", { name: nameVal }));
        }
      } else {
        const newProd = {
          id: "seller-" + Date.now(),
          category,
          price,
          oldPrice,
          stock,
          rating: 5.0,
          active: true,
          featured: true,
          isSellerProduct: true,
          seller: state.seller ? state.seller.storeName : "Partner Seller",
          img,
          name: { en: nameVal, so: nameVal },
          desc: { en: descVal, so: descVal }
        };
        state.sellerProducts.unshift(newProd);
        showToast(t("msg.productPublished", { name: nameVal }));
      }

      saveStorage("sm_seller_products", state.sellerProducts);
      resetSellerProductForm();
      renderSellerSection();
      renderHomeCategories();
      renderFeaturedProducts();
      renderCatalogProducts();
    });

    // Customer Auth Modal
    document.getElementById("account-btn")?.addEventListener("click", openAuthModal);
    document.getElementById("close-auth-modal")?.addEventListener("click", closeAuthModal);
    document.getElementById("auth-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "auth-modal") closeAuthModal();
    });

    document.querySelectorAll(".auth-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".auth-tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const tab = btn.dataset.authTab;
        document.getElementById("customer-login-form")?.classList.toggle("active", tab === "login");
        document.getElementById("customer-register-form")?.classList.toggle("active", tab === "register");
      });
    });

    document.getElementById("customer-login-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("login-email").value.trim();
      const name = input.includes("@") ? input.split("@")[0] : input;
      state.customer = { name: name || "Customer", email: input, phone: CONTACT_PHONE };
      saveStorage("sm_customer", state.customer);
      updateAccountHeader();
      closeAuthModal();
      showToast(t("msg.loggedIn", { name: state.customer.name }));
    });

    document.getElementById("demo-customer-btn")?.addEventListener("click", () => {
      state.customer = { name: "Amina Hassan", email: "amina@supermarket.com", phone: "0707077121" };
      saveStorage("sm_customer", state.customer);
      updateAccountHeader();
      closeAuthModal();
      showToast(t("msg.loggedIn", { name: state.customer.name }));
    });

    document.getElementById("customer-register-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.customer = {
        name: document.getElementById("reg-name").value.trim(),
        phone: document.getElementById("reg-phone").value.trim(),
        email: document.getElementById("reg-email").value.trim()
      };
      saveStorage("sm_customer", state.customer);
      updateAccountHeader();
      closeAuthModal();
      showToast(t("msg.registered", { name: state.customer.name }));
    });

    document.getElementById("customer-logout-btn")?.addEventListener("click", () => {
      state.customer = null;
      saveStorage("sm_customer", null);
      updateAccountHeader();
      closeAuthModal();
      showToast(t("msg.loggedOut"));
    });

    document.getElementById("profile-orders-btn")?.addEventListener("click", () => {
      closeAuthModal();
      navigateTo("shopping", { shoppingTab: "order-tracking" });
    });

    document.getElementById("profile-sell-btn")?.addEventListener("click", () => {
      closeAuthModal();
      navigateTo("sell");
    });

    // Product Quick View Modal close
    document.getElementById("close-product-modal")?.addEventListener("click", closeProductModal);
    document.getElementById("product-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "product-modal") closeProductModal();
    });

    // Contact Form & WhatsApp Send
    document.getElementById("contact-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      e.target.reset();
      showToast(t("msg.contactSent"));
    });

    document.getElementById("contact-send-wa-btn")?.addEventListener("click", () => {
      const name = document.getElementById("cnt-name")?.value.trim() || "Customer";
      const subject = document.getElementById("cnt-subject")?.value.trim() || "Inquiry";
      const msg = document.getElementById("cnt-message")?.value.trim() || "Hello SUPERMARKET!";
      const text = encodeURIComponent(`Hello SUPERMARKET (${subject}) - From ${name}: ${msg}`);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
    });

    // Apply initial language & render everything
    applyLanguage(state.lang);
    startCountdown();

    // Respect initial hash route
    const hash = window.location.hash.replace("#", "");
    if (["home", "products", "shopping", "sell", "about"].includes(hash)) {
      navigateTo(hash);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
