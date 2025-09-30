
import { Calendar, Tag, ArrowRight, Users, Award, Heart } from 'lucide-react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const News = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            News & Updates
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed about our latest activities, achievements, and upcoming events. 
            Follow our journey as we continue to make a difference in children's lives.
          </p>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Featured Article */}
          <Card className="mb-12 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 flex items-center justify-center">
                <div className="text-center">
                  <Award className="h-24 w-24 text-primary mx-auto mb-6" />
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    Featured News
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>December 15, 2024</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Tag className="h-4 w-4" />
                    <span>Recognition</span>
                  </div>
                </div>
                <h2 className="text-3xl font-bold mb-6">
                  Lady Atinuke Memorial Home Receives National Excellence Award
                </h2>
                <p className="text-muted-foreground mb-6">
                  We are honored to announce that our home has been recognized with the 
                  National Excellence Award for Outstanding Child Care Services by the 
                  Ministry of Women Affairs and Social Development.
                </p>
                <p className="text-muted-foreground mb-6">
                  This prestigious award acknowledges our commitment to providing exceptional 
                  care for disabled children and orphans over the past 25 years. The recognition 
                  highlights our innovative programs, dedicated staff, and positive outcomes 
                  for the children in our care.
                </p>
                <Button>
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-semibold">
                    Event
                  </span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    Dec 10, 2024
                  </div>
                </div>
                <CardTitle className="text-lg">Annual Christmas Celebration Planning Underway</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">
                  Our annual Christmas celebration is being planned with special activities, 
                  gift distributions, and community involvement. Volunteers and donors are 
                  welcome to participate in making this holiday magical for our children.
                </p>
                <Button variant="outline" size="sm">Learn More</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">
                    Program Launch
                  </span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    Dec 5, 2024
                  </div>
                </div>
                <CardTitle className="text-lg">New Vocational Training Center Opens</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">
                  We're excited to announce the opening of our new vocational training center, 
                  equipped with modern facilities for computer skills, tailoring, and carpentry 
                  training for our older children.
                </p>
                <Button variant="outline" size="sm">Learn More</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">
                    Partnership
                  </span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    Nov 28, 2024
                  </div>
                </div>
                <CardTitle className="text-lg">New Healthcare Partnership Announced</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">
                  We've partnered with Lagos University Teaching Hospital to provide 
                  specialized medical care and regular health screenings for all children 
                  in our care, ensuring better health outcomes.
                </p>
                <Button variant="outline" size="sm">Learn More</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-semibold">
                    Success Story
                  </span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    Nov 20, 2024
                  </div>
                </div>
                <CardTitle className="text-lg">Former Resident Graduates with Honors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">
                  David Adebayo, who lived at our home from ages 8-18, has graduated 
                  from the University of Lagos with first-class honors in Medicine. 
                  He credits his success to the support and education he received here.
                </p>
                <Button variant="outline" size="sm">Learn More</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-semibold">
                    Fundraising
                  </span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    Nov 15, 2024
                  </div>
                </div>
                <CardTitle className="text-lg">Charity Run Raises ₦2.5 Million</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">
                  The annual "Run for Hope" charity event was a tremendous success, 
                  with over 500 participants helping us raise ₦2.5 million for our 
                  educational programs and medical equipment needs.
                </p>
                <Button variant="outline" size="sm">Learn More</Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-semibold">
                    Volunteer News
                  </span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    Nov 8, 2024
                  </div>
                </div>
                <CardTitle className="text-lg">International Volunteer Week Celebrates Global Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm">
                  During International Volunteer Week, we celebrated the contributions 
                  of our 150+ volunteers from around the world who dedicate their time 
                  and skills to supporting our children.
                </p>
                <Button variant="outline" size="sm">Learn More</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-muted-foreground">Join us for these special events and activities</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-primary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Heart className="h-6 w-6 text-primary mr-2 fill-current" />
                    Christmas Celebration
                  </CardTitle>
                  <span className="text-sm text-muted-foreground">Dec 25, 2024</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Join us for our annual Christmas celebration with gift distributions, 
                  special meals, entertainment, and community activities for all our children.
                </p>
                <Button size="sm">RSVP</Button>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-secondary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Users className="h-6 w-6 text-secondary mr-2" />
                    Volunteer Orientation
                  </CardTitle>
                  <span className="text-sm text-muted-foreground">Jan 15, 2025</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  New volunteer orientation session covering our programs, policies, 
                  and how to get involved in making a difference in children's lives.
                </p>
                <Button size="sm" variant="outline">Register</Button>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-accent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Award className="h-6 w-6 text-accent mr-2" />
                    Annual Fundraising Gala
                  </CardTitle>
                  <span className="text-sm text-muted-foreground">Feb 20, 2025</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Our premier fundraising event featuring dinner, entertainment, 
                  auction, and recognition of outstanding supporters and volunteers.
                </p>
                <Button size="sm">Get Tickets</Button>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-green-500">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Users className="h-6 w-6 text-green-500 mr-2" />
                    Open House Day
                  </CardTitle>
                  <span className="text-sm text-muted-foreground">Mar 10, 2025</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Visit our facilities, meet our staff and children, learn about our 
                  programs, and discover how you can get involved in our mission.
                </p>
                <Button size="sm" variant="outline">Learn More</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter to receive the latest news, success stories, 
              and updates about our programs and the children we serve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="px-8">Subscribe</Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default News;
