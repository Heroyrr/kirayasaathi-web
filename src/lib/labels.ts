export const LABELS: Record<string, string> = {
  ac: 'AC', car_parking: 'Car parking', bike_parking: 'Bike parking', wifi: 'WiFi', geyser: 'Geyser',
  fridge: 'Fridge', tv: 'TV', washing_machine: 'Washing machine', wardrobe: 'Wardrobe',
  power_backup: 'Power backup', lift: 'Lift', cctv: 'CCTV', meals: 'Meals', housekeeping: 'Housekeeping',
  attached_bath: 'Attached bath', balcony: 'Balcony', ro_water: 'RO water', bed: 'Bed', mattress: 'Mattress',
  hostel: 'Hostel', pg: 'PG', private_room: 'Private room', '1rk': '1 RK', '1bhk': '1 BHK',
  '2bhk': '2 BHK', '3bhk': '3 BHK',
}
export const label = (k: string) => LABELS[k] ?? k.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase())

export const UNIT_FILTERS = ['pg', 'hostel', 'private_room', '1rk', '1bhk', '2bhk', '3bhk']
export const AMENITY_FILTERS = [
  'ac', 'wifi', 'meals', 'car_parking', 'lift', 'power_backup', 'cctv',
  'attached_bath', 'balcony', 'geyser', 'washing_machine', 'ro_water',
]
