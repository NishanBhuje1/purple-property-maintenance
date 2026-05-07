export interface Service {
  id: string
  name: string
  emoji: string
  icon: string
  description: string
  shortDesc: string
}

export const services: Service[] = [
  {
    id: 'lawn-mowing',
    name: 'Lawn Mowing',
    emoji: '🌿',
    icon: 'Scissors',
    shortDesc: 'Regular trims & overdue revivals',
    description:
      'Whether your lawn needs a regular trim or hasn\'t been touched in months, Hamish handles both. Regular touch-ups keep things tidy; overdue revivals bring neglected lawns back to life.',
  },
  {
    id: 'gardens',
    name: 'Gardens',
    emoji: '🌸',
    icon: 'Flower2',
    shortDesc: 'Weeding, mulching, pruning & planting',
    description:
      'From weeding and mulching to pruning and planting, your garden beds and borders are kept healthy and looking their best all year round.',
  },
  {
    id: 'driveway-cleaning',
    name: 'Driveway Cleaning',
    emoji: '🧹',
    icon: 'Droplets',
    shortDesc: 'High-pressure cleaning for driveways',
    description:
      'High-pressure cleaning strips away years of grime, oil stains, and moss from concrete, pavers, and asphalt driveways — leaving them looking brand new.',
  },
  {
    id: 'house-exterior-cleaning',
    name: 'House Exterior Cleaning',
    emoji: '🏠',
    icon: 'Home',
    shortDesc: 'Soft-wash & pressure-wash treatments',
    description:
      'Soft-wash and pressure-wash treatments remove mould, lichen, and built-up grime from walls, fences, and other exterior surfaces safely and thoroughly.',
  },
  {
    id: 'window-washing',
    name: 'Window Washing',
    emoji: '🪟',
    icon: 'Sparkles',
    shortDesc: 'Streak-free inside & out',
    description:
      'Streak-free window cleaning, inside and out. Hamish brings the right tools for ground-floor and upper-storey windows to give you a clear view every time.',
  },
  {
    id: 'solar-panel-cleaning',
    name: 'Solar Panel Cleaning',
    emoji: '☀️',
    icon: 'Sun',
    shortDesc: 'Protect your energy savings',
    description:
      'Dirty panels lose efficiency. Regular cleaning by Hamish keeps your solar investment performing at its best — protecting your energy savings long-term.',
  },
  {
    id: 'gutter-cleaning',
    name: 'Gutter Cleaning',
    emoji: '🌧️',
    icon: 'CloudRain',
    shortDesc: 'Clear blockages, protect your home',
    description:
      'Blocked gutters cause real damage to roofs and foundations. Hamish clears leaves, debris, and blockages so water flows freely and your home stays protected.',
  },
]
