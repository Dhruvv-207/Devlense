import { Link } from "react-router-dom"
import {
  ArrowRight,
  CheckCircle,
  Users,
  Zap,
  Target,
  Star,
  TrendingUp,
  Award,
  Shield,
} from "lucide-react"

const Landing = () => {
  const features = [
    {
      icon: CheckCircle,
      title: "AI-Powered Resume Analysis",
      description:
        "Get instant feedback on your resume with our advanced AI technology that analyzes content, formatting, and ATS compatibility",
      color: "bg-teal-600",
    },
    {
      icon: Users,
      title: "Smart Job Matching",
      description:
        "Find perfect job opportunities that match your skills, experience, and career goals using intelligent algorithms",
      color: "bg-amber-500",
    },
    {
      icon: Zap,
      title: "Selection Prediction",
      description:
        "Know your chances of getting hired with our predictive analytics that compares you against other candidates",
      color: "bg-rose-600",
    },
    {
      icon: Target,
      title: "Career Guidance",
      description:
        "Get personalized career advice and actionable insights from our AI assistant to accelerate your career growth",
      color: "bg-indigo-500",
    },
  ]

  const stats = [
    { number: "50K+", label: "Resumes Analyzed", icon: TrendingUp },
    { number: "95%", label: "Success Rate", icon: Award },
    { number: "10K+", label: "Jobs Matched", icon: Target },
    { number: "24/7", label: "AI Support", icon: Shield },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      company: "Google",
      image: "/placeholder.svg?height=60&width=60",
      quote: "DevLens helped me optimize my resume and land my dream job at Google. The AI analysis was spot-on!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      company: "Microsoft",
      image: "/placeholder.svg?height=60&width=60",
      quote: "The job matching feature is incredible. I found relevant opportunities I never would have discovered otherwise.",
      rating: 5,
    },
    {
      name: "Emily Davis",
      role: "Data Scientist",
      company: "Amazon",
      image: "/placeholder.svg?height=60&width=60",
      quote: "The selection prediction gave me confidence in my applications. Highly recommend DevLens!",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-100 to-amber-50 text-gray-900 font-sans">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-lg shadow-lg sticky top-0 z-50 rounded-b-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent tracking-wide drop-shadow">
                DevLens
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-blue-700 hover:text-amber-500 font-semibold transition-colors px-4 py-2 rounded-xl hover:bg-blue-50">
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-gradient-to-r from-blue-600 to-amber-500 text-white px-6 py-2 rounded-xl font-semibold shadow-md hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                Signup
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-blue-100 via-white to-amber-100 opacity-40"></div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center">
          <div className="inline-flex items-center px-5 py-3 bg-white/70 rounded-full text-amber-500 text-base font-semibold mb-8 shadow-lg backdrop-blur-md">
            <Star className="w-5 h-5 mr-2" />
            Trusted by 50,000+ professionals worldwide
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight text-gray-900 drop-shadow">
            Your Career Success
            <span className="block bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">
              Starts Here
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
            Transform your career with AI-powered resume analysis, smart job matching, and personalized career guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/login"
              className="bg-gradient-to-r from-blue-600 to-amber-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 inline-flex items-center justify-center"
            >
              Login
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/signup"
              className="border-2 border-blue-300 text-blue-700 hover:border-amber-500 hover:text-amber-500 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 inline-flex items-center justify-center bg-white/80 shadow hover:bg-blue-50"
            >
              Signup
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-600 to-amber-500 rounded-xl mb-3 shadow-lg">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-3xl font-extrabold text-gray-900 mb-1">{stat.number}</div>
                  <div className="text-gray-500 font-medium">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900">
              Powerful Features for
              <span className="block bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">
                Career Success
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to optimize your job search and accelerate your career growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="group relative bg-white/90 rounded-2xl p-10 shadow-xl hover:shadow-2xl transition-all duration-300 border border-blue-100 hover:border-amber-400 backdrop-blur-md"
                >
                  <div className="relative">
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 ${feature.color} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900">
              Loved by Professionals
              <span className="block bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">
                Worldwide
              </span>
            </h2>
            <p className="text-xl text-gray-600">See what our users say about their success stories</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/80 rounded-2xl p-10 shadow-xl hover:shadow-2xl transition-shadow duration-300 backdrop-blur-md border border-blue-100"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 border-2 border-blue-200"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-gray-500 text-sm">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-amber-500 text-white rounded-2xl mx-4 my-10 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Ready to Transform Your Career?</h2>
          <p className="text-xl mb-10 text-amber-100 max-w-2xl mx-auto">
            Join thousands of professionals who have accelerated their careers with DevLens
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 inline-flex items-center justify-center text-lg shadow-lg"
            >
              Login
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/signup"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center text-lg"
            >
              Signup
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/80 text-gray-700 py-16 rounded-t-2xl shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">DevLens</span>
              </div>
              <p className="text-gray-500 mb-6 max-w-md">
                Empowering professionals worldwide with AI-powered career tools and insights.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors cursor-pointer shadow">
                  <span className="text-sm font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors cursor-pointer shadow">
                  <span className="text-sm font-bold">t</span>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors cursor-pointer shadow">
                  <span className="text-sm font-bold">in</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-500">
                <li><a href="#" className="hover:text-blue-600">Features</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-100 mt-12 pt-8 text-center text-gray-400">
            <p>© 2024 DevLens. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
