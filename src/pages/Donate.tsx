import { Heart, CreditCard, DollarSign, Gift, Users, CheckCircle } from 'lucide-react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const Donate = () => {
  const [donationAmount, setDonationAmount] = useState<number>(0);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isMonthly, setIsMonthly] = useState(false);
  const [showPayPal, setShowPayPal] = useState(false);
  const { toast } = useToast();

  const handleDonation = (amount: number) => {
    setDonationAmount(amount);
    setShowPayPal(true);
  };

  const handleCustomDonation = () => {
    const amount = parseFloat(customAmount);
    if (amount && amount > 0) {
      setDonationAmount(amount);
      setShowPayPal(true);
    } else {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid donation amount.",
        variant: "destructive"
      });
    }
  };

  const initialOptions = {
    clientId: "test",
    currency: "USD",
    intent: "capture",
  };

  return (
    <PayPalScriptProvider options={initialOptions}>
      <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Make a Donation
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your generosity directly transforms lives. Every donation, no matter the size, 
            makes a meaningful difference in the lives of the children we serve.
          </p>
        </div>
      </section>

      {/* Donation Options */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Donation Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Choose Your Donation</h2>
              
              {/* Quick Amount Selection */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <DollarSign className="h-6 w-6 text-primary mr-2" />
                    Quick Donation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    <Button 
                      variant="outline" 
                      className="h-16 text-lg"
                      onClick={() => handleDonation(25)}
                    >
                      $25
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-16 text-lg"
                      onClick={() => handleDonation(50)}
                    >
                      $50
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-16 text-lg"
                      onClick={() => handleDonation(100)}
                    >
                      $100
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-16 text-lg"
                      onClick={() => handleDonation(250)}
                    >
                      $250
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-16 text-lg"
                      onClick={() => handleDonation(500)}
                    >
                      $500
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-16 text-lg"
                      onClick={() => handleDonation(1000)}
                    >
                      $1,000
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="customAmount">Custom Amount ($)</Label>
                      <Input 
                        id="customAmount" 
                        type="number" 
                        placeholder="Enter amount"
                        className="text-lg h-12"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                      />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        id="monthly" 
                        className="rounded" 
                        checked={isMonthly}
                        onChange={(e) => setIsMonthly(e.target.checked)}
                      />
                      <Label htmlFor="monthly">Make this a monthly donation</Label>
                    </div>
                    
                    <Button 
                      size="lg" 
                      className="w-full text-lg h-12"
                      onClick={handleCustomDonation}
                    >
                      <Heart className="h-5 w-5 mr-2 fill-current" />
                      Donate Now
                    </Button>

                    {showPayPal && donationAmount > 0 && (
                      <div className="mt-6 p-4 border rounded-lg bg-background">
                        <h3 className="font-semibold mb-4 text-center">Complete Your ${donationAmount} Donation</h3>
                        <PayPalButtons
                          createOrder={(data, actions) => {
                            return actions.order.create({
                              intent: "CAPTURE",
                              purchase_units: [
                                {
                                  amount: {
                                    currency_code: "USD",
                                    value: donationAmount.toString(),
                                  },
                                },
                              ],
                            });
                          }}
                          onApprove={async (data, actions) => {
                            if (actions.order) {
                              const details = await actions.order.capture();
                              toast({
                                title: "Thank you for your donation!",
                                description: `Your donation of $${donationAmount} has been processed successfully.`,
                              });
                              setShowPayPal(false);
                              setDonationAmount(0);
                              setCustomAmount('');
                            }
                          }}
                          onError={(err) => {
                            toast({
                              title: "Payment Error",
                              description: "There was an issue processing your donation. Please try again.",
                              variant: "destructive"
                            });
                          }}
                        />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Payment Methods */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="h-6 w-6 text-primary mr-2" />
                    Payment Methods
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center space-x-2 bg-secondary/10 px-4 py-2 rounded">
                      <span className="font-semibold">PayPal</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-secondary/10 px-4 py-2 rounded">
                      <CreditCard className="h-5 w-5" />
                      <span>Credit/Debit Cards</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-secondary/10 px-4 py-2 rounded">
                      <span>Venmo</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Impact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Your Impact</h2>
              
              <div className="space-y-6">
                <Card className="border-l-4 border-primary">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-lg">$25</h3>
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <p className="text-muted-foreground">
                      Provides one month of basic care including meals, 
                      shelter, and hygiene supplies for one child.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-secondary">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-lg">$50</h3>
                      <Heart className="h-6 w-6 text-secondary fill-current" />
                    </div>
                    <p className="text-muted-foreground">
                      Covers medical care, therapy sessions, and educational 
                      materials for one child for one month.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-accent">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-lg">$250</h3>
                      <Gift className="h-6 w-6 text-accent" />
                    </div>
                    <p className="text-muted-foreground">
                      Sponsors a child's complete education package including 
                      school fees, books, and uniform for one semester.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-green-500">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-lg">$500</h3>
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    </div>
                    <p className="text-muted-foreground">
                      Provides comprehensive care for one child for three months, 
                      including all medical, educational, and daily needs.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Donations */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Recent Donations</CardTitle>
                  <CardDescription>Join our generous community of supporters</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Anonymous Donor</span>
                      <span className="font-semibold">$100</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Sarah J.</span>
                      <span className="font-semibold">$50</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Corporate Partner</span>
                      <span className="font-semibold">$500</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Monthly Donor</span>
                      <span className="font-semibold">$75</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Other Ways to Give */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Other Ways to Give</h2>
            <p className="text-muted-foreground">Multiple ways to support our mission</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Gift className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>In-Kind Donations</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Donate essential items like clothing, educational supplies, 
                  toys, and medical equipment.
                </CardDescription>
                <Button variant="outline" className="w-full">View Wish List</Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Corporate Giving</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Partner with us through corporate sponsorships, employee 
                  giving programs, or cause marketing.
                </CardDescription>
                <Button variant="outline" className="w-full">Learn More</Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Heart className="h-12 w-12 text-primary mx-auto mb-4 fill-current" />
                <CardTitle>Legacy Giving</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">
                  Create a lasting impact through planned giving, bequests, 
                  or memorial donations.
                </CardDescription>
                <Button variant="outline" className="w-full">Contact Us</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Transparency */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Financial Transparency</h2>
            <p className="text-muted-foreground">See how your donations are used</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="bg-primary/10 rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">75%</div>
              <div className="text-muted-foreground">Direct Child Care</div>
            </div>
            <div className="bg-secondary/10 rounded-lg p-6">
              <div className="text-3xl font-bold text-secondary mb-2">15%</div>
              <div className="text-muted-foreground">Programs & Services</div>
            </div>
            <div className="bg-accent/10 rounded-lg p-6">
              <div className="text-3xl font-bold text-accent mb-2">7%</div>
              <div className="text-muted-foreground">Administration</div>
            </div>
            <div className="bg-green-100 rounded-lg p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">3%</div>
              <div className="text-muted-foreground">Fundraising</div>
            </div>
          </div>
        </div>
      </section>
      </Layout>
    </PayPalScriptProvider>
  );
};

export default Donate;
