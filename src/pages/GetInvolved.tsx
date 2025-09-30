import { useState } from 'react';
import { Heart, Users, Clock, Calendar, Gift, HandHeart, Building2 } from 'lucide-react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';

const volunteerSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  phone: z.string().trim().min(1, "Phone number is required").max(20),
  interestArea: z.string().min(1, "Please select an interest area"),
  availability: z.string().min(1, "Please select your availability"),
  message: z.string().trim().max(1000).optional(),
});

const GetInvolved = () => {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interestArea: '',
    availability: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      const validatedData = volunteerSchema.parse(formData);
      
      // Save to database
      const { error: dbError } = await supabase
        .from('volunteer_applications')
        .insert({
          name: validatedData.name,
          email: validatedData.email,
          phone: validatedData.phone,
          interest_area: validatedData.interestArea,
          availability: validatedData.availability,
          message: validatedData.message || null,
        });

      if (dbError) throw dbError;

      // Send email via edge function
      const { error: emailError } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: validatedData.name,
          email: validatedData.email,
          phone: validatedData.phone,
          subject: `Volunteer Application - ${validatedData.interestArea}`,
          message: `Interest Area: ${validatedData.interestArea}\nAvailability: ${validatedData.availability}\n\nAdditional Message:\n${validatedData.message || 'None'}`,
          type: 'volunteer',
        },
      });

      if (emailError) {
        console.error('Email sending failed:', emailError);
      }

      toast({
        title: "Application submitted!",
        description: "We'll review your application and contact you soon.",
      });

      setIsDialogOpen(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        interestArea: '',
        availability: '',
        message: '',
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
        toast({
          title: "Validation Error",
          description: "Please check the form for errors.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to submit application. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: '' }));
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Get Involved
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            There are many meaningful ways to make a difference in the lives of the children we serve. 
            Join our community of supporters and help us create brighter futures.
          </p>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Ways to Make a Difference</h2>
            <p className="text-muted-foreground">Choose the way that best fits your passion and availability</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4 fill-current" />
                <CardTitle>Donate</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="mb-6">
                  Your financial contribution directly impacts children's lives by providing essential care, 
                  education, and medical support.
                </CardDescription>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span>₦35,000/month</span>
                    <span>Basic care for one child</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>₦70,000/month</span>
                    <span>Full care package</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>₦40,000/month</span>
                    <span>Sponsor education</span>
                  </div>
                </div>
                <Link to="/donate">
                  <Button className="w-full">Donate Now</Button>
                </Link>
              </CardContent>
            </Card>

            

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <HandHeart className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Sponsor a Child</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="mb-6">
                  Create a personal connection by sponsoring a child's education, medical care, 
                  or general needs on a monthly basis.
                </CardDescription>
                <div className="space-y-2 mb-6 text-sm text-left">
                  <div>• Monthly progress updates</div>
                  <div>• Photo and letter exchanges</div>
                  <div>• Visit opportunities</div>
                  <div>• Direct impact tracking</div>
                  <div>• Graduation celebrations</div>
                </div>
                
              </CardContent>
            </Card>
<Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Volunteer</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="mb-6">
                  Share your time, skills, and passion to directly impact the lives of our children 
                  through various volunteer opportunities.
                </CardDescription>
                <div className="space-y-2 mb-6 text-sm text-left">
                  <div>• Tutoring and educational support</div>
                  <div>• Recreational activities</div>
                  <div>• Administrative assistance</div>
                  <div>• Special events coordination</div>
                  <div>• Professional services</div>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full">Apply to Volunteer</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Volunteer Application</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input 
                          id="name" 
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={errors.name ? 'border-red-500' : ''}
                        />
                        {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
                      </div>
                      
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                          className={errors.email ? 'border-red-500' : ''}
                        />
                        {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
                      </div>
                      
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input 
                          id="phone" 
                          type="tel" 
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+234 xxx xxx xxxx"
                          className={errors.phone ? 'border-red-500' : ''}
                        />
                        {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone}</p>}
                      </div>
                      
                      <div>
                        <Label htmlFor="interestArea">Area of Interest *</Label>
                        <select 
                          id="interestArea" 
                          value={formData.interestArea}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 border bg-background rounded-md text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${errors.interestArea ? 'border-red-500' : 'border-input'}`}
                        >
                          <option value="">Select an area</option>
                          <option value="tutoring">Tutoring & Education</option>
                          <option value="recreation">Recreation & Activities</option>
                          <option value="administrative">Administrative Support</option>
                          <option value="events">Event Coordination</option>
                          <option value="professional">Professional Services</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.interestArea && <p className="text-sm text-red-500 mt-1">{errors.interestArea}</p>}
                      </div>
                      
                      <div>
                        <Label htmlFor="availability">Availability *</Label>
                        <select 
                          id="availability" 
                          value={formData.availability}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 border bg-background rounded-md text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${errors.availability ? 'border-red-500' : 'border-input'}`}
                        >
                          <option value="">Select availability</option>
                          <option value="weekdays">Weekdays</option>
                          <option value="weekends">Weekends</option>
                          <option value="flexible">Flexible</option>
                          <option value="one-time">One-time Events</option>
                        </select>
                        {errors.availability && <p className="text-sm text-red-500 mt-1">{errors.availability}</p>}
                      </div>
                      
                      <div>
                        <Label htmlFor="message">Additional Information</Label>
                        <textarea 
                          id="message" 
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full min-h-[100px] px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          placeholder="Tell us about your experience and why you want to volunteer..."
                        />
                      </div>
                      
                      <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? 'Submitting...' : 'Submit Application'}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
            

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Building2 className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Corporate Partnership</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="mb-6">
                  Partner with us to create sustainable impact through corporate social responsibility 
                  programs and employee engagement.
                </CardDescription>
                <div className="space-y-2 mb-6 text-sm text-left">
                  <div>• Employee volunteer programs</div>
                  <div>• Fundraising campaigns</div>
                  <div>• Skill-based volunteering</div>
                  <div>• Event sponsorship</div>
                  <div>• Long-term partnerships</div>
                </div>
                
              </CardContent>
            </Card>

<Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Gift className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>In-Kind Donations</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="mb-6">
                  Donate essential items that directly benefit the children in our care, 
                  from clothing to educational materials.
                </CardDescription>
                <div className="space-y-2 mb-6 text-sm text-left">
                  <div>• Clothing and shoes</div>
                  <div>• Educational supplies</div>
                  <div>• Medical equipment</div>
                  <div>• Toys and games</div>
                  <div>• Food and hygiene items</div>
                </div>
                <Link to="/wishlist">
                  <Button variant="outline" className="w-full">View Wish List</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <Calendar className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Fundraising Events</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="mb-6">
                  Organize or participate in fundraising events to raise awareness and support 
                  for our mission in your community.
                </CardDescription>
                <div className="space-y-2 mb-6 text-sm text-left">
                  <div>• Charity runs/walks</div>
                  <div>• Benefit concerts</div>
                  <div>• Bake sales</div>
                  <div>• Online campaigns</div>
                  <div>• Community challenges</div>
                </div>
                
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Volunteer Requirements */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Volunteer Requirements</h2>
            <p className="text-muted-foreground">What you need to know before volunteering</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-6 w-6 text-primary mr-2" />
                  Time Commitments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold">Regular Volunteers</h4>
                    <p className="text-sm text-muted-foreground">Minimum 4 hours per week for 6 months</p>
                  </div>
                  <div className="border-l-4 border-secondary pl-4">
                    <h4 className="font-semibold">Event Volunteers</h4>
                    <p className="text-sm text-muted-foreground">One-time or occasional event support</p>
                  </div>
                  <div className="border-l-4 border-accent pl-4">
                    <h4 className="font-semibold">Professional Volunteers</h4>
                    <p className="text-sm text-muted-foreground">Flexible schedule based on expertise</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-6 w-6 text-primary mr-2" />
                  Requirements & Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">1</div>
                    <div>
                      <h4 className="font-semibold">Application</h4>
                      <p className="text-sm text-muted-foreground">Complete volunteer application form</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">2</div>
                    <div>
                      <h4 className="font-semibold">Background Check</h4>
                      <p className="text-sm text-muted-foreground">Required for all volunteers working with children</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">3</div>
                    <div>
                      <h4 className="font-semibold">Orientation</h4>
                      <p className="text-sm text-muted-foreground">Mandatory training and facility tour</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">4</div>
                    <div>
                      <h4 className="font-semibold">Start Volunteering</h4>
                      <p className="text-sm text-muted-foreground">Begin making a difference!</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Volunteer Impact Stories</h2>
            <p className="text-muted-foreground">Hear from our volunteers about their experiences</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <blockquote className="text-muted-foreground italic mb-4">
                  "Volunteering here has been the most rewarding experience of my life. 
                  Seeing the children's progress and knowing I played a small part in their journey is incredible."
                </blockquote>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Sarah Johnson</div>
                    <div className="text-sm text-muted-foreground">Education Volunteer - 2 years</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <blockquote className="text-muted-foreground italic mb-4">
                  "The children have taught me so much about resilience and joy. 
                  Every moment spent here reminds me what's truly important in life."
                </blockquote>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Heart className="h-6 w-6 text-primary fill-current" />
                  </div>
                  <div>
                    <div className="font-semibold">Michael Chen</div>
                    <div className="text-sm text-muted-foreground">Recreation Volunteer - 1 year</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <blockquote className="text-muted-foreground italic mb-4">
                  "As a retired teacher, I found new purpose here. 
                  The impact goes both ways - I receive so much more than I give."
                </blockquote>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Grace Adebayo</div>
                    <div className="text-sm text-muted-foreground">Tutor Volunteer - 3 years</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default GetInvolved;
