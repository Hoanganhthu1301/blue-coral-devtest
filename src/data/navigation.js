import { BarChart3, Coffee, HandPlatter, MonitorSmartphone, QrCode, ReceiptText } from 'lucide-react'

export const navigationItems = [
  {
    label: 'Giải pháp',
    href: '#solutions',
    hasMegaMenu: true,
  },
  {
    label: 'Thiết bị',
    href: '#devices',
  },
  {
    label: 'Bảng giá',
    href: '#pricing',
  },
  {
    label: 'Hỗ trợ',
    href: '#support',
  },
]

export const megaMenuItems = [
  {
    title: 'Quản lý nhà hàng',
    description: 'Điều phối order, bàn và bếp trên một nền tảng.',
    href: '#restaurant',
    icon: HandPlatter,
  },
  {
    title: 'Quán cà phê',
    description: 'Tăng tốc bán hàng tại quầy, mang đi và giao tận nơi.',
    href: '#cafe',
    icon: Coffee,
    featured: true,
  },
  {
    title: 'Menu QR',
    description: 'Khách tự xem món, gọi món và thanh toán nhanh.',
    href: '#qr-menu',
    icon: QrCode,
  },
  {
    title: 'Báo cáo doanh thu',
    description: 'Theo dõi hiệu quả vận hành theo thời gian thực.',
    href: '#reporting',
    icon: BarChart3,
  },
  {
    title: 'Thiết bị bán hàng',
    description: 'Kết nối máy in, màn hình bếp và thiết bị thu ngân.',
    href: '#hardware',
    icon: MonitorSmartphone,
  },
  {
    title: 'Hóa đơn điện tử',
    description: 'Tạo và quản lý hóa đơn rõ ràng cho từng giao dịch.',
    href: '#receipt',
    icon: ReceiptText,
  },
]
