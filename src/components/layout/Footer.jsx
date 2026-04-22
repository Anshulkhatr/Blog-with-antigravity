import { Link } from 'react-router-dom'
import { Feather, Twitter, Github, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-dark-bg border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Feather className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Blog<span className="text-primary-500">Verse</span>
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Elevating web experiences through insightful stories, expert tutorials, and premium design patterns. Join our community of creators.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-primary-400 transition-colors">Home</Link></li>
              <li><Link to="/blogs" className="text-gray-400 hover:text-primary-400 transition-colors">All Blogs</Link></li>
              <li><Link to="/create" className="text-gray-400 hover:text-primary-400 transition-colors">Write for us</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">Newsletter</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 bg-dark-accent rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 bg-dark-accent rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-all"><Github size={18} /></a>
              <a href="#" className="w-10 h-10 bg-dark-accent rounded-full flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-all"><Linkedin size={18} /></a>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Mail size={16} />
              <span className="text-sm">hello@blogverse.com</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} BlogVerse. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
