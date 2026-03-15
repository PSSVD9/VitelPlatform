import PageLayout from '../../components/PageLayout';
import AnimatedSection from '../../components/AnimatedSection';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const posts = [
  { title: 'The Future of AI in Business Communications', category: 'AI', date: 'Jan 15, 2026', readTime: '5 min' },
  { title: 'How to Deploy AI Agents at Scale', category: 'Guides', date: 'Jan 12, 2026', readTime: '8 min' },
  { title: 'Enterprise Security Best Practices for 2026', category: 'Security', date: 'Jan 10, 2026', readTime: '6 min' },
  { title: 'Building Custom Integrations with VitelGlobal API', category: 'Developers', date: 'Jan 8, 2026', readTime: '10 min' },
  { title: 'Customer Experience Trends to Watch', category: 'CX', date: 'Jan 5, 2026', readTime: '4 min' },
  { title: 'Announcing Growth Cloud: Marketing Automation Reimagined', category: 'Product', date: 'Jan 3, 2026', readTime: '3 min' }
];

export default function Blog() {
  return (
    <PageLayout
      badge="Resources"
      title="Blog"
      subtitle="Insights, guides, and news from the VitelGlobal team."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="blog-page">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group p-6 rounded-2xl border border-border/50 bg-card/50 hover:border-violet-500/50 transition-all cursor-pointer"
              data-testid={`blog-post-${idx}`}
            >
              <span className="text-xs text-violet-400 uppercase tracking-wider">{post.category}</span>
              <h3 className="text-lg font-semibold text-foreground mt-2 mb-3 group-hover:text-violet-400 transition-colors">
                {post.title}
              </h3>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-1" />
                {post.date} · {post.readTime} read
              </div>
              <div className="mt-4 flex items-center text-sm text-violet-400">
                <span>Read more</span>
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
