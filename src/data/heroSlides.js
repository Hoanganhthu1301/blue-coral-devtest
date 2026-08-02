import heroLogo from '../assets/images/Logo-v2.png'
import heroBackgroundOne from '../assets/images/background.png'
import heroVisualOne from '../assets/images/hero-visual.png'

// TODO: Replace with slide 2 background
const heroBackgroundTwo = heroBackgroundOne
// TODO: Replace with slide 2 illustration
const heroVisualTwo = heroVisualOne

// TODO: Replace with slide 3 background
const heroBackgroundThree = heroBackgroundOne
// TODO: Replace with slide 3 illustration
const heroVisualThree = heroVisualOne

// TODO: Replace with slide 4 background
const heroBackgroundFour = heroBackgroundOne
// TODO: Replace with slide 4 illustration
const heroVisualFour = heroVisualOne

export const heroSlides = [
  {
    id: 'management',
    logo: heroLogo,
    titleLineOne: 'Quản lý dễ dàng,',
    titleLineTwo: 'bán hàng hiệu quả',
    description:
      'QTable giúp quản lý bán hàng, order, thanh toán và vận hành cửa hàng trên một nền tảng duy nhất. Phù hợp cho quán cà phê, nhà hàng, cửa hàng bán lẻ và nhiều mô hình kinh doanh khác.',
    buttonLabel: 'Đặt lịch tư vấn',
    image: heroVisualOne,
    background: heroBackgroundOne,
    imageAlt: 'Giải pháp quản lý bán hàng QTable',
  },
  {
    id: 'operations',
    logo: heroLogo,
    titleLineOne: 'Tối ưu vận hành,',
    titleLineTwo: 'tiết kiệm thời gian',
    description:
      'Theo dõi đơn hàng, doanh thu và hoạt động cửa hàng theo thời gian thực, giúp đội ngũ vận hành nhanh hơn và hạn chế sai sót trong quá trình phục vụ.',
    buttonLabel: 'Đặt lịch tư vấn',
    image: heroVisualTwo,
    background: heroBackgroundTwo,
    imageAlt: 'Tối ưu vận hành cửa hàng với QTable',
  },
  {
    id: 'revenue',
    logo: heroLogo,
    titleLineOne: 'Nắm bắt,',
    titleLineTwo: 'ra quyết định chính xác',
    description:
      'Báo cáo trực quan giúp chủ cửa hàng theo dõi hiệu quả kinh doanh, nhận biết xu hướng bán hàng và đưa ra quyết định phù hợp dựa trên dữ liệu.',
    buttonLabel: 'Đặt lịch tư vấn',
    image: heroVisualThree,
    background: heroBackgroundThree,
    imageAlt: 'Báo cáo doanh thu trực quan trên QTable',
  },
  {
    id: 'models',
    logo: heroLogo,
    titleLineOne: 'Phù hợp đa dạng,',
    titleLineTwo: 'mô hình kinh doanh',
    description:
      'Từ quán cà phê, nhà hàng và bán lẻ đến các mô hình dịch vụ, QTable cung cấp giải pháp linh hoạt để đáp ứng nhu cầu vận hành thực tế.',
    buttonLabel: 'Đặt lịch tư vấn',
    image: heroVisualFour,
    background: heroBackgroundFour,
    imageAlt: 'QTable phù hợp nhiều mô hình kinh doanh',
  },
]
