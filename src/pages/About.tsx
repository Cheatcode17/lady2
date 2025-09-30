
import { Heart, Users, Shield, Award, Target, Eye } from 'lucide-react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Our Mission
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            For over 18 years, Lady Atinuke Oyindamola Memorial Home has been a beacon of hope 
            for disabled children and orphans, providing love, care, and opportunities for growth.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-6">
                Founded in memory of Lady Atinuke Oyindamola, our home was established with 
                a vision to provide comprehensive care for children who need it most. What 
                started as a small initiative has grown into a full-service facility.
              </p>
              <p className="text-muted-foreground mb-6">
                We believe every child deserves love, care, and the opportunity to reach 
                their full potential, regardless of their circumstances or abilities.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">70+</div>
                  <div className="text-sm text-muted-foreground">Children Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">18</div>
                  <div className="text-sm text-muted-foreground">Years of Service</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
              <Heart className="h-16 w-16 text-primary mx-auto mb-6 fill-current" />
              <blockquote className="text-center text-lg italic text-muted-foreground">
                "Every child is a different kind of flower, and all together, 
                they make this world a beautiful garden."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Foundation</h2>
            <p className="text-muted-foreground">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Target className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To provide comprehensive care, education, and support for disabled 
                  children and orphans in a loving, nurturing environment that promotes 
                  their physical, emotional, and social development.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Eye className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  A world where every child, regardless of their circumstances or 
                  abilities, has access to love, care, education, and the opportunity 
                  to reach their full potential.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Heart className="h-12 w-12 text-primary mx-auto mb-4 fill-current" />
                <CardTitle>Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-muted-foreground text-left space-y-2">
                  <li>• Compassion and Love</li>
                  <li>• Dignity and Respect</li>
                  <li>• Inclusivity and Acceptance</li>
                  <li>• Excellence in Care</li>
                  <li>• Community Partnership</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Leadership</h2>
            <p className="text-muted-foreground">Dedicated professionals committed to our mission</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-primary" />
                </div>
                <CardTitle>Elsie R. Akerele</CardTitle>
                <p className="text-muted-foreground">Executive Director</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  20+ years experience in child welfare and disability care.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-12 w-12 text-primary" />
                </div>
                <CardTitle>Tawa Kehinde</CardTitle>
                <p className="text-muted-foreground">Medical Director</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Pediatric specialist with expertise in disability medicine.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Award className="h-12 w-12 text-primary" />
                </div>
                <CardTitle>Damilare Agemo</CardTitle>
                <p className="text-muted-foreground">Program Manager</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Educational specialist and child development expert.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
