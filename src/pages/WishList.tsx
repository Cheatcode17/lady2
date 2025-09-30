import Layout from '@/components/Layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const wishListItems = [
  { category: "Clothing & Shoes", items: ["T-shirts", "Dresses", "Shorts", "Sandals", "Sneakers", "Socks", "Underwear"] },
  { category: "Educational Supplies", items: ["Notebooks", "Pens & Pencils", "Textbooks", "School Bags", "Art Supplies", "Calculators"] },
  { category: "Medical Supplies", items: ["First Aid Kits", "Thermometers", "Bandages", "Sanitizers", "Prescription Medicines"] },
  { category: "Food & Hygiene", items: ["Rice", "Beans", "Cooking Oil", "Toiletries", "Soap", "Toothpaste", "Sanitary Pads"] },
  { category: "Toys & Games", items: ["Board Games", "Puzzles", "Balls", "Building Blocks", "Story Books"] },
  { category: "Bedding & Furniture", items: ["Mattresses", "Bed Sheets", "Pillows", "Blankets", "Tables", "Chairs"] },
];

const WishList = () => (
  <Layout>
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Wish List</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your in-kind donations help us provide a safe, nurturing, and joyful environment for every child. Here are some of the most needed items:
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishListItems.map((group) => (
            <Card key={group.category}>
              <CardHeader>
                <CardTitle>{group.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2">
                  {group.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default WishList;