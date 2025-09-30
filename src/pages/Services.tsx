
import { Home, BookOpen, Heart, Utensils, Users, Shield, Baby, Stethoscope, GraduationCap, Activity } from 'lucide-react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive care and support services designed to meet the unique needs of each child in our care.
          </p>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Core Services</h2>
            <p className="text-muted-foreground">Essential services that form the foundation of our care</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Home className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Residential Care</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Safe, comfortable housing with 24/7 care and supervision for children in need of long-term support.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Stethoscope className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Medical Care</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Professional medical support, regular health checkups, and specialized therapy services.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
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
        </div>
      </section>

      {/* Specialized Programs */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Specialized Programs</h2>
            <p className="text-muted-foreground">Targeted programs for specific needs and development</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Activity className="h-8 w-8 text-primary" />
                  <CardTitle>Physical Therapy</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Professional physical therapy sessions to improve mobility, strength, and motor skills.
                </CardDescription>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Individual therapy sessions</li>
                  <li>• Group exercise programs</li>
                  <li>• Mobility aid training</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Users className="h-8 w-8 text-primary" />
                  <CardTitle>Social Skills Training</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Programs designed to develop social interaction and communication skills.
                </CardDescription>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Group activities</li>
                  <li>• Communication workshops</li>
                  <li>• Peer interaction sessions</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Baby className="h-8 w-8 text-primary" />
                  <CardTitle>Early Intervention</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Specialized care for infants and toddlers to support early development.
                </CardDescription>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Developmental assessments</li>
                  <li>• Early learning programs</li>
                  <li>• Family support services</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Heart className="h-8 w-8 text-primary fill-current" />
                  <CardTitle>Psychological Support</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Mental health support and counseling services for emotional well-being.
                </CardDescription>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Individual counseling</li>
                  <li>• Trauma-informed care</li>
                  <li>• Behavioral support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-8 w-8 text-primary" />
                  <CardTitle>Vocational Training</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Skills training programs to prepare older children for future independence.
                </CardDescription>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Life skills training</li>
                  <li>• Job preparation</li>
                  <li>• Computer literacy</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Shield className="h-8 w-8 text-primary" />
                  <CardTitle>Family Reunification</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Programs to support family reunification when appropriate and safe.
                </CardDescription>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Family assessments</li>
                  <li>• Reunification planning</li>
                  <li>• Follow-up support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Impact */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
            <p className="text-muted-foreground">Measuring the difference we make in children's lives</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="bg-primary/10 rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Health Improvement Rate</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Access to Education</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">85%</div>
              <div className="text-muted-foreground">Successful Transitions</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Care Availability</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
