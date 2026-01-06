const products = [
  {
    "name": "Nhẫn Kim Cương Solitaire PNJ",
    "image": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800",
    "description": "Thiết kế kinh điển với viên chủ kim cương tự nhiên 5.4 ly, giác cắt Excellent.",
    "category": "Nhẫn",
    "price": 25000000,
    "countInStock": 5,
    "discount": 25,
    "isPromotional": true
  },
  {
    "name": "Nhẫn Cưới Vàng Hồng 18K",
    "image": "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800",
    "description": "Cặp nhẫn cưới thiết kế hiện đại, khắc tên miễn phí, bảo hành trọn đời.",
    "category": "Nhẫn",
    "price": 12500000,
    "countInStock": 10,
    "discount": 15,
    "isPromotional": true
  },
  {
    "name": "Nhẫn Signet Đính Đá Đen",
    "image": "https://www.elleman.vn/wp-content/uploads/2018/03/18/nhan-nam-signet-ring-01.jpg",
    "description": "Nhẫn cá tính, mạnh mẽ với đá Onyx đen huyền bí.",
    "category": "Nhẫn",
    "price": 8900000,
    "countInStock": 3,
    "discount": 20,
    "isPromotional": true
  },
  {
    "name": "Dây Chuyền Bạc Ý Cỏ 4 Lá",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800",
    "description": "Biểu tượng của sự may mắn, chất liệu bạc Ý S925 sáng bóng.",
    "category": "Dây chuyền",
    "price": 1800000,
    "countInStock": 20,
    "discount": 30,
    "isPromotional": true
  },
  {
    "name": "Vòng Cổ Ngọc Trai Akoya",
    "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800",
    "description": "Ngọc trai biển Akoya tuyển chọn, ánh xà cừ hồng phấn sang trọng.",
    "category": "Dây chuyền",
    "price": 45000000,
    "countInStock": 2
  },
  {
    "name": "Bông Tai Vàng Trắng Luxury",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800",
    "description": "Thiết kế dáng dài dự tiệc, đính đá Cubic Zirconia cao cấp.",
    "category": "Bông tai",
    "price": 5600000,
    "countInStock": 8
  },
  {
    "name": "Khuyên Tai Nụ Đá Sapphire",
    "image": "https://images.unsplash.com/photo-1590543666031-628d0e704a25?q=80&w=800",
    "description": "Đá Sapphire xanh dương tự nhiên, chấu vàng 14K chắc chắn.",
    "category": "Bông tai",
    "price": 3200000,
    "countInStock": 15
  },
  {
    "name": "Lắc Tay Charm Pandora",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800",
    "description": "Lắc tay bạc phối charm thủy tinh Murano độc đáo.",
    "category": "Lắc tay",
    "price": 4200000,
    "countInStock": 12
  },
  {
    "name": "Nhẫn Vàng Trắng Đính Moissanite 7 Ly",
    "image": "https://images.unsplash.com/photo-1655707063496-e1c00b3280de?q=80&w=1170",
    "description": "Viên Moissanite sáng rực, độ lửa cao không thua kém kim cương.",
    "category": "Nhẫn",
    "price": 9800000,
    "countInStock": 7
  },
  {
    "name": "Nhẫn Bạc Ý Khắc Hoa Văn",
    "image": "https://images.unsplash.com/photo-1670954951598-897120f83f10?q=80&w=687",
    "description": "Nhẫn bạc S925, khắc hoa văn cổ điển tinh tế.",
    "category": "Nhẫn",
    "price": 850000,
    "countInStock": 25
  },
  {
    "name": "Nhẫn Titanium Không Đen",
    "image": "https://images.unsplash.com/photo-1679881718111-49b734da7fde?w=600",
    "description": "Chất liệu titanium chống xước, bền bỉ, không gỉ sét.",
    "category": "Nhẫn",
    "price": 450000,
    "countInStock": 40
  },
  {
    "name": "Dây Chuyền Vàng Ý Mặt Trăng",
    "image": "https://media.istockphoto.com/id/1263425226/fr/photo/pendentif-de-lune-de-croissant-dor.webp",
    "description": "Mặt dây hình mặt trăng đính đá CZ tinh xảo.",
    "category": "Dây chuyền",
    "price": 2300000,
    "countInStock": 18
  },
  {
    "name": "Dây Chuyền Ngọc Trai Nước Ngọt",
    "image": "https://media.istockphoto.com/id/1452167051/fr/photo/collier-de-perles-de-cha%C3%AEne-dor%E9e.webp",
    "description": "Ngọc trai trắng tự nhiên, dây bạc Ý thanh lịch.",
    "category": "Dây chuyền",
    "price": 2750000,
    "countInStock": 10
  },
  {
    "name": "Mặt Dây Chữ Cái Vàng 14K",
    "image": "https://media.istockphoto.com/id/1295044881/fr/photo/collier-de-lettres-en-or.webp",
    "description": "Mặt dây chữ cái cá nhân hóa, món quà ý nghĩa.",
    "category": "Dây chuyền",
    "price": 3200000,
    "countInStock": 14
  },
  {
    "name": "Bông Tai Ngọc Trai Trẻ Trung",
    "image": "https://plus.unsplash.com/premium_photo-1739548332624-399962d3a265?w=600",
    "description": "Thiết kế đơn giản, phù hợp đi học, đi làm.",
    "category": "Bông tai",
    "price": 950000,
    "countInStock": 30
  },
  {
    "name": "Bông Tai Vàng 24K Tròn",
    "image": "https://images.unsplash.com/photo-1708389828544-b394501c5700?w=600",
    "description": "Bông tai vàng 24K dạng tròn truyền thống.",
    "category": "Bông tai",
    "price": 3700000,
    "countInStock": 6
  },
  {
    "name": "Khuyên Tai Form Mini Hàn Quốc",
    "image": "https://images.unsplash.com/photo-1749027886921-606b713795a1?w=600",
    "description": "Kiểu dáng nhỏ xinh, phong cách ulzzang.",
    "category": "Bông tai",
    "price": 190000,
    "countInStock": 60
  },
  {
    "name": "Lắc Tay Bạc Xoắn S925",
    "image": "https://images.unsplash.com/photo-1723522938865-3df1a9399fd5?w=600",
    "description": "Thiết kế dây xoắn tinh tế, sáng bóng.",
    "category": "Lắc tay",
    "price": 1250000,
    "countInStock": 22
  },
  {
    "name": "Lắc Tay Vàng Ý Đính Đá",
    "image": "https://images.unsplash.com/photo-1691370298583-4364b396e1e3?w=600",
    "description": "Phong cách sang trọng, phù hợp dự tiệc.",
    "category": "Lắc tay",
    "price": 5200000,
    "countInStock": 8
  },
  {
    "name": "Vòng Tay Gỗ Trầm Hương",
    "image": "https://images.unsplash.com/photo-1669908754027-ca2346eb47f8?w=600",
    "description": "Mùi thơm tự nhiên, mang lại sự thư thái.",
    "category": "Lắc tay",
    "price": 1500000,
    "countInStock": 12
  },
  {
    "name": "Vòng Cổ Choker Ren Đen",
    "image": "https://plus.unsplash.com/premium_photo-1764107149673-6ba260acfff4?w=600",
    "description": "Phong cách thời trang cá tính, dễ phối đồ.",
    "category": "Dây chuyền",
    "price": 120000,
    "countInStock": 50
  },
  {
    "name": "Nhẫn Bản To Street Style",
    "image": "https://images.unsplash.com/photo-1657426057065-34972f108e4e?w=600",
    "description": "Phong cách đường phố mạnh mẽ, chất liệu thép 316L.",
    "category": "Nhẫn",
    "price": 300000,
    "countInStock": 35
  },
  {
    "name": "Nhẫn Kiềng Vàng Lụa 18K",
    "image": "https://images.unsplash.com/photo-1670954999999-example?w=600",
    "description": "Thiết kế kiềng tròn mềm mại, vàng 18K sang trọng.",
    "category": "Nhẫn",
    "price": 18500000,
    "countInStock": 4
  },
{
  "name": "Nhẫn Vương Miện Nữ Hoàng 14K",
  "image": "https://images.unsplash.com/photo-1518544801958-efcbf8a7ec10?w=600",
  "description": "Thiết kế vương miện sang trọng, đính đá CZ lấp lánh, tượng trưng cho sự kiêu sa.",
  "category": "Nhẫn",
  "price": 6800000,
  "countInStock": 9,
  "productCollection": "Diamond Ring"
},
{
  "name": "Bông Tai Giọt Nước Pha Lê",
  "image": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600",
  "description": "Kiểu dáng giọt nước mềm mại, pha lê cao cấp phản chiếu ánh sáng tuyệt đẹp.",
  "category": "Bông tai",
  "price": 1500000,
  "countInStock": 20,
  "productCollection": "Spring Collection 2026"
},
{
  "name": "Vòng Tay Đá Mắt Hổ Tự Nhiên",
  "image": "https://images.unsplash.com/photo-1600185365483-26d8ae6cc806?w=600",
  "description": "Đá mắt hổ nâu vàng, mang lại sự tự tin và năng lượng tích cực.",
  "category": "Lắc tay",
  "price": 900000,
  "countInStock": 18,
  "productCollection": "Spring Collection 2026"
},
{
  "name": "Dây Chuyền Hoa Hồng Bạc Ý",
  "image": "https://images.unsplash.com/photo-1520962918287-7448c2878f65?w=600",
  "description": "Mặt hoa hồng được trạm khắc tinh xảo, chất liệu bạc S925 cao cấp.",
  "category": "Dây chuyền",
  "price": 2100000,
  "countInStock": 15,
  "productCollection": "Wedding Season 2025"
},
{
  "name": "Bông Tai Kim Cương Moissanite 6 Ly",
  "image": "https://images.unsplash.com/photo-1516205651411-aef33a44f7c2?w=600",
  "description": "Đôi hoa tai sang trọng với Moissanite lửa mạnh, phù hợp dự tiệc.",
  "category": "Bông tai",
  "price": 7200000,
  "countInStock": 5,
  "productCollection": "Wedding Season 2025"
},
{
  "name": "Lắc Tay Chuỗi Ngọc Hồng",
  "image": "https://images.unsplash.com/photo-1599058917212-d750089bc07f?w=600",
  "description": "Chuỗi ngọc hồng nhẹ nhàng, phong cách nữ tính, dễ phối trang phục.",
  "category": "Lắc tay",
  "price": 2500000,
  "countInStock": 14,
  "productCollection": "Spring Collection 2026"
},
{
  "name": "Nhẫn Kim Cương Cushion 3.5 Ly",
  "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
  "description": "Nhẫn đính kim cương Cushion thiên hạng cao, giác cắt hoàn hảo.",
  "category": "Nhẫn",
  "price": 18900000,
  "countInStock": 3,
  "productCollection": "Diamond Ring"
},
{
  "name": "Bông Tai Hoa Sen Vàng 18K",
  "image": "https://images.unsplash.com/photo-1572634291014-8ec12ae08bdf?w=600",
  "description": "Thiết kế hoa sen thanh thoát, vàng 18K thịnh hành.",
  "category": "Bông tai",
  "price": 8500000,
  "countInStock": 4,
  "productCollection": "Wedding Season 2025"
},
{
  "name": "Lắc Tay Ngọc Xianggang Xanh",
  "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800",
  "description": "Ngọc Xianggang xanh tự nhiên, tượng trưng may mắn và bình an.",
  "category": "Lắc tay",
  "price": 3600000,
  "countInStock": 11,
  "productCollection": "Spring Collection 2026"
},
{
  "name": "Nhẫn Cưới Vàng Trắng Kim Cương",
  "image": "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800",
  "description": "Cặp nhẫn cưới vàng trắng 18K kết hợp kim cương tự nhiên tinh xảo.",
  "category": "Nhẫn",
  "price": 28000000,
  "countInStock": 2,
  "productCollection": "Wedding Season 2025"
},
{
  "name": "Dây Chuyền Kim Cương Pendant",
  "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800",
  "description": "Mặt dây hình nước ngoài kim cương 2.0 ly, gắn chặt vàng 18K.",
  "category": "Dây chuyền",
  "price": 16500000,
  "countInStock": 3,
  "productCollection": "Diamond Ring"
},
{
  "name": "Bông Tai Nụ Hoa Bạc Ý",
  "image": "https://images.unsplash.com/photo-1632821776341-e67b0ba7c5d4?w=600",
  "description": "Thiết kế nụ hoa nhỏ xinh, bạc S925 cao cấp cho phái đẹp.",
  "category": "Bông tai",
  "price": 1350000,
  "countInStock": 22,
  "productCollection": "Spring Collection 2026"
}
]
export default products;
