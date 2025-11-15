import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Check, Crown, CreditCard, Calendar, AlertCircle, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

export function SubscriptionManagement() {
  // Mock subscription data - in production, this would come from Stripe
  const subscription = {
    plan: 'Pro',
    status: 'active',
    price: 9.99,
    currency: '£',
    billingCycle: 'monthly',
    nextBillingDate: '2025-12-14',
    paymentMethod: 'Visa ending in 4242',
  };

  const plans = [
    {
      name: 'Free',
      price: 0,
      features: [
        '3 flyers per month',
        '1 video per month',
        'Watermarked assets',
        'Basic templates',
      ],
      current: false,
    },
    {
      name: 'Pro',
      price: 9.99,
      features: [
        'Unlimited flyers',
        '5 videos per month',
        'Auto-post to 3 platforms',
        'Custom branding',
        'No watermarks',
        'Priority templates',
      ],
      current: true,
    },
    {
      name: 'Business',
      price: 29.99,
      features: [
        'Everything in Pro',
        'Unlimited videos',
        'Priority support',
        'Referral dashboard',
        'Team access (2 extra users)',
        'API access',
        'Advanced analytics',
      ],
      current: false,
    },
  ];

  const handleManageSubscription = () => {
    // In production, this would open Stripe Customer Portal
    toast.info('Opening Stripe Customer Portal...');
    // window.open('stripe-customer-portal-url', '_blank');
  };

  const handleUpgradePlan = (planName: string) => {
    // In production, this would initiate Stripe Checkout
    toast.info(`Upgrading to ${planName} plan...`);
    // Redirect to Stripe Checkout
  };

  const handleDowngradePlan = (planName: string) => {
    toast.info(`Switching to ${planName} plan...`);
  };

  const handleCancelSubscription = () => {
    toast.error('Are you sure? This action cannot be undone immediately.');
  };

  const handleUpdatePaymentMethod = () => {
    toast.info('Opening payment method update...');
  };

  return (
    <div className="space-y-6">
      {/* Current Subscription */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Crown className="size-5 text-blue-600" />
                Current Subscription
              </CardTitle>
              <CardDescription>Your plan and billing information</CardDescription>
            </div>
            <Badge className="bg-green-600 text-white px-4 py-2">
              {subscription.status === 'active' ? 'Active' : subscription.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-slate-600">Plan</p>
                <p className="text-2xl font-bold">{subscription.plan}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Billing Amount</p>
                <p className="text-2xl font-bold">
                  {subscription.currency}
                  {subscription.price}
                  <span className="text-base font-normal text-slate-600">/{subscription.billingCycle}</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm text-slate-600 flex items-center gap-2">
                  <Calendar className="size-4" />
                  Next Billing Date
                </p>
                <p className="text-lg font-semibold">{subscription.nextBillingDate}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 flex items-center gap-2">
                  <CreditCard className="size-4" />
                  Payment Method
                </p>
                <p className="text-lg font-semibold">{subscription.paymentMethod}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex flex-wrap gap-3">
            <Button onClick={handleManageSubscription}>
              <ExternalLink className="size-4 mr-2" />
              Manage in Stripe
            </Button>
            <Button variant="outline" onClick={handleUpdatePaymentMethod}>
              <CreditCard className="size-4 mr-2" />
              Update Payment
            </Button>
            <Button variant="destructive" onClick={handleCancelSubscription}>
              Cancel Subscription
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Billing Alert */}
      <Alert>
        <AlertCircle className="size-4" />
        <AlertDescription>
          Your subscription will automatically renew on {subscription.nextBillingDate}. You can cancel anytime before
          then.
        </AlertDescription>
      </Alert>

      {/* Available Plans */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Available Plans</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={plan.current ? 'border-2 border-blue-600 shadow-lg' : 'border-2'}
            >
              {plan.current && (
                <div className="bg-blue-600 text-white text-center py-2 text-sm font-semibold rounded-t-lg">
                  Current Plan
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">
                    £{plan.price}
                  </span>
                  <span className="text-slate-600">/month</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <Check className="size-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {!plan.current && (
                  <Button
                    className="w-full"
                    variant={plan.price > subscription.price ? 'default' : 'outline'}
                    onClick={() => {
                      if (plan.price > subscription.price) {
                        handleUpgradePlan(plan.name);
                      } else {
                        handleDowngradePlan(plan.name);
                      }
                    }}
                  >
                    {plan.price > subscription.price ? 'Upgrade' : 'Downgrade'}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
          <CardDescription>Your recent invoices and payments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: '2025-11-14', amount: 9.99, status: 'Paid', invoice: 'INV-001' },
              { date: '2025-10-14', amount: 9.99, status: 'Paid', invoice: 'INV-002' },
              { date: '2025-09-14', amount: 9.99, status: 'Paid', invoice: 'INV-003' },
            ].map((payment, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg">
                    <CreditCard className="size-4 text-slate-600" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">{payment.invoice}</div>
                    <div className="text-xs text-slate-500">{payment.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-medium">£{payment.amount}</div>
                    <Badge variant="secondary" className="text-xs">
                      {payment.status}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
