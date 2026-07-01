import bydImg from '../assets/byd.jpg';

const CARS = [
  {
    id: 1,
    name: 'BYD Dolphin',
    type: 'EV',
    price: 4400000,
    range: '340 km/charge',
    available: true,
    imageUrl: bydImg,
  },
  {
    id: 2,
    name: 'Tesla Model 3',
    type: 'EV',
    price: 3200000,
    range: '560 km/charge',
    available: false,
    imageUrl: null,
  },
  {
    id: 3,
    name: 'BMW X5',
    type: 'SUV',
    price: 9500000,
    range: '600 km/tank',
    available: true,
    imageUrl:
      'https://bmw-laxmi.com.np/assets/frontend/images/all-models/x-series/x5/highlights/image.1575863951689.jpg',
  },
  {
    id: 4,
    name: 'Audi Q7',
    type: 'Hybrid',
    price: 8700000,
    range: '480 km/tank',
    available: false,
    imageUrl: null,
  },
  {
    id: 5,
    name: 'Mercedes C-Class',
    type: 'Sedan',
    price: 5800000,
    range: '500 km/tank',
    available: true,
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Mercedes-Benz_W206_IMG_6380.jpg/3840px-Mercedes-Benz_W206_IMG_6380.jpg',
  },
]

export default CARS;
