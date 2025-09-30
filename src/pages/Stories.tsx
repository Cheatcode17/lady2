import { Heart, Calendar, ArrowRight, Quote } from 'lucide-react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Utility to generate a random year and month between 2008 and 2023
function getRandomDate() {
  const year = Math.floor(Math.random() * (2023 - 2008 + 1)) + 2008;
  const month = Math.floor(Math.random() * 12) + 1;
  return { year, month };
}

// Example stories array
const stories = [
  {
    id: 1,
    title: "A New Beginning",
    description: "Jane found hope and a loving family at our home.",
    image: "/stories/jane.jpg",
  },
  {
    id: 2,
    title: "Education for All",
    description: "Samuel excelled in school after joining our program.",
    image: "/stories/samuel.jpg",
  },
  // ...other stories...
].map(story => ({
  ...story,
  ...getRandomDate()
}));

const Stories = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Success Stories
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the inspiring journeys of the children we've had the privilege to serve. 
            These stories showcase the power of love, care, and community support.
          </p>
        </div>
      </section>

      {/* Featured Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="mb-16 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 flex items-center justify-center">
                <div className="text-center">
                  <Heart className="h-24 w-24 text-primary mx-auto mb-6 fill-current" />
                  <h3 className="text-2xl font-bold mb-4">Featured Story</h3>
                  <p className="text-muted-foreground">A journey of hope and transformation</p>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
                  <Calendar className="h-4 w-4" />
                  <span>December 2024</span>
                </div>
                <h2 className="text-3xl font-bold mb-6">From Challenges to Champions: Kemi's Story</h2>
                <p className="text-muted-foreground mb-6">
                  When Kemi arrived at our home at age 6 with multiple physical disabilities, 
                  doctors said she would never walk independently. Today, at 16, she not only 
                  walks but has become a talented artist and advocates for disability rights.
                </p>
                <p className="text-muted-foreground mb-6">
                  Through years of dedicated therapy, education, and unconditional love from our 
                  staff and volunteers, Kemi has exceeded every expectation. Her artwork has been 
                  featured in local galleries, and she recently won a scholarship to study art therapy.
                </p>
                <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground mb-6">
                  "This place didn't just give me a home, it gave me wings to fly. 
                  I want to use my art to help other children like me believe in their dreams."
                  <footer className="text-sm font-semibold mt-2">- Kemi, Age 16</footer>
                </blockquote>
                
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">More Success Stories</h2>
            <p className="text-muted-foreground">Every child has a unique journey of growth and achievement</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>November 2024</span>
                </div>
                <CardTitle>A Future Doctor in the Making</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  David, who came to us as an orphan at age 8, has just been accepted 
                  into medical school with a full scholarship. His dream of becoming 
                  a pediatric surgeon is becoming reality.
                </p>
                <div className="bg-primary/10 p-3 rounded mb-4">
                  <Quote className="h-4 w-4 text-primary mb-2" />
                  <p className="text-sm italic">
                    "I want to heal children just like the doctors here healed my heart."
                  </p>
                </div>
                
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>October 2024</span>
                </div>
                <CardTitle>Finding Her Voice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Born with hearing impairment, Fatima learned sign language and 
                  speech therapy at our home. She's now a successful graphic designer 
                  and advocates for the deaf community.
                </p>
                <div className="bg-secondary/10 p-3 rounded mb-4">
                  <Quote className="h-4 w-4 text-secondary mb-2" />
                  <p className="text-sm italic">
                    "My disability became my superpower when I learned to see the world differently."
                  </p>
                </div>
                              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>September 2024</span>
                </div>
                <CardTitle>Athletic Achievement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Despite losing his leg in an accident, Emmanuel discovered his 
                  passion for Paralympic sports. He recently won gold in the 
                  national para-athletics championship.
                </p>
                <div className="bg-accent/10 p-3 rounded mb-4">
                  <Quote className="h-4 w-4 text-accent mb-2" />
                  <p className="text-sm italic">
                    "They taught me that limitations exist only in our minds."
                  </p>
                </div>
                              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>August 2024</span>
                </div>
                <CardTitle>Music Heals</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Sarah, who struggled with autism, found her voice through music 
                  therapy. She's now performing with the national youth orchestra 
                  and teaching other children.
                </p>
                <div className="bg-green-100 p-3 rounded mb-4">
                  <Quote className="h-4 w-4 text-green-600 mb-2" />
                  <p className="text-sm italic">
                    "Music became the language I could finally speak fluently."
                  </p>
                </div>
              
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>July 2024</span>
                </div>
                <CardTitle>Tech Innovator</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Born with cerebral palsy, Ahmed learned to code using adaptive 
                  technology. His mobile app for disability support has helped 
                  thousands of users worldwide.
                </p>
                <div className="bg-blue-100 p-3 rounded mb-4">
                  <Quote className="h-4 w-4 text-blue-600 mb-2" />
                  <p className="text-sm italic">
                    "Technology gave me the power to change the world from my wheelchair."
                  </p>
                </div>
                
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>June 2024</span>
                </div>
                <CardTitle>Giving Back</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Grace, now a successful nurse, returns every month to volunteer 
                  at the home where she grew up. She's dedicated her life to 
                  caring for children with special needs.
                </p>
                <div className="bg-purple-100 p-3 rounded mb-4">
                  <Quote className="h-4 w-4 text-purple-600 mb-2" />
                  <p className="text-sm italic">
                    "This home raised me, now it's my turn to help raise others."
                  </p>
                </div>
                
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      
    </Layout>
  );
};

export default Stories;
