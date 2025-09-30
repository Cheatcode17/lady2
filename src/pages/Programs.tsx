
import { Baby, Users, GraduationCap, Heart, Home, BookOpen, Activity, Award } from 'lucide-react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Programs = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Programs
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive programs designed to support children at every stage of their development and journey toward independence.
          </p>
        </div>
      </section>

      {/* Age-Based Programs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Age-Based Programs</h2>
            <p className="text-muted-foreground">Tailored programs for different developmental stages</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Baby className="h-16 w-16 text-primary mx-auto mb-4" />
                <CardTitle>Early Childhood (0-5 years)</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-6">
                  Foundation years focused on basic development, health, and early learning.
                </CardDescription>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Infant and toddler care</li>
                  <li>• Early intervention services</li>
                  <li>• Developmental assessments</li>
                  <li>• Pre-school preparation</li>
                  <li>• Nutrition and health monitoring</li>
                </ul>
                
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <BookOpen className="h-16 w-16 text-primary mx-auto mb-4" />
                <CardTitle>School Age (6-12 years)</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-6">
                  Educational focus with skill development and social integration.
                </CardDescription>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Formal education programs</li>
                  <li>• Special needs education</li>
                  <li>• Social skills development</li>
                  <li>• Recreational activities</li>
                  <li>• Therapy services</li>
                </ul>
                
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <GraduationCap className="h-16 w-16 text-primary mx-auto mb-4" />
                <CardTitle>Adolescent (13-18 years)</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-6">
                  Preparation for independence and transition to adulthood.
                </CardDescription>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Vocational training</li>
                  <li>• Life skills education</li>
                  <li>• Career guidance</li>
                  <li>• Independent living preparation</li>
                  <li>• Mentorship programs</li>
                </ul>
                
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
            <p className="text-muted-foreground">Targeted programs for specific needs and circumstances</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Heart className="h-8 w-8 text-primary fill-current" />
                  <CardTitle>Disability Support Program</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Comprehensive support for children with physical, intellectual, or developmental disabilities.
                </CardDescription>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Services Include:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Adaptive equipment</li>
                      <li>• Physical therapy</li>
                      <li>• Occupational therapy</li>
                      <li>• Speech therapy</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Goals:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Maximize independence</li>
                      <li>• Improve quality of life</li>
                      <li>• Develop adaptive skills</li>
                      <li>• Build confidence</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Activity className="h-8 w-8 text-primary" />
                  <CardTitle>Therapeutic Recreation</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Fun, engaging activities that promote healing, skill development, and social interaction.
                </CardDescription>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Activities:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Art and music therapy</li>
                      <li>• Sports and games</li>
                      <li>• Nature programs</li>
                      <li>• Cultural activities</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Benefits:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Physical fitness</li>
                      <li>• Emotional expression</li>
                      <li>• Social skills</li>
                      <li>• Self-esteem building</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Home className="h-8 w-8 text-primary" />
                  <CardTitle>Family Preservation</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Supporting families to stay together safely while addressing underlying challenges.
                </CardDescription>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Services:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Family counseling</li>
                      <li>• Parenting support</li>
                      <li>• Crisis intervention</li>
                      <li>• Resource connection</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Outcomes:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Safer homes</li>
                      <li>• Stronger families</li>
                      <li>• Reduced trauma</li>
                      <li>• Better child outcomes</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Award className="h-8 w-8 text-primary" />
                  <CardTitle>Transition to Independence</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Preparing young adults for successful transition to independent living.
                </CardDescription>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Training Areas:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Job readiness</li>
                      <li>• Financial literacy</li>
                      <li>• Housing assistance</li>
                      <li>• Health management</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Support:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Mentorship</li>
                      <li>• Follow-up services</li>
                      <li>• Emergency assistance</li>
                      <li>• Alumni network</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Program Outcomes */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Program Success Metrics</h2>
            <p className="text-muted-foreground">Measuring the impact of our programs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">92%</span>
              </div>
              <h3 className="font-semibold mb-2">Educational Progress</h3>
              <p className="text-sm text-muted-foreground">Children meeting developmental milestones</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">88%</span>
              </div>
              <h3 className="font-semibold mb-2">Health Improvement</h3>
              <p className="text-sm text-muted-foreground">Children showing health progress</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">75%</span>
              </div>
              <h3 className="font-semibold mb-2">Independence Rate</h3>
              <p className="text-sm text-muted-foreground">Young adults achieving independence</p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">95%</span>
              </div>
              <h3 className="font-semibold mb-2">Family Satisfaction</h3>
              <p className="text-sm text-muted-foreground">Families satisfied with services</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;
