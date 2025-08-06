import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, Star } from "lucide-react";
import { useLocation } from "wouter";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
//const stripePublicKey = process.env.VITE_STRIPE_PUBLIC_KEY;
const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
//const stripePublicKey = VITE_STRIPE_PUBLIC_KEY;

if (!stripePublicKey) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

const stripePromise = loadStripe(stripePublicKey);


const CheckoutForm = ({ registrationId }: { registrationId: string }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!stripe || !elements) {
      setIsLoading(false);
      return;
    }
 const paymentElement = elements.getElement(PaymentElement);
  if (!paymentElement) {
    toast({
      title: "Payment Error",
      description: "Payment form is not fully loaded yet. Please wait a moment.",
      variant: "destructive",
    });
    setIsLoading(false);
    return;
  }

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/vip-success`,
      },
      redirect: "if_required"
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      // Call the VIP upgrade success endpoint
      try {
        await apiRequest("POST", "/api/vip-upgrade-success", {
          registrationId,
          paymentIntentId: paymentIntent.id
        });
        
        toast({
          title: "Payment Successful",
          description: "Welcome to VIP! You'll receive confirmation details shortly.",
        });
        navigate('/vip-success');
      } catch (upgradeError) {
        console.error("VIP upgrade processing error:", upgradeError);
        toast({
          title: "Payment Succeeded",
          description: "Payment successful, You'll receive confirmation details shortly.",
         //variant: "destructive",
        });
       navigate('/vip-success');
      }
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit"
        disabled={!stripe || isLoading}
        className="w-full crisp-gradient text-white py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300"
      >
        {isLoading ? "Processing..." : "Complete VIP Upgrade - $25"}
      </Button>
    </form>
  );
};

export default function VipUpgrade() {
  const [clientSecret, setClientSecret] = useState("");
  const [, navigate] = useLocation();
  
  // Get registrationId from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const registrationId = urlParams.get('registrationId') || '';

  useEffect(() => {
    // Create PaymentIntent as soon as the page loads
    apiRequest("POST", "/api/create-payment-intent", { registrationId })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      })
      .catch((error) => {
        console.error('Error creating payment intent:', error);
      });
  }, [registrationId]);

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4" aria-label="Loading"/>
          <p className="text-gray-600">Setting up your VIP upgrade...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button 
                onClick={() => navigate('/')}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-4"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* VIP Benefits */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center mb-6">
              <Star className="w-8 h-8 text-yellow-500 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">VIP Experience</h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">What You Get as a VIP</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                    <span>Build your own AI Agent</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                    <span>Access to CrispWrite – Our AI writing assistant</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                    <span>SOP Agent to systemize your work faster</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                    <span>AI Readiness Assessment – Get a deeper look at where to plug in AI</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                    <span>Replay Access – Can't make a session? No problem</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                    <span>Live Support from Team Crisp during the builds</span>
                  </div>
                </div>
              </div>

<div
  className="p-6 rounded-xl text-white"
  style={{
    background: 'linear-gradient(135deg, #17abe8 0%, #004aad 100%)',
  }}
>
  <h4 className="text-lg font-semibold mb-2">Your VIP Schedule</h4>
  <div className="space-y-2">
    <p><strong>🕓 Free: 12-1pm EST</strong></p>
    <p><strong>🕔 VIP: 1pm-3pm EST VIP sessions</strong></p>
    <p><strong>📅 Dates:</strong> August 21-23, 2025</p>
  </div>
</div>

		<div className="text-center p-4 bg-gradient-to-br from-[#17abe8] to-[#004aad] text-white rounded-xl">
                <p className="text-lg font-semibold">Total Value: $397+</p>
                <p className="text-2xl font-bold">Your Price: Just $25</p>
              </div>
            </div>
          </div>



          {/* Payment Form */}
<div className="bg-white rounded-2xl shadow-xl p-8">
  {/* Heading */}
  <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Complete Your Upgrade</h2>

  {/* Payment Methods Intro */}
  <p className="text-center text-sm text-gray-700 mb-4">You can pay with:</p>

  {/* Option 1: Selar */}
  <div className="mb-6">
    <p className="text-sm font-bold text-gray-800 mb-2">🌐 <strong>Selar</strong></p>
    <a
      href="https://selar.com/511g53160t"
      target="_blank"
      rel="noopener noreferrer"
      className="w-full block text-center bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold px-6 py-4 rounded-lg transition-all duration-300"
    >
      Pay with Selar
    </a>
  </div>

  {/* Option 2: Stripe */}
  <div>
    <p className="text-sm font-bold text-gray-800 mb-4">💳 <strong>Stripe</strong></p>
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm registrationId={registrationId} />
    </Elements>
    <div className="mt-6 text-center text-sm text-gray-500">
      <p>Secure payment powered by Stripe</p>
      <p>Your payment information is encrypted and secure</p>
    </div>
  </div>
</div>
        </div>
      </div>
    </div>
  );
}
