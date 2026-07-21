import { PrismaClient } from "@prisma/client"
const bcrypt = require("bcryptjs")

const prisma = new PrismaClient()

const AVATAR = (seed: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`
const BANNER = (seed: string) => `https://api.dicebear.com/7.x/shapes/svg?seed=${seed}`
const PROD = (seed: string) => `https://api.dicebear.com/7.x/icons/svg?seed=${seed}`

async function main() {
  console.log("Seeding database...")

  // 1. Create Users
  const passwordHash = await bcrypt.hash("demo1234", 10)

  const user1 = await prisma.user.create({
    data: {
      email: "demo@jastip.app",
      name: "Rina Amelia",
      username: "rinaamelia",
      phone: "081278901234",
      avatarUrl: AVATAR("rina"),
      role: "BUYER",
      passwordHash,
      kycStatus: "VERIFIED",
      isKycVerified: true,
      defaultCurrency: "IDR",
    },
  })
  console.log("✅ User created:", user1.email)

  const users = []
  const jastipperNames = [
    { name: "Ahmad Fauzi", username: "ahmadfauzi", seed: "ahmad", displayName: "Jastip Bandar Lampung", storeName: "Lampung Souvenir Hunter", city: "Bandar Lampung", lat: -5.4298, lng: 105.2614 },
    { name: "Siti Nurhaliza", username: "sitinurhaliza", seed: "siti", displayName: "Jastip Pringsewu - Jakarta", storeName: "Pringsewu Mart", city: "Pringsewu", lat: -5.4255, lng: 104.9625 },
    { name: "Budi Hartono", username: "budihartono", seed: "budi", displayName: "Jastip Kota Agung", storeName: "Kota Agung Mart", city: "Kota Agung", lat: -5.5047, lng: 104.6648 },
    { name: "Dewi Sartika", username: "dewisartika", seed: "dewi", displayName: "Jastip Lampung Timur", storeName: "Lampung Timur Fresh", city: "Sukadana", lat: -5.2402, lng: 105.6294 },
    { name: "Hendra Gunawan", username: "hendragunawan", seed: "hendra", displayName: "Jastip Mesuji", storeName: "Mesuji Berkah", city: "Mesuji", lat: -4.0333, lng: 105.0333 },
    { name: "Fitriani", username: "fitriani", seed: "fitri", displayName: "Jastip Kota Bumi", storeName: "Kota Bumi Souvenir", city: "Kota Bumi", lat: -4.9097, lng: 104.8812 },
    { name: "Rizky Pratama", username: "rizkypratama", seed: "rizky", displayName: "Jastip Gunung Sugih", storeName: "Gunung Sugih Collection", city: "Gunung Sugih", lat: -4.9558, lng: 105.1869 },
  ]

  for (const j of jastipperNames) {
    const user = await prisma.user.create({
      data: {
        email: `${j.username}@jastip.app`,
        name: j.name,
        username: j.username,
        phone: `0812${Math.floor(100000000 + Math.random() * 900000000)}`,
        avatarUrl: AVATAR(j.seed),
        role: "JASTIPPER",
        passwordHash,
        kycStatus: "VERIFIED",
        isKycVerified: true,
        defaultCurrency: "IDR",
      },
    })
    users.push(user)

    await prisma.jastipperProfile.create({
      data: {
        userId: user.id,
        displayName: j.displayName,
        storeName: j.storeName,
        storeLogo: AVATAR(j.seed),
        storeBanner: BANNER(`${j.seed}-banner`),
        baseCity: j.city,
        baseCityLat: j.lat,
        baseCityLng: j.lng,
        bio: `Jastip dari ${j.city} ke kota-kota besar Indonesia. Spesialis oleh-oleh khas daerah.`,
        rating: 4.5 + Math.random() * 0.5,
        totalOrders: Math.floor(50 + Math.random() * 300),
        totalCompleted: Math.floor(40 + Math.random() * 280),
        reviewCount: Math.floor(20 + Math.random() * 150),
        isVerified: true,
        isOnline: Math.random() > 0.3,
        jastipFee: 10 + Math.floor(Math.random() * 10),
        jastipFeeType: "percentage",
        minimumOrder: 50000,
        shippingPartners: JSON.stringify(["JNE", "J&T", "SiCepat"]),
        availableDestinations: JSON.stringify(["Jakarta", "Bandung", "Palembang", "Surabaya", "Lampung"]),
      },
    })
    console.log(`✅ Jastipper created: ${j.displayName}`)
  }

  // 2. Create Catalog & Products for Bandar Lampung jastipper
  const bandarLampungUser = users[0]
  const bandarLampungProfile = await prisma.jastipperProfile.findUnique({ where: { userId: bandarLampungUser.id } })

  if (bandarLampungProfile) {
    const catalog1 = await prisma.catalog.create({
      data: {
        jastipperId: bandarLampungProfile.id,
        title: "Oleh-Oleh Khas Bandar Lampung",
        description: "Koleksi oleh-oleh favorit dari Bandar Lampung. Keripik pisang, kopi Lampung, kain tapis.",
        slug: "oleh-oleh-bandar-lampung",
        storeName: "Pusat Oleh-Oleh Lampung",
        storeLocation: "Jl. Raden Intan No. 45, Bandar Lampung",
        isPublic: true,
        viewCount: 2341,
        metaTitle: "Jastip Oleh-Oleh Bandar Lampung | Keripik Pisang & Kopi Lampung | Escrow Aman",
        metaDescription: "Pesan oleh-oleh khas Lampung via Jastip. Keripik pisang, kopi robusta Lampung, kain tapis.",
        ogImageUrl: BANNER("lampung-catalog"),
      },
    })

    const product1 = await prisma.product.create({
      data: {
        catalogId: catalog1.id,
        name: "Keripik Pisang Lampung Manis",
        description: "Keripik pisang asli Lampung, manis alami tanpa pengawet. Tersedia berbagai ukuran.",
        slug: "keripik-pisang-lampung-manis",
        price: 35000,
        currency: "IDR",
        jastipFee: 3500,
        images: JSON.stringify([PROD("keripik"), PROD("pisang")]),
        thumbnailUrl: PROD("keripik"),
        stock: 200,
        isAvailable: true,
        weight: 250,
        category: "Makanan",
        tags: JSON.stringify(["lampung", "keripik-pisang", "oleh-oleh"]),
      },
    })

    await prisma.productVariant.createMany({
      data: [
        { productId: product1.id, name: "Ukuran", value: "Kecil (150gr)", price: 25000, stock: 100, sku: "KP-KECIL" },
        { productId: product1.id, name: "Ukuran", value: "Sedang (250gr)", price: 35000, stock: 80, sku: "KP-SEDANG" },
        { productId: product1.id, name: "Ukuran", value: "Besar (500gr)", price: 60000, stock: 20, sku: "KP-BESAR" },
      ],
    })

    const product2 = await prisma.product.create({
      data: {
        catalogId: catalog1.id,
        name: "Kopi Robusta Lampung 200gr",
        description: "Kopi robusta asli Lampung, biji pilihan dari perkebunan kaki Gunung Sugih.",
        slug: "kopi-robusta-lampung",
        price: 45000,
        currency: "IDR",
        jastipFee: 4500,
        images: JSON.stringify([PROD("kopi")]),
        thumbnailUrl: PROD("kopi"),
        stock: 150,
        isAvailable: true,
        weight: 200,
        category: "Makanan",
        tags: JSON.stringify(["kopi", "lampung", "robusta"]),
      },
    })

    await prisma.productVariant.createMany({
      data: [
        { productId: product2.id, name: "Kemasan", value: "Bubuk 200gr", price: 45000, stock: 80, sku: "KOPI-BUBUK" },
        { productId: product2.id, name: "Kemasan", value: "Biji 200gr", price: 50000, stock: 50, sku: "KOPI-BIJI" },
        { productId: product2.id, name: "Kemasan", value: "Bubuk 500gr", price: 95000, stock: 20, sku: "KOPI-500" },
      ],
    })

    console.log("✅ Catalog & Products created")
  }

  // 3. Create Orders
  const order1 = await prisma.order.create({
    data: {
      orderNumber: "JST-MTQ3-8K2F",
      buyerId: user1.id,
      status: "DP_PAID",
      itemPrice: 35000,
      jastipFee: 3500,
      adminFee: 700,
      shippingCost: 15000,
      totalPrice: 54200,
      dpAmount: 27100,
      dpPercentage: 50,
      finalAmount: 27100,
      dpPaidAt: new Date(),
      escrowStatus: "HELD",
      buyerNote: "Tolong pilih yang kualitas terbaik ya kak",
    },
  })

  await prisma.orderItem.create({
    data: {
      orderId: order1.id,
      productId: (await prisma.product.findFirst())!.id,
      productName: "Keripik Pisang Lampung Manis",
      productImage: PROD("keripik"),
      variantName: "Ukuran",
      variantValue: "Sedang (250gr)",
      quantity: 1,
      unitPrice: 35000,
      totalPrice: 35000,
    },
  })

  // 4. Create Chat Room & Messages
  const chatRoom = await prisma.chatRoom.create({
    data: {
      orderId: order1.id,
      title: "Order #JST-MTQ3-8K2F",
    },
  })

  await prisma.chatParticipant.createMany({
    data: [
      { roomId: chatRoom.id, userId: user1.id, isOnline: true },
      { roomId: chatRoom.id, userId: bandarLampungUser.id, isOnline: true },
    ],
  })

  await prisma.chatMessage.createMany({
    data: [
      { roomId: chatRoom.id, senderId: bandarLampungUser.id, content: "Halo kak, ada yang bisa saya bantu?", createdAt: new Date(Date.now() - 3600000) },
      { roomId: chatRoom.id, senderId: user1.id, content: "Mau nitip keripik pisang Lampung 500gr dong kak", createdAt: new Date(Date.now() - 3000000) },
      { roomId: chatRoom.id, senderId: bandarLampungUser.id, content: "Siap kak, nanti saya cek ke tokonya dulu ya", createdAt: new Date(Date.now() - 2400000) },
    ],
  })

  // 5. Create Open Request (Titip Massal)
  await prisma.openRequest.create({
    data: {
      buyerId: user1.id,
      title: "Cari jastipper beli Kopi Lampung dari Bandar Lampung ke Jakarta",
      description: "Mau beli kopi robusta Lampung 500gr untuk oleh-oleh teman kantor.",
      productName: "Kopi Robusta Lampung 500gr",
      productUrl: "https://www.tokopedia.com/lampungkopi/robusta",
      productImage: PROD("kopi"),
      estimatedPrice: 150000,
      storeName: "Pusat Oleh-Oleh Lampung",
      storeLocation: "Jl. Raden Intan No. 45, Bandar Lampung",
      storeLat: -5.4298,
      storeLng: 105.2614,
      geofenceRadius: 5000,
      deliveryCity: "Jakarta",
      maxBudget: 200000,
      jastipFee: 20000,
      isActive: true,
      isUrgent: true,
      expiresAt: new Date(Date.now() + 86400000),
      matchedJastippers: 3,
      proposals: 2,
      backupPreferences: JSON.stringify({
        alternatives: [{ name: "Kopi Lampung Bubuk 250gr", maxPrice: 80000 }],
      }),
      source: "MANUAL",
    },
  })

  // 6. Create Wallet for user
  await prisma.wallet.create({
    data: {
      userId: user1.id,
      balance: 250000,
      escrowBalance: 27100,
      currency: "IDR",
    },
  })

  // 7. Set Platform Fee
  await prisma.platformFee.createMany({
    data: [
      { feeName: "admin_fee", feeType: "PERCENTAGE", feeValue: 2, currency: "IDR" },
      { feeName: "shipping_insurance", feeType: "FIXED", feeValue: 5000, currency: "IDR" },
    ],
  })

  console.log("\n🎉 Database seeded successfully!")
  console.log("📧 Demo login: demo@jastip.app / demo1234")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })