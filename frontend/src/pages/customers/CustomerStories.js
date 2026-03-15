import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const stories = [
  {
    quote: "VitelGlobal's AI agents transformed our customer service. We now handle 5x more inquiries with the same team.",
    author: "Sarah Chen",
    role: "CTO",
    company: "TechCorp Inc.",
    rating: 5
  },
  {
    quote: "The platform integration was seamless. We consolidated 5 tools into one and cut costs by 40%.",
    author: "Michael Rodriguez",
    role: "VP Operations",
    company: "HealthFirst",
    rating: 5
  },
  {
    quote: "Their AI recruiter screened 10,000 candidates in a week. It would have taken us months.",
    author: "Jennifer Park",
    role: "HR Director",
    company: "StaffPro",
    rating: 5
  },
  {
    quote: "Enterprise-grade security with startup-speed innovation. Exactly what we needed.",
    author: "David Kim",
    role: "CISO",
    company: "FinanceSecure",
    rating: 5
  },
  {
    quote: "The developer experience is exceptional. We built custom integrations in days, not weeks.",
    author: "Alex Turner",
    role: "Engineering Lead",
    company: "DevCo",
    rating: 5
  },
  {
    quote: "Global reach with local compliance. VitelGlobal solved our international expansion challenges.",
    author: "Maria Santos",
    role: "Global Ops Director",
    company: "WorldTrade Inc.",
    rating: 5
  }
];

export default function CustomerStories() {
  return (
    <PageLayout
      badge="Customers"
      title="Customer Stories"
      subtitle="Hear from the companies building on VitelGlobal."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="customer-stories-page">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story, idx) => (
            <motion.div
              key={story.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl border border-border/50 bg-card/50"
              data-testid={`story-${story.author.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Quote className="h-8 w-8 text-violet-500/50 mb-4" />
              <p className="text-foreground mb-6">"{story.quote}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{story.author}</p>
                  <p className="text-sm text-muted-foreground">{story.role}, {story.company}</p>
                </div>
                <div className="flex">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
