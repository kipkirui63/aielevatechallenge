
import { Button } from "@/components/ui/button";
import CountdownTimer from "@/components/countdown-timer";
import RegistrationForm from "@/components/registration-form";
import drUcheImage from "@assets/image_1752995605883.png";
import { useEffect } from "react";

export default function SummitRegistration() {

  const handleRegistrationSuccess = (id?: number) => {
    // Redirect to registration success page
    window.location.href = '/registration-success';
  };

  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const navbar = document.getElementById('main-navbar');
      const countdownBar = document.getElementById('countdown-bar');
      
      if (navbar && countdownBar) {
        if (currentScrollY > lastScrollY && currentScrollY > 80) {
          // Scrolling down - hide navbar, move countdown bar to top
          navbar.style.transform = 'translateY(-100%)';
          countdownBar.style.top = '0px';
        } else {
          // Scrolling up - show navbar, move countdown bar back down
          navbar.style.transform = 'translateY(0)';
          countdownBar.style.top = '64px';
        }
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{background: 'linear-gradient(135deg, #f8fbff 0%, #ffffff 50%, #f0f8ff 100%)'}}>
      {/* Header Navigation - Hides on scroll */}
      <nav id="main-navbar" className="bg-white shadow-sm border-b border-gray-200 fixed w-full top-0 z-50 transition-transform duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
<img
  src="https://crispai.crispvision.org/media/crisp-logo.png"
  alt="Crisp AI Logo"
  className="h-10 w-auto"
/>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors"></a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors"></a>
            </div>
          </div>
        </div>
      </nav>

      {/* Sticky Countdown and Register Bar - Always visible */}
      <div className="fixed w-full top-16 z-40 bg-white shadow-md border-b border-gray-200 transition-all duration-300" id="countdown-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            {/* Left - Countdown Timer */}
            <div className="text-center">
              <p className="text-xs text-gray-600 mb-1">Challenge starts in:</p>
              <CountdownTimer />
            </div>
            
            {/* Right - Register Button */}
            <button 
              onClick={() => {
                document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="crisp-gradient text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Register NOW
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="pt-20" id="main-content">

        {/* Hero Section - Full Width */}
        <div className="relative min-h-screen" style={{background: 'linear-gradient(135deg, #f8fbff 0%, #e6f3ff 50%, #f0f8ff 100%)'}}>
          {/* Full Width Content Area */}
          <div className="w-full px-4 sm:px-6 lg:px-8 py-12 relative z-10">
            <div className="max-w-6xl mx-auto">
              {/* Live Indicator */}
              <div className="flex items-center justify-center mb-6">
                <div className=" text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse-dot"></div>
                  
                </div>
                <div className="ml-4 text-lg font-semibold text-gray-900">
                </div>
              </div>

              {/* Main Heading */}

<div className="text-center mb-8">
                <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  <span style={{background: 'linear-gradient(135deg, #17abe8, #004aad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>AI Elevate Challenge:</span> Become the Person Who Uses AI Right
                </h1>
                <p className="text-xl text-gray-600 mb-6 max-w-4xl mx-auto">
                  Learn to work smarter, not harder, even if you've never used AI tools before.
                </p>
                
                <div className="text-center mb-8">
                  <Button
                    onClick={() => {
                      document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="crisp-gradient text-white font-bold py-4 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 mb-6"
                  >
                    Register NOW
                  </Button>
                </div>

                <div className="text-center p-6 rounded-xl bg-white shadow-md">
                  <div className="text-2xl font-bold mb-2">August 21 - 23, 2025</div>
                  <div className="text-md text-gray-700 mb-1">Join from anywhere via Zoom</div>
                  <div className="text-md text-gray-700 mb-4">60 minutes Daily</div>
                  
                  <div className="flex flex-wrap justify-center gap-3">
                    <div className="px-5 py-2 bg-gray-100 rounded-full text-sm font-medium">9:00 AM, Los Angeles(PDT)</div>
                    <div className="px-5 py-2 bg-gray-100 rounded-full text-sm font-medium">12:00 PM, New York (EST)</div>
                    <div className="px-5 py-2 bg-gray-100 rounded-full text-sm font-medium">5:00 PM, London (GMT)</div>
                    <div className="px-5 py-2 bg-gray-100 rounded-full text-sm font-medium">5:00 PM, Lagos (WAT)</div>
                    <div className="px-5 py-2 bg-gray-100 rounded-full text-sm font-medium">8:00 PM, Dubai (GST)</div>
                    <div className="px-5 py-2 bg-gray-100 rounded-full text-sm font-medium">9:30 PM, Delhi (IST)</div>
                  </div>
                </div>


              </div>




              {/* Registration Form - Full Width */}
              <div id="registration-form" className="w-full">
                <RegistrationForm onSuccess={handleRegistrationSuccess} />
              </div>
            </div>
          </div>
        </div>

        {/* Challenge Benefits Section */}
        <div className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                You Don't Need to Be a Techie to Lead in the AI Era
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-6">
                Too many people are overwhelmed by AI. You don't have to be one of them.
              </p>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                Join us for 3 days of clear, beginner-friendly AI training where you'll finally learn how to identify real opportunities, map them to the right tools, and even build your own AI assistant.
                You'll walk away with clarity, confidence, and a real AI agent of your own without writing a single line of code.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="p-8 rounded-2xl border-2 shadow-lg" style={{backgroundColor: '#f8fbff', borderColor: '#17abe8'}}>
                <h3 className="text-2xl font-bold text-black mb-4">In just 3 days, gain clarity on how to:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#004aad'}}>•</span>
                    <span className="text-gray-800">Spot real, high-impact AI opportunities in your work or business</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#004aad'}}>•</span>
                    <span className="text-gray-800">Build your first AI-powered assistant—no tech skills needed</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#004aad'}}>•</span>
                    <span className="text-gray-800">Create scalable workflows that save time and increase productivity.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#004aad'}}>•</span>
                    <span className="text-gray-800">Lead boldly and strategically in an AI-first world</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl border-2 shadow-lg" style={{borderColor: '#004aad'}}>
                <h3 className="text-2xl font-bold text-black mb-4">Is the AI Elevate Challenge designed for me and my business???</h3>
                <h4 className="text-xl font-bold mb-4" style={{color: '#17abe8'}}>YES! This Challenge Is Designed For You, Especially If you…</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#17abe8'}}>•</span>
                    <span className="text-gray-800">Are curious about AI but not sure where to begin or what's possible</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#17abe8'}}>•</span>
                    <span className="text-gray-800">Have tinkered with tools like ChatGPT but are ready to build practical, results-driven solutions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#17abe8'}}>•</span>
                    <span className="text-gray-800">Are a business owner or founder looking to strategically weave AI into your daily operations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#17abe8'}}>•</span>
                    <span className="text-gray-800">Lead a team and want to scale efficiency and output using smart AI tools</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#17abe8'}}>•</span>
                    <span className="text-gray-800">Work as a coach, consultant, or service provider and want to deliver AI-driven value to your clients</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 font-bold" style={{color: '#17abe8'}}>•</span>
                    <span className="text-gray-800">Just need a clear roadmap and a little push to take action with confidence</span>
                  </li>
                </ul>
                <div className="text-center mt-6">
                  <Button
                    onClick={() => {
                      document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                    style={{background: 'linear-gradient(135deg, #17abe8 0%, #004aad 100%)'}}
                  >
                    Register NOW
                  </Button>
                </div>
              </div>
            </div>

            {/* Host Section */}
            <div className="relative overflow-hidden rounded-2xl py-16 px-8 text-white" style={{background: 'linear-gradient(135deg, #000000 0%, #004aad 100%)'}}>
              <div className="absolute inset-0" style={{background: 'linear-gradient(rgba(23, 171, 232, 0.1), rgba(0, 0, 0, 0.3))'}}></div>
              <div className="relative z-10 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h3 className="text-4xl font-bold mb-4 text-white drop-shadow-lg">Meet Your Host</h3>
                  <div className="w-24 h-1 mx-auto rounded-full" style={{background: 'linear-gradient(90deg, #17abe8, #ffffff)'}}></div>
                </div>
                
                {/* Profile Image with enhanced styling and perfect centering */}
                <div className="flex justify-center mb-12">
                  <div className="relative mx-auto">
                    <div className="absolute inset-0 rounded-full animate-pulse" style={{background: 'linear-gradient(90deg, #17abe8, #ffffff)'}}></div>
                    <div className="relative bg-white p-3 rounded-full">
                      <img 
                        src={drUcheImage} 
                        alt="Dr. Uche Udoha" 
                        className="w-56 h-56 rounded-full object-cover shadow-2xl"
                        style={{ objectPosition: '50% 20%' }}
                      />
                    </div>
                    <div className="absolute -bottom-3 -right-3 text-white px-5 py-3 rounded-full text-sm font-semibold shadow-lg" style={{background: 'linear-gradient(135deg, #17abe8, #004aad)'}}>
                      AI Expert
                    </div>
                  </div>
                </div>
                
                <div className="text-center mb-8">
                  <h4 className="text-3xl font-bold mb-3 text-white drop-shadow-lg">Dr. Uche Udoha</h4>
                  <p className="text-xl font-semibold" style={{color: '#17abe8'}}>AI Educator | Founder of Crisp AI</p>
                </div>
              
                <blockquote className="text-lg italic text-center max-w-3xl mx-auto mb-8 text-white/95 drop-shadow-sm">
                  "I created this challenge for business owners, professionals, marketers and even newbies who are tired of being left behind. We don't tell stories. We teach you how to think and build with AI in a way that makes your work 10x easier."
                </blockquote>
              
                <div className="text-center">
                  <p className="text-xl font-semibold mb-2" style={{color: '#17abe8'}}>Ready to lead with AI?</p>
                  <p className="text-white/90 mb-8">Then this challenge will show you how!</p>
                  <Button
                    onClick={() => {
                      document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-black font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-xl border-2 border-white hover:bg-gray-100"
                    style={{background: 'linear-gradient(135deg, #17abe8, #ffffff)'}}
                  >
                    Join for Free Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Breakdown Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
              What You'll Learn During The Free AI Elevate Challenge
            </h2>
            
            <div className="space-y-8">
              {/* Day 1 */}
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <div 
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(rgba(23, 171, 232, 0.95), rgba(0, 74, 173, 0.9)), url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
                <div className="relative z-10 p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-white px-4 py-2 rounded-full font-bold text-lg mr-4 shadow-lg" style={{color: '#004aad'}}>
                      Day 1
                    </div>
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">AI Readiness (Is Your Business AI Ready?)</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                    <div className="lg:col-span-2">
                      <div className="mb-4">
                        <div className="text-sm text-white/80 mb-2">12PM- 3PM EST</div>
                        <div className="flex items-center mb-4">
                          <img 
                            src={drUcheImage} 
                            alt="Dr. Uche Udoha" 
                            className="w-12 h-12 rounded-full border-2 border-white mr-3"
                          />
                          <div>
                            <div className="text-white font-semibold">AI Readiness Assessment</div>
                            <div className="text-white/80 text-sm">Dr. Uche Udoha, AI Educator | Founder of Crisp AI</div>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-white/90 mb-4">
                        We'll kick things off by helping you uncover your AI Readiness Score—so you can move forward with clarity, not guesswork. You'll evaluate your data maturity, team alignment, and core workflows to identify where AI can start driving impact right away.
                      </p>
                      
                      <div className="text-white/90 mb-4">
                        <p className="font-semibold mb-2">✅ By the end of Day 1, you'll have:</p>
                        <ul className="text-white/80 space-y-1 text-sm">
                          <li>• Been familiarized with the foundations of GenAI</li>
                          <li>• A deep understanding of Prompt Engineering</li>
                          <li>• A personalized AI Readiness Snapshot to guide your next steps</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="text-center lg:text-right">
                      <Button
                        onClick={() => {
                          document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                      >
                        Join The Challenge Now!
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Day 2 */}
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <div 
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(rgba(0, 0, 0, 0.95), rgba(0, 74, 173, 0.9)), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
                <div className="relative z-10 p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-white px-4 py-2 rounded-full font-bold text-lg mr-4 shadow-lg" style={{color: '#004aad'}}>
                      Day 2
                    </div>
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">How to think Like a Solution Strategist (and take action with AI)</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                    <div className="lg:col-span-2">
                      <div className="mb-4">
                        <div className="text-sm text-white/80 mb-2">12PM- 3PM EST</div>
                        <div className="flex items-center mb-4">
                          <img 
                            src={drUcheImage} 
                            alt="Dr. Uche Udoha" 
                            className="w-12 h-12 rounded-full border-2 border-white mr-3"
                          />
                          <div>
                            <div className="text-white font-semibold">AI Strategy Masterclass</div>
                            <div className="text-white/80 text-sm">Dr. Uche Udoha, AI Educator | Founder of Crisp AI</div>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-white/90 mb-4">
                        Behind every impactful AI solution is someone who can clearly connect real-world problems with the right AI tools and strategies. That person is an AI Solution Strategist and on Day 2, you'll start thinking like one.
                      </p>
                      
                      <div className="text-white/90 mb-4">
                        <p className="font-semibold mb-2">✅ By the end of Day 2, you'll know:</p>
                        <ul className="text-white/80 space-y-1 text-sm">
                          <li>• The mindset and core skills of an effective AI Solution Strategist</li>
                          <li>• How to translate business problems into actionable AI use cases</li>
                          <li>• Simple tools and frameworks for mapping out AI-powered workflows</li>
                          <li>• How to become the go-to person who bridges vision with execution</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="text-center lg:text-right">
                      <Button
                        onClick={() => {
                          document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                      >
                        Join The Challenge Now!
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Day 3 */}
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <div 
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(rgba(0, 74, 173, 0.95), rgba(23, 171, 232, 0.9)), url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                />
                <div className="relative z-10 p-8">
                  <div className="flex items-center mb-6">
                    <div className="bg-white px-4 py-2 rounded-full font-bold text-lg mr-4 shadow-lg" style={{color: '#004aad'}}>
                      Day 3
                    </div>
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">Agentic AI (Build Your First Agentic Assistant)</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                    <div className="lg:col-span-2">
                      <div className="mb-4">
                        <div className="text-sm text-white/80 mb-2">12PM- 3PM EST</div>
                        <div className="flex items-center mb-4">
                          <img 
                            src={drUcheImage} 
                            alt="Dr. Uche Udoha" 
                            className="w-12 h-12 rounded-full border-2 border-white mr-3"
                          />
                          <div>
                            <div className="text-white font-semibold">AI Agent Building Workshop</div>
                            <div className="text-white/80 text-sm">Dr. Uche Udoha, AI Educator | Founder of Crisp AI</div>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-white/90 mb-4">
                        Your AI agent is your digital employee. Let's build one together. You'll learn how to build a custom AI agent using user-friendly tools that can handle support, lead gen, or internal automation.
                      </p>
                      
                      <div className="text-white/90 mb-4">
                        <p className="font-semibold mb-2">✅ By the end of Day 3, you'll have:</p>
                        <ul className="text-white/80 space-y-1 text-sm">
                          <li>• Learned how to create AI workflows</li>
                          <li>• Use case examples for marketing, sales, and operations</li>
                          <li>• Built a live working agent you can use right away</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="text-center lg:text-right">
                      <Button
                        onClick={() => {
                          document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="bg-white hover:bg-gray-100 font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                        style={{color: '#004aad'}}
                      >
                        Join The Challenge Now!
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


{/* Bonuses Section */}
<div className="max-w-4xl mx-auto my-10 px-6">
  <div className="bg-[#0077CC]/90 text-white p-6 md:p-8 rounded-2xl shadow-lg">
    <h3 className="text-2xl font-bold mb-4 text-center">🎁 Show up. Stay engaged. And unlock:</h3>
    <ul className="space-y-4 text-white/90 text-base">
      <li>📚 <strong>3000+ High-Impact AI Prompts</strong><br />
        Supercharge your content, marketing, sales, and operations with over 3,000 plug-and-play ChatGPT prompts.
      </li>
      <li>✅ <strong>100 Real-World AI Use Cases</strong><br />
        See exactly how entrepreneurs, coaches, and service providers are using AI to save time, increase revenue, and scale their businesses so you can do the same.
      </li>
      <li>⚙ <strong>200+ AI Tools You Can Start Using Today</strong><br />
        We’ve tested and handpicked 200+ powerful AI tools for everything from content creation and automation to client onboarding and lead generation,and you can get them.
      </li>
    </ul>
  </div>
</div>
			


        {/* Final Call to Action */}
        <div className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Join the challenge for free and get live access to all 3 classes from the 21ST to the 23RD of August.
            </h2>
            <Button
              onClick={() => {
                document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="crisp-gradient text-white font-bold py-4 px-12 rounded-full text-xl transition-all duration-300 transform hover:scale-105 mb-4"
            >
              Register NOW
            </Button>
            <p className="text-gray-600 text-lg">(Limited seats. Don't wait!)</p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Do I need experience with AI?</h3>
                <p className="text-gray-600">Nope. Everything is beginner-friendly and broken down step by step.</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">What if I can't attend live?</h3>
                <p className="text-gray-600">VIPs get access to replays and bonus templates after the event.</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">What happens in the VIP session?</h3>
                <p className="text-gray-600">We'll walk you through building your own AI Agent live and so much more.</p>
              </div>
            </div>

            <div className="text-center mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Questions?</h3>

<p className="text-gray-600 mb-6">
  Send us an email at{" "}
  <a href="mailto:support@ispai.ca" className="text-blue-600 underline">
    support@crispai.ca
  </a>{" "}
  or send a DM on{" "}
  <a
    href="https://www.instagram.com/crisp__ai?igsh=YmZzbXR4dWZ3cmFl"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 underline"
  >
    Instagram
  </a>{" "}
  or{" "}
  <a
    href="https://web.facebook.com/profile.php?id=61574978744885"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 underline"
  >
    Facebook
  </a>{" "}
  
</p>

            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4" style={{background: 'linear-gradient(135deg, #17abe8, #004aad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
                AI Elevate Challenge 2025
              </h3>
              <p className="text-gray-400 mb-6">
                Master AI with Dr. Uche Udoha • August 21-23, 2025 • Virtual Event
              </p>
              <p className="text-gray-400 mb-6">
                Questions? Email us at <a href="mailto:support@crispai.ca" style={{color: '#17abe8'}} className="hover:opacity-80">support@crispai.ca</a>
              </p>
              <div className="flex justify-center space-x-6">
                <a 
                  href="https://www.instagram.com/crisp__ai?igsh=YmZzbXR4dWZ3cmFl" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a 
                  href="https://www.linkedin.com/company/crispai/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                  </svg>
                </a>
                <a 
                  href="https://web.facebook.com/profile.php?id=61574978744885" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>


    </div>
  );
}
