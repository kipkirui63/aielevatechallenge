import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle, Calendar, Users, ArrowRight } from "lucide-react";

export default function RegistrationSuccess() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Congratulations! You are now registered for the AI Elevate Challenge!
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            You're officially in for the Free AI Elevate Challenge happening Aug 21–23, 12-1pm EST daily! 
            An email confirmation is on its way. Check your inbox to find it (and spam folder, just in case).
          </p>
        </div>

        {/* VIP Upgrade Section */}
<div className="bg-gradient-to-r from-[#17abe8] to-[#004aad] rounded-2xl p-8 text-white text-center mb-12">

          <h2 className="text-3xl font-bold mb-4">Want to Build With Us Live? Go VIP, Only $25</h2>
          <p className="text-xl mb-6">Upgrade to VIP and build real AI tools with us – live!</p>
          <p className="text-lg mb-6 font-semibold">(Only $25 – Limited Spots!)</p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
            <h3 className="text-xl font-bold mb-4">When you upgrade to VIP, you get exclusive access from 1pm to 2pm EST daily to:</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="font-bold text-lg mb-2">🔧 Live Builds</h4>
                <p>Build an AI Agent</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">🛠 Our Tools</h4>
                <ul className="space-y-1">
                  <li>Access to CrispWrite – Our AI writing assistant</li>
                  <li>SOP Agent to systemize your work faster</li>
                  <li>AI Readiness Assessment – Get a deeper look at where to plug in AI</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">💬 Guided Support</h4>
                <ul className="space-y-1">
                  <li>Get help from our team while you build</li>
                  <li>Access replays & bonus resources</li>
                </ul>
              </div>
            </div>
          </div>

          <p className="text-lg mb-6 font-semibold">Click to Upgrade Before This Page Expires:</p>
          <Link href="/vip-upgrade">
<Button className="bg-white text-[#004aad] hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
  I Want the VIP Experience
</Button>
          </Link>
        </div>

        {/* How to Maximize Section */}

<div className="mb-12">
  <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">How to Maximize Your 3-Day Experience</h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {/* 1. VIP Upgrade */}
    <div className="bg-white rounded-xl p-6 shadow-lg text-center">
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{ background: "linear-gradient(135deg, #17abe8 0%, #004aad 100%)" }}
      >
        <ArrowRight className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">Upgrade to VIP (1pm - 3pm EST VIP live build sessions)</h3>
      <p className="text-gray-600 mb-4">Go from learning to doing. Upgrade now and build alongside us for just $25.</p>
      <Link href="/vip-upgrade">
        <Button
          className="text-white font-bold py-2 px-6 rounded-full"
          style={{ background: "linear-gradient(135deg, #17abe8 0%, #004aad 100%)" }}
        >
          Upgrade to VIP Now
        </Button>
      </Link>
    </div>

    {/* 2. Calendar */}
    <div className="bg-white rounded-xl p-6 shadow-lg text-center">
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{ background: "linear-gradient(135deg, #17abe8 0%, #004aad 100%)" }}
      >
        <Calendar className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">Add the Challenge to Your Calendar</h3>
      <p className="text-gray-600 mb-4">Stay on track with daily reminders and never miss a session!</p>
<Button
  className="text-white font-bold py-2 px-6 rounded-full"
  style={{ background: "linear-gradient(135deg, #17abe8 0%, #004aad 100%)" }}
  onClick={() => {
    window.open(
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=AI+Elevate+Challenge&dates=20250821T160000Z/20250821T170000Z&details=Join+us+for+the+AI+Elevate+Challenge+with+Dr.+Uche+Udoha%0AZoom+Link%3A+https%3A%2F%2Fus06web.zoom.us%2Fj%2F83077925327%3Fpwd%3DvX7FWmURqz1fQQDcbjLMLzIy29DLkE.1&location=Zoom&trp=false',
      '_blank'
    );
  }}
>
  Add to Calendar
</Button>
</div>




    {/* 3. Invite Friends */}
    <div className="bg-white rounded-xl p-6 shadow-lg text-center">
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{ background: "linear-gradient(135deg, #17abe8 0%, #004aad 100%)" }}
      >
        <Users className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">Invite Friends & Colleagues</h3>
      <p className="text-gray-600 mb-4">Want to learn together? Share this link and bring someone along!</p>
      <Button
        className="text-white font-bold py-2 px-6 rounded-full"
        style={{ background: "linear-gradient(135deg, #17abe8 0%, #004aad 100%)" }}
        onClick={() => {
          navigator.share
            ? navigator.share({
                title: 'AI Elevate Challenge',
                text: 'Join me for the free AI Elevate Challenge!',
                url: window.location.origin,
              })
            : navigator.clipboard.writeText(window.location.origin);
        }}
      >
        Invite a Friend
      </Button>
    </div>
  </div>
</div>

{/* Final VIP Upgrade CTA */}
<div
  className="rounded-2xl p-8 text-white text-center"
  style={{ background: "linear-gradient(135deg, #17abe8 0%, #004aad 100%)" }}
>
  <Link href="/vip-upgrade">
<Button
  className="text-[#004aad] font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105"
  style={{ background: "white" }}
>
  Yes, Upgrade Me to VIP
</Button>
  </Link>
</div>

  </div>
    </div>
  );
}
