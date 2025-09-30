import Layout from '@/components/Layout';
import { Heart, Users, Home, Phone, Mail, ArrowRight, Shield, BookOpen, Utensils, Baby } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import Gallery from '@/components/Gallery';

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center hope-gradient overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
          <div className="max-w-4xl mx-auto">
            <Heart className="h-16 w-16 md:h-20 md:w-20 mx-auto mb-6 fill-current animate-gentle-pulse" />
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Lady Atinuke Oyindamola Memorial Home
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed text-primary-foreground/90">
              Providing specialized care, love, and hope for children with cerebral palsy, 
              epilepsy, down syndrome, autism, and other special needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/donate">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-3 w-full sm:w-auto">
                  <Heart className="h-5 w-5 mr-2 fill-current" />
                  Donate Now
                </Button>
              </Link>
              <Link to="/get-involved">
                <Button variant="outline" size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-3 w-full sm:w-auto">
                  Get Involved
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      {/* About Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Our Mission of Hope
              </h2>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We are committed to creating a nurturing environment where children with special needs 
                can thrive, grow, and reach their full potential. Our specialized programs support 
                children with cerebral palsy, epilepsy, down syndrome, and autism.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="hope-gradient-subtle rounded-lg p-6">
                  <Users className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold mb-2">Specialized Care</h3>
                  <p className="text-sm text-muted-foreground">
                    Expert care tailored to each child's unique needs and abilities.
                  </p>
                </div>
                
                <div className="hope-gradient-subtle rounded-lg p-6">
                  <Heart className="h-8 w-8 text-primary mb-3 fill-current" />
                  <h3 className="font-semibold mb-2">Loving Environment</h3>
                  <p className="text-sm text-muted-foreground">
                    A warm, supportive home where every child feels valued and loved.
                  </p>
                </div>
              </div>
              
              <Link to="/about">
                <Button className="hope-gradient hover:opacity-90 transition-opacity">
                  Learn More About Us
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop" 
                  alt="Children in care" 
                  className="rounded-lg shadow-xl w-full h-64 md:h-80 lg:h-96 object-cover"
                />
                <div className="absolute inset-0 hope-gradient opacity-20 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">Our Services</h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We provide comprehensive care and support services designed to meet the unique needs of each child.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Home className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Residential Care</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Safe, comfortable housing with 24/7 care and supervision for children in need.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Education</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Specialized educational programs tailored to each child's abilities and learning needs.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Heart className="h-12 w-12 text-primary mx-auto mb-4 fill-current" />
                <CardTitle>Medical Care</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Professional medical support and therapy services for children with disabilities.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Utensils className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Nutrition</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Healthy, nutritious meals and dietary support to ensure proper growth and development.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" size="lg">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery 
        title="Moments of Joy"
        description="Capturing the beautiful moments and milestones in our children's journeys"
        className="bg-background"
      />

      {/* Ways to Help */}
      <section id="help" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4">How You Can Help</h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              There are many ways you can make a difference in the lives of the children we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-6 w-6 text-primary mr-2" />
                  Volunteer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Share your time and skills to directly impact the lives of our children.
                </CardDescription>
                <Link to="/get-involved">
                  <Button variant="outline" className="w-full">Join as Volunteer</Button>
                </Link>
              </CardContent>
            </Card>

 <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Baby className="h-6 w-6 text-primary mr-2" />
                  Sponsor
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Sponsor a child's education, medical care, or general needs on a monthly basis.
                </CardDescription>
                <Link to="/get-involved">
                 
                </Link>
              </CardContent>
            </Card>

<Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="h-6 w-6 text-primary mr-2" />
                  Donate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Your financial contribution helps us provide essential care, education, and medical support.
                </CardDescription>
                <Link to="/donate">
                  <Button variant="outline" className="w-full">Make a Donation</Button>
                </Link>
              </CardContent>
            </Card>

           
          </div>
        </div>
      </section>

      

      {/* Call to Action */}
      <section className="py-16 lg:py-24 hope-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Be the Light of Hope
            </h2>
            
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 leading-relaxed">
              Every child deserves love, care, and the opportunity to shine. 
              Join us in making a difference in the lives of children with special needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/donate">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-3 w-full sm:w-auto">
                  <Heart className="h-5 w-5 mr-2 fill-current" />
                  Make a Donation
                </Button>
              </Link>
              <Link to="/get-involved">
                <Button variant="outline" size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-3 w-full sm:w-auto">
                  Volunteer With Us
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
