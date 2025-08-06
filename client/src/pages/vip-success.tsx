import { Button } from "@/components/ui/button";
import { CheckCircle, Calendar, Users, Star } from "lucide-react";

export default function VipSuccess() {
  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(135deg, #f8fbff 0%, #e6f3ff 50%, #f0f8ff 100%)'}}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🎉 Congratulations, You're Officially a VIP!
          </h1>
          <div className="rounded-xl p-6 text-white mb-6" style={{background: 'linear-gradient(135deg, #17abe8, #004aad)'}}>
            <h2 className="text-2xl font-bold mb-2">Welcome to the AI Elevate Challenge – VIP Edition</h2>
            <div className="space-y-2">
              <p><strong>Date:</strong> Thu, AUG 21 – Sun, AUG 23</p>
              <p><strong>Time:</strong> Free:12-1pm EST, VIP: 1 - 3pm EST VIP sessions</p>
              <p><strong>Location:</strong> Zoom (Link will be emailed to you)</p>
            </div>
          </div>
        </div>

        {/* What to Expect */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Here's What to Expect as a VIP</h2>
          <p className="text-center text-gray-600 mb-8">
            You didn't just register… You've upgraded to VIP, which means you're walking away with real AI tools, hands-on builds, and personalized support.
          </p>
          
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Each day is split into two powerful sessions:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <h4 className="text-lg font-bold mb-3" style={{color: '#004aad'}}>🕓 11-1PM  EST: Free Daily Class (open to all attendees)</h4>
                <p className="text-gray-700">Beginner-friendly, strategy-packed lessons to help you think like an AI leader.</p>
              </div>
              <div className="rounded-xl p-6" style={{backgroundColor: '#e6f3ff'}}>
                <h4 className="text-lg font-bold mb-3" style={{color: '#17abe8'}}>🕔 1 PM–3 PM EST: VIP Build Session (your exclusive access)</h4>
                <p className="text-gray-700">Guided live builds where we help you create AI tools tailored to your business or team.</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl p-6 text-white" style={{background: 'linear-gradient(135deg, #17abe8, #004aad)'}}>
            <h3 className="text-xl font-bold mb-4 text-center">🛠 Here's What You'll Get as a VIP:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-green-300 mr-2">•</span>
                  Build an AI Agent
                </li>
                <li className="flex items-start">
                  <span className="text-green-300 mr-2">•</span>
                  Access to CrispWrite – Our AI writing assistant
                </li>
                <li className="flex items-start">
                  <span className="text-green-300 mr-2">•</span>
                  SOP Agent to systemize your work faster
                </li>
                <li className="flex items-start">
                  <span className="text-green-300 mr-2">•</span>
                  AI Readiness Assessment – Get a deeper look at where to plug in AI
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-green-300 mr-2">•</span>
                  Replay Access – Can't make a session? No stress. You'll get all recordings
                </li>
                <li className="flex items-start">
                  <span className="text-green-300 mr-2">•</span>
                  Bonus Resources & Checklists
                </li>
                <li className="flex items-start">
                  <span className="text-green-300 mr-2">•</span>
                  Live Support from Team Crisp during the builds
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* What to Do Next */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🔔 What to Do Next:</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1" style={{backgroundColor: '#e6f3ff', color: '#004aad'}}>1</div>
              <div>
                <p className="text-gray-700 font-semibold">Check your inbox</p>
                <p className="text-gray-600">Your confirmation, event details, and your VIP welcome pack have been sent to your inbox. Can't find it? Check your promotions or spam folder.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1" style={{backgroundColor: '#e6f3ff', color: '#004aad'}}>2</div>
              <div>
                <p className="text-gray-700 font-semibold">Whitelist this email: support@crispai.ca</p>
                <p className="text-gray-600">So you don't miss reminders or resources.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <Button 
                className="text-white font-bold py-3 px-6 rounded-full mb-2 hover:opacity-90"
                style={{background: 'linear-gradient(135deg, #17abe8, #004aad)'}}
                onClick={() => {
                  window.open('https://calendar.google.com/calendar/render?action=TEMPLATE&text=AI+Elevate+Challenge+VIP&dates=20250729T140000Z/20250731T170000Z&details=VIP+AI+Elevate+Challenge+with+Dr.+Uche+Udoha+9am-12pm+EST&location=Zoom', '_blank');
                }}
              >
                Add to Calendar
              </Button>
              <p className="text-sm text-gray-600">So you don't miss a moment.</p>
            </div>
            
            
          </div>
        </div>

        {/* VIP Bonuses */}
        <div className="rounded-xl p-8 mb-12" style={{background: 'linear-gradient(135deg, #f8fbff, #e6f3ff)'}}>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">📬 Get Ready for Your VIP Bonuses</h2>
          <p className="text-gray-700 text-center">
            You'll receive early access, exclusive downloads, and priority replay access — all designed to help you dive deeper and get the most out of each day.
          </p>
        </div>

        {/* Daily Recap */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">🧠 Let's Recap Your Daily Experience:</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{backgroundColor: '#e6f3ff'}}>
                <span className="font-bold text-xl" style={{color: '#004aad'}}>1</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Day 1: How AI-Ready Is Your Business?</h3>
              <p className="text-gray-600">📊 Get your score and quick wins to unlock hours of time.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{backgroundColor: '#f0f8ff'}}>
                <span className="font-bold text-xl" style={{color: '#17abe8'}}>2</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Day 2: Think Like an AI Strategist</h3>
              <p className="text-gray-600">🧩 Learn frameworks and tools to solve real business problems.</p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 font-bold text-xl">3</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Day 3: Build Your First AI Agent</h3>
              <p className="text-gray-600">🛠 Walk away with your own AI tool, no coding needed.</p>
            </div>
          </div>
        </div>

        {/* Maximize Experience */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How to Make the Most of This 3-Day Experience</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1" style={{backgroundColor: '#e6f3ff', color: '#004aad'}}>•</div>
              <p className="text-gray-700">Show up live each day — VIPs get access to bonus moments you won't want to miss.</p>
            </div>
            <div className="flex items-start">
              <div className="rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1" style={{backgroundColor: '#e6f3ff', color: '#004aad'}}>•</div>
              <p className="text-gray-700">Bring a notebook or journal — this class will be filled with clarity questions, insights, and action steps.</p>
            </div>
            <div className="flex items-start">
              <div className="rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4 mt-1" style={{backgroundColor: '#e6f3ff', color: '#004aad'}}>•</div>
              <p className="text-gray-700">Engage in the group — this is your space to ask questions, share wins, and connect with other participants on the same journey.</p>
            </div>
          </div>
        </div>

        {/* Contact & Save Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">💬 Questions?</h3>
            <div className="space-y-2">
              <p className="text-gray-700">Reach out to us at <strong>support@crispai.ca</strong></p>
            </div>
          </div>

          <div className="rounded-xl p-6 text-white" style={{background: 'linear-gradient(135deg, #17abe8, #004aad)'}}>
            <h3 className="text-xl font-bold mb-4">📅 Save the Dates</h3>
            <div className="space-y-2">
              <p>🗓 <strong>Aug 21–23</strong></p>
              <p>🕓 <strong>Free: 12-1pm EST, VIP: 1pm-3pm EST and 1pm - 3pm EST VIP sessions</strong></p>
              <p>📍 <strong>Live on Zoom | Replay Access (VIPs only)</strong></p>
            </div>
          </div>
        </div>

        {/* Final Message */}
        <div className="rounded-2xl p-8 text-white text-center" style={{background: 'linear-gradient(135deg, #17abe8, #004aad)'}}>
          <h2 className="text-2xl font-bold mb-4">You've already said yes to yourself — and that's a big deal.</h2>
          <p className="text-lg mb-6">Now, we'll walk you through the rest.</p>
          <p className="text-xl font-bold">We'll see you soon, VIP! ✨</p>
        </div>
      </div>
    </div>
  );
}
