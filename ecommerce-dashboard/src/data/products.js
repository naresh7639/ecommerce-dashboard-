const products = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: Math.floor(Math.random() * 1000) + 100,
  category: ['Electronics', 'Clothes', 'Books'][i % 3],
  rating: (Math.random() * 5).toFixed(1),
  image: `https://picsum.photos/200/150?random=${i}`
}));

export default products;
