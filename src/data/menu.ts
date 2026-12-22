/** Prices in Kenyan shillings, taken from the printed menu. Edit here to update the site. */
export type Dish = [name: string, price: number];
export type MenuPart = { id: string; label: string; groups: { title: string; dishes: Dish[] }[] };

export const menu: MenuPart[] = [
  {
    id: "mains",
    label: "Mains",
    groups: [
      { title: "Chicken", dishes: [["Chicken stew", 600], ["Chicken curry", 650], ["Honey glazed chicken", 700]] },
      { title: "Fish", dishes: [["Whole tilapia, fried or stewed", 400], ["Pan-fried fish", 450], ["Whole fish in coconut sauce", 500], ["Fish fillet in coconut sauce", 600]] },
      { title: "Beef", dishes: [["Beef fry", 350], ["Beef stew", 400], ["Beef stir fry", 450]] },
      { title: "Vegetables", dishes: [["Seed Village special githeri", 300], ["Stir-fried vegetables", 300], ["Yellow bean stew in coconut sauce", 300], ["Vegetable curry", 350]] },
      { title: "Burgers", dishes: [["Beef burger", 600], ["Chicken burger", 650]] },
    ],
  },
  {
    id: "sides",
    label: "Greens and sides",
    groups: [
      { title: "Traditional vegetables", dishes: [["Sautéed managu", 100], ["Sautéed kale", 50], ["Sautéed spinach", 50], ["Sautéed cabbage", 50]] },
      { title: "Sides", dishes: [["Whole meal ugali, white or brown", 50], ["Pumpkin chapati", 50], ["Green banana (matoke)", 100], ["French fries or wedges", 150]] },
      { title: "Soups", dishes: [["Mushroom soup", 300], ["Butternut soup", 300], ["Clear chicken soup", 350]] },
      { title: "Salads", dishes: [["Tropical fruit salad", 250], ["Cobb salad", 250], ["Garden salad", 300], ["Caesar salad", 300], ["Tropical fruit platter", 350], ["Chicken salad", 400], ["Fruit salad with chia, yoghurt and honey", 400]] },
    ],
  },
  {
    id: "light",
    label: "Breakfast and bites",
    groups: [
      { title: "Breakfast", dishes: [["Oatmeal porridge with honey", 100], ["Sour porridge", 100], ["Eggs, fried or boiled (2)", 70], ["Egg pancakes (2)", 150], ["Sweet potatoes", 150], ["Arrowroots", 150]] },
      { title: "Bites", dishes: [["Vegetable samosas (2)", 70], ["Beef samosas (2)", 100], ["Chicken samosas (2)", 100], ["Fish samosas (2)", 100], ["Vegetable sandwich", 350], ["Chicken sandwich", 400], ["Tacos (2)", 500]] },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    groups: [
      { title: "Tea", dishes: [["Kenyan tea with milk", 50], ["English tea", 70], ["Masala tea", 70], ["Fresh ginger tea", 70], ["Herbal tea, green or hibiscus", 70], ["Lemon tea with honey", 70], ["Dawa: ginger, cinnamon, lemon, honey", 100], ["Hot chocolate, dark or white", 100]] },
      { title: "Coffee", dishes: [["Espresso", 150], ["Cappuccino", 200], ["Latte", 200], ["Mocha", 200]] },
      { title: "Juices", dishes: [["Mango", 100], ["Pineapple", 100], ["Passion", 150], ["Carrot", 100], ["Carrot and beetroot", 100], ["Carrot, spinach, apple, lemon", 150], ["Carrot, apple, cucumber", 150]] },
      { title: "Smoothies and fruit cocktails", dishes: [["Banana, avocado, milk", 100], ["Watermelon, pawpaw, avocado", 150], ["Pineapple, banana, mango", 150], ["Mango, pawpaw, pineapple, banana, avocado", 200], ["Mango, passion, orange", 200], ["Pineapple, mint", 200], ["Banana, oats, honey, cinnamon, milk", 250]] },
    ],
  },
];
